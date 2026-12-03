// Fictional service capacity, not a medical communication system.
// All slots and recipient pathways are invented. No language-based risk inference.
import {need,nat} from "./model.mjs";
const groups=["A","B"];
const policies=["ordinary","draft-support","qualified-capacity","combined"];
const roles=["producer","reviewer","delivery","comprehension","clarification"];
const sum=xs=>xs.reduce((a,b)=>a+b,0);
export function base(){
 return {synthetic:true,id:"base",periods:14,arrivalsA:5,arrivalsB:3,preferenceA:3,questionsA:2,questionsB:2,
 producerA:5,producerB:3,reviewerA:5,reviewerB:3,deliveryA:7,deliveryB:5,comprehensionA:5,comprehensionB:3,clarificationA:3,clarificationB:3,
 ordinary:1,extraDraft:3,extraQualified:2,recordLag:1,revisionLag:4,revisionsA:1,revisionsB:1};
}
export function validateContext(c){
 need(c?.synthetic===true&&typeof c.id==="string"&&c.id.length>0&&Object.keys(c).sort().join("|")===Object.keys(base()).sort().join("|"),"fictional context");
 for(const [k,v] of Object.entries(c))if(k!=="synthetic"&&k!=="id")need(nat(v)&&v<=100,"invalid "+k);
 need(c.periods>=2&&c.periods<=36&&c.arrivalsA<=20&&c.arrivalsB<=20&&c.preferenceA<=c.arrivalsA&&c.questionsA<=c.arrivalsA&&c.questionsB<=c.arrivalsB&&c.revisionsA<=c.arrivalsA&&c.revisionsB<=c.arrivalsB&&c.revisionLag>=1,"invalid roster/horizon");
 return c;
}
function item(id,g,t,i,c){
 return {id,group:g,opened:t,acceptDraft:g==="A"&&i<c.preferenceA,question:i<c["questions"+g],revisionAt:i<c["revisions"+g]?t+c.revisionLag:null,
 version:1,stage:"producer",history:[],delivered:null,comprehended:null,done:null,recorded:null,requiresCorrection:false};
}
function resources(c,g,p){
 const cap=Object.fromEntries(roles.map(k=>[k,c[k+g]]));
 const qualified=p==="qualified-capacity"||p==="combined";
 if(qualified)for(const k of ["producer","reviewer","comprehension","clarification"])cap[k]+=c.extraQualified;
 const reserved={},unmet={},used={},idle={};
 for(const k of roles){reserved[k]=Math.min(cap[k],c.ordinary);unmet[k]=c.ordinary-reserved[k];used[k]=0;idle[k]=cap[k]-reserved[k]}
 // Extra draft slots cannot be reassigned to qualified review or the human route.
 const draft=g==="A"&&(p==="draft-support"||p==="combined")?c.extraDraft:0;
 return {cap,reserved,unmet,used,idle,draft,usedDraft:0};
}
export function simulate(c,p){
 validateContext(c);need(policies.includes(p),"unknown policy");
 const items=[],periods=[];
 let next=0;
 for(let t=0;t<c.periods;t++){
  for(const g of groups)for(let i=0;i<c["arrivals"+g];i++)items.push(item(next++,g,t,i,c));
  const rs=Object.fromEntries(groups.map(g=>[g,resources(c,g,p)]));
  for(const x of items)if(x.revisionAt===t){
   if(x.delivered!==null)x.requiresCorrection=true;
   x.version=2;x.stage="producer";x.delivered=null;x.comprehended=null;x.done=null;x.recorded=null;
   x.history.push({period:t,event:"revision",version:2,requiresCorrection:x.requiresCorrection});
  }
  for(const x of items){
   if(x.stage==="done")continue;
   const a=rs[x.group],k=x.stage;
   let method="qualified-slot";
   if(k==="producer"&&x.acceptDraft&&a.usedDraft<a.draft){a.usedDraft++;method="draft-slot"}
   else{
    if(a.idle[k]===0)continue;
    a.idle[k]--;a.used[k]++;
   }
   x.history.push({period:t,event:k,version:x.version,method});
   if(k==="producer")x.stage="reviewer";
   else if(k==="reviewer")x.stage="delivery";
   else if(k==="delivery"){x.delivered=t;x.stage="comprehension"}
   else if(k==="comprehension"){
    x.comprehended=t;
    if(x.question||x.requiresCorrection)x.stage="clarification";
    else{x.done=t;x.recorded=t+c.recordLag;x.stage="done"}
   }else if(k==="clarification"){
    x.requiresCorrection=false;x.done=t;x.recorded=t+c.recordLag;x.stage="done";
   }
  }
  for(const g of groups){const a=rs[g];for(const k of roles)need(a.cap[k]===a.reserved[k]+a.used[k]+a.idle[k],"resource conservation");need(a.usedDraft<=a.draft,"draft capacity")}
  const byGroup=Object.fromEntries(groups.map(g=>[g,Object.fromEntries([...roles,"done"].map(k=>[k,items.filter(x=>x.group===g&&x.stage===k).length]))]));
  need(sum(groups.flatMap(g=>Object.values(byGroup[g])))===items.length,"roster conservation");
  periods.push({period:t,eligible:items.length,resources:rs,byGroup});
 }
 return {synthetic:true,context:c,policy:p,items,periods,clinicalAuthorization:false};
}
function read(x,cutoff,lag){
 let delivered=null,done=null,comprehension=null,pendingCorrection=false,version=1;
 for(const e of x.history){
  if(e.period>cutoff)break;
  if(e.event==="revision"){pendingCorrection=e.requiresCorrection;version=e.version;delivered=null;done=null;comprehension=null}
  else if(e.event==="delivery")delivered=e.period;
  else if(e.event==="comprehension"){
   comprehension=e.period;
   if(!x.question&&!pendingCorrection)done=e.period;
  }else if(e.event==="clarification"){pendingCorrection=false;done=e.period}
 }
 return {version,delivered,comprehension,done,recorded:done===null?null:done+lag,pendingCorrection};
}
export function report(run,cutoff,horizon=5){
 need(run.synthetic===true&&nat(cutoff)&&cutoff<run.context.periods&&nat(horizon),"invalid cutoff");
 const c=run.context,ps=run.periods.filter(x=>x.period<=cutoff);
 const strata=groups.map(g=>{
  const all=run.items.filter(x=>x.group===g&&x.opened<=cutoff).map(x=>({x,...read(x,cutoff,c.recordLag)})),m=all.filter(x=>x.x.opened+horizon<=cutoff);
  const timely=m.filter(x=>x.done!==null&&x.done<=x.x.opened+horizon&&!x.pendingCorrection);
  return {group:g,eligible:all.length,mature:m.length,delivered:m.filter(x=>x.delivered!==null).length,modeledTimely:timely.length,recordedTimely:timely.filter(x=>x.recorded<=cutoff).length,correctionOutstanding:all.filter(x=>x.pendingCorrection).length,
   ordinaryUnmet:sum(ps.flatMap(p=>Object.values(p.resources[g].unmet))),draftSlotsUsed:sum(ps.map(p=>p.resources[g].usedDraft)),backlogArea:sum(ps.map(p=>sum(roles.map(k=>p.byGroup[g][k]))))};
 });
 return {synthetic:true,context:c.id,policy:run.policy,cutoff,horizon,strata,eligible:sum(strata.map(x=>x.eligible)),mature:sum(strata.map(x=>x.mature)),modeledTimely:sum(strata.map(x=>x.modeledTimely)),recordedTimely:sum(strata.map(x=>x.recordedTimely)),actualComprehension:null,actualPatientOutcome:null,clinicalAuthorization:false};
}
export function grid(){
 const out=[];
 for(const arrivalsA of [4,7])for(const arrivalsB of [2,5])for(const reviewerA of [3,6])for(const reviewerB of [2,5])for(const comprehensionB of [2,5])for(const ordinary of [1,2])for(const revisionLag of [3,7])for(const recordLag of [0,2]){
  const c={...base(),arrivalsA,arrivalsB,reviewerA,reviewerB,comprehensionB,ordinary,revisionLag,recordLag};
  c.id=[arrivalsA,arrivalsB,reviewerA,reviewerB,comprehensionB,ordinary,revisionLag,recordLag].join("-");
  out.push(c);
 }
 return out;
}
export function compare(){
 return grid().map(c=>({context:c.id,outcomes:Object.fromEntries(policies.map(p=>[p,report(simulate(c,p),c.periods-1)]))}));
}
export function summary(rows){
 const counts=f=>({higher:rows.filter(x=>f(x)>0).length,equal:rows.filter(x=>f(x)===0).length,lower:rows.filter(x=>f(x)<0).length});
 const pairs=[["ordinary","draft-support"],["ordinary","qualified-capacity"],["qualified-capacity","combined"]];
 return {contexts:rows.length,runs:rows.length*4,comparisons:pairs.map(([a,b])=>({from:a,to:b,total:counts(x=>x.outcomes[b].modeledTimely-x.outcomes[a].modeledTimely),groupA:counts(x=>x.outcomes[b].strata[0].modeledTimely-x.outcomes[a].strata[0].modeledTimely),groupB:counts(x=>x.outcomes[b].strata[1].modeledTimely-x.outcomes[a].strata[1].modeledTimely)})),actualPatientOutcome:null,clinicalAuthorization:false};
}
