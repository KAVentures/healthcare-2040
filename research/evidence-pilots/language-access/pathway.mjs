// Fictional communication history, no actual messages or patient identifiers.
import {need,nat,bounds} from "./model.mjs";
const token=x=>typeof x==="string"&&/^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,80}$/.test(x);
const distinct=x=>new Set(x).size===x.length;
const exact=(x,keys)=>need(x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===keys.slice().sort().join("|"),"unexpected fields");
const types={prepare:["item","revision","artifact","language","format","method"],review:["item","revision","artifact","judgment"],deliver:["item","revision","artifact","review"],understand:["item","revision","delivery","result"],request:["item","revision","delivery"],clarify:["item","revision","request"],revise:["item","previous","revision"],correct:["item","oldDelivery","newDelivery"]};
export function validate(plan,events){
 exact(plan,["synthetic","owner","producers","reviewers","receivers","items"]);
 need(plan.synthetic===true&&token(plan.owner),"fictional plan");
 for(const a of [plan.producers,plan.reviewers,plan.receivers])need(Array.isArray(a)&&a.length&&a.every(token)&&distinct(a),"actor roster");
 need(distinct([plan.owner,...plan.producers,...plan.reviewers,...plan.receivers]),"actor overlap");
 need(Array.isArray(plan.items)&&distinct(plan.items.map(x=>x.id)),"unique roster");
 for(const x of plan.items){
  exact(x,["id","revision","language","format","receiver","opened","due","machineAllowed"]);
  need([x.id,x.revision,x.language,x.format].every(token)&&plan.receivers.includes(x.receiver)&&nat(x.opened)&&nat(x.due)&&x.opened<=x.due&&typeof x.machineAllowed==="boolean","item");
 }
 need(Array.isArray(events)&&distinct(events.map(x=>x.id)),"unique event IDs");
 let at=0,recorded=0;
 for(const e of events){
  need(Object.hasOwn(types,e.type),"event type");
  exact(e,["id","type","actor","at","recorded",...types[e.type]]);
  need([e.id,e.actor,...types[e.type].map(k=>e[k])].every(token)&&nat(e.at)&&nat(e.recorded)&&e.at>=at&&e.recorded>=recorded&&e.at<=e.recorded,"event chronology/fields");
  if(e.type==="prepare")need(["human","machine-assisted"].includes(e.method),"method");
  if(e.type==="review")need(["adequate","inadequate","uncertain"].includes(e.judgment),"judgment");
  if(e.type==="understand")need(["yes","no","unknown"].includes(e.result),"result");
  at=e.at;recorded=e.recorded;
 }
}
export function replay(plan,events,cutoff){
 validate(plan,events);need(nat(cutoff),"cutoff");
 const state=new Map(plan.items.map(x=>[x.id,{...x,current:x.revision,versions:new Set([x.revision]),artifacts:[],deliveries:[]}]));
 const decisions=[];
 for(const e of events){
  if(e.recorded>cutoff)break;
  const x=state.get(e.item);
  const apply=()=>{
   if(!x||x.opened>e.at)return "unknown-item";
   const owner=e.actor===plan.owner,producer=plan.producers.includes(e.actor),reviewer=plan.reviewers.includes(e.actor),receiver=e.actor===x.receiver;
   if(e.type==="revise"){
    if(!owner)return "owner-required";
    if(e.previous!==x.current||x.versions.has(e.revision))return "version-conflict";
    x.current=e.revision;x.versions.add(e.revision);
    for(const z of x.deliveries)if(!z.corrected)z.requiresCorrection=true;
    return "accepted";
   }
   if(e.type==="correct"){
    if(!reviewer)return "reviewer-required";
    const old=x.deliveries.find(z=>z.id===e.oldDelivery),fresh=x.deliveries.find(z=>z.id===e.newDelivery);
    if(!old||!old.requiresCorrection||old.corrected||!fresh||fresh.revision!==x.current||fresh.requiresCorrection||fresh.comprehension?.result!=="yes"||fresh.requests.some(q=>!q.clarified))return "correction-evidence-missing";
    old.corrected={by:e.actor,event:e.id,replacement:fresh.id,at:e.at};return "accepted";
   }
   if(e.revision!==x.current)return "stale-source";
   const a=x.artifacts.find(z=>z.id===e.artifact);
   const v=x.deliveries.find(z=>z.id===e.delivery);
   switch(e.type){
    case "prepare":
     if(!producer)return "producer-required";
     if(e.language!==x.language||e.format!==x.format)return "access-mismatch";
     if(e.method==="machine-assisted"&&!x.machineAllowed)return "method-out-of-scope";
     if(x.artifacts.some(z=>z.id===e.artifact))return "artifact-reuse";
     x.artifacts.push({id:e.artifact,revision:e.revision,method:e.method,review:null});return "accepted";
    case "review":
     if(!reviewer)return "reviewer-required";
     if(!a||a.revision!==x.current||a.review)return "review-conflict";
     a.review={id:e.id,judgment:e.judgment};return "accepted";
    case "deliver":
     if(!receiver)return "recipient-evidence-required";
     if(!a||a.revision!==x.current||a.review?.id!==e.review||a.review.judgment!=="adequate")return "adequate-review-required";
     if(x.deliveries.some(z=>z.artifact===a.id))return "duplicate-delivery";
     x.deliveries.push({id:e.id,revision:x.current,artifact:a.id,at:e.at,comprehension:null,requests:[],requiresCorrection:false,corrected:null});return "accepted";
    case "understand":
     if(!reviewer)return "reviewer-required";
     if(!v||v.revision!==x.current||v.comprehension)return "comprehension-conflict";
     v.comprehension={result:e.result,at:e.at,recorded:e.recorded};return "accepted";
    case "request":
     if(!receiver)return "recipient-evidence-required";
     if(!v||v.revision!==x.current)return "delivery-required";
     v.requests.push({id:e.id,clarified:null});return "accepted";
    case "clarify":{
     if(!reviewer)return "reviewer-required";
     const q=x.deliveries.filter(z=>z.revision===x.current).flatMap(z=>z.requests).find(z=>z.id===e.request);
     if(!q||q.clarified)return "request-conflict";
     q.clarified={id:e.id,at:e.at};return "accepted";
    }
    default:throw Error("unhandled event");
   }
  };
  const reason=apply();decisions.push({id:e.id,reason,accepted:reason==="accepted"});
 }
 const rows=[...state.values()].filter(x=>x.opened<=cutoff).map(x=>{
  const current=x.deliveries.filter(z=>z.revision===x.current),outstanding=x.deliveries.filter(z=>z.requiresCorrection&&!z.corrected).length;
  const understood=current.some(z=>z.comprehension?.result==="yes"&&z.comprehension.at<=x.due&&z.requests.every(q=>q.clarified&&q.clarified.at<=x.due));
  const negative=current.length>0&&current.every(z=>z.comprehension?.result==="no"&&z.comprehension.at<=x.due);
  const lateCorrection=x.deliveries.some(z=>z.requiresCorrection&&z.corrected&&z.corrected.at>x.due);
  return {id:x.id,language:x.language,format:x.format,revision:x.current,mature:x.due<=cutoff,received:current.length>0,understood:understood&&!outstanding&&!lateCorrection&&!negative?"yes":negative&&!outstanding&&!lateCorrection?"no":"unknown",outstanding,lateCorrection,deliveries:x.deliveries,clinicalAuthorization:false};
 });
 const groups=[...new Set(rows.map(x=>x.language))].sort().map(language=>{
  const all=rows.filter(x=>x.language===language),m=all.filter(x=>x.mature);
  return {language,eligible:all.length,mature:m.length,received:m.filter(x=>x.received).length,comprehension:bounds(m.length,m.filter(x=>x.understood==="yes").length,m.filter(x=>x.understood==="no").length)};
 });
 return {synthetic:true,cutoff,rows,groups,decisions,clinicalAuthorization:false,actualHarm:null};
}
export function fixture(){
 const plan={synthetic:true,owner:"owner",producers:["producer"],reviewers:["reviewer"],receivers:["recipient-a","recipient-b"],items:[
 {id:"a",revision:"v1",language:"fictional-A",format:"written",receiver:"recipient-a",opened:0,due:12,machineAllowed:true},
 {id:"b",revision:"v1",language:"fictional-B",format:"accessible",receiver:"recipient-b",opened:0,due:8,machineAllowed:false}]};
 const events=[];
 const add=(type,at,actor,fields,recorded=at)=>{const id="e"+(events.length+1);events.push({id,type,at,recorded,actor,...fields});return id};
 const prepare=(item,revision,artifact,language,format,method,t)=>add("prepare",t,"producer",{item,revision,artifact,language,format,method});
 const review=(item,revision,artifact,judgment,t)=>add("review",t,"reviewer",{item,revision,artifact,judgment});
 const deliver=(item,revision,artifact,review,t)=>add("deliver",t,"recipient-"+item,{item,revision,artifact,review});
 prepare("a","v1","a1","fictional-A","written","machine-assisted",0);
 deliver("a","v1","a1","missing",0);
 const ar=review("a","v1","a1","adequate",1),ad=deliver("a","v1","a1",ar,2);
 const req=add("request",3,"recipient-a",{item:"a",revision:"v1",delivery:ad});
 add("understand",4,"reviewer",{item:"a",revision:"v1",delivery:ad,result:"yes"});
 add("clarify",5,"reviewer",{item:"a",revision:"v1",request:req});
 prepare("b","v1","b1","fictional-B","accessible","machine-assisted",5);
 prepare("b","v1","b2","fictional-B","written","human",5);
 prepare("b","v1","b3","fictional-B","accessible","human",6);
 const br=review("b","v1","b3","adequate",7),bd=deliver("b","v1","b3",br,8);
 add("revise",9,"owner",{item:"a",previous:"v1",revision:"v2"});
 deliver("a","v1","a1",ar,9);
 prepare("a","v2","a2","fictional-A","written","human",10);
 const r2=review("a","v2","a2","adequate",10),d2=deliver("a","v2","a2",r2,11);
 add("correct",11,"reviewer",{item:"a",oldDelivery:ad,newDelivery:d2});
 add("understand",12,"reviewer",{item:"a",revision:"v2",delivery:d2,result:"yes"});
 add("correct",12,"reviewer",{item:"a",oldDelivery:ad,newDelivery:d2});
 add("understand",13,"reviewer",{item:"b",revision:"v1",delivery:bd,result:"unknown"},15);
 return {plan,events};
}
