// Fictional evidence-to-practice decision history. No clinical advice,
// source authentication, human appointments, or real authorization.
export const need=(v,m)=>{if(!v)throw Error(m)};
export const nat=x=>Number.isSafeInteger(x)&&x>=0;
const token=x=>typeof x==="string"&&/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,80}$/.test(x);
const distinct=x=>new Set(x).size===x.length;
const exact=(x,keys,label)=>need(x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===keys.slice().sort().join("|"),label+" fields");
const types={
 nominate:["item","revision"],
 appraise:["item","revision","judgment","reference"],
 decide:["item","revision","appraisal","disposition"],
 implement:["item","revision","decision","site"],
 outcome:["item","revision","implementation","reference","result"],
 revise:["item","previous","revision","classification"],
 contain:["item","implementation","evidence"],
 correct:["item","implementation","containment","evidence"]
};
const dispositions=["adopt","no-change","defer","retire"];
const classifications=["material","nonmaterial","unresolved"];
export function validatePlan(p){
 exact(p,["synthetic","id","owner","reviewers","analysts","implementers","items"],"plan");
 need(p.synthetic===true&&token(p.id)&&token(p.owner),"fictional plan");
 for(const a of [p.reviewers,p.analysts,p.implementers])need(Array.isArray(a)&&a.length>0&&a.every(token)&&distinct(a),"actor roster");
 const actors=[p.owner,...p.reviewers,...p.analysts,...p.implementers];
 need(distinct(actors),"role overlap");
 need(Array.isArray(p.items)&&distinct(p.items.map(x=>x.id)),"unique item roster");
 for(const x of p.items){
  exact(x,["id","family","revision","opened","due","sites"],"item");
  need([x.id,x.family,x.revision].every(token)&&nat(x.opened)&&nat(x.due)&&x.opened<=x.due,"item identity");
  need(Array.isArray(x.sites)&&x.sites.length>0&&x.sites.every(token)&&distinct(x.sites),"site roster");
 }
 return p;
}
export function validateHistory(p,events){
 validatePlan(p);
 need(Array.isArray(events)&&distinct(events.map(x=>x.id)),"unique events");
 let recorded=0,at=0;
 for(const e of events){
  need(Object.hasOwn(types,e.type),"unknown event type");
  exact(e,["id","type","actor","at","recorded",...types[e.type]],"event");
  need([e.id,e.actor].every(token)&&nat(e.at)&&nat(e.recorded)&&e.at<=e.recorded&&e.at>=at&&e.recorded>=recorded,"chronology");
  for(const field of types[e.type])need(token(e[field]),"invalid "+field);
  if(e.type==="appraise")need(["supports","opposes","uncertain"].includes(e.judgment),"judgment");
  if(e.type==="decide")need(dispositions.includes(e.disposition),"disposition");
  if(e.type==="outcome")need(["favorable","unfavorable","unknown"].includes(e.result),"outcome");
  if(e.type==="revise")need(classifications.includes(e.classification),"classification");
  at=e.at;recorded=e.recorded;
 }
 return events;
}
function state(p){
 return new Map(p.items.map(x=>[x.id,{...x,current:x.revision,revisions:new Set([x.revision]),nomination:null,appraisal:null,decision:null,implementations:[],revisionHistory:[]}]));
}
function apply(p,s,e){
 const accept=reason=>({accepted:true,reason:reason??"accepted"});
 const reject=reason=>({accepted:false,reason});
 const x=s.get(e.item);
 if(!x||x.opened>e.at)return reject("unknown-or-not-open");
 const owner=e.actor===p.owner,reviewer=p.reviewers.includes(e.actor),analyst=p.analysts.includes(e.actor),implementer=p.implementers.includes(e.actor);
 if(e.type==="revise"){
  if(!owner)return reject("owner-required");
  if(e.previous!==x.current||x.revisions.has(e.revision))return reject("revision-mismatch");
  x.revisionHistory.push({from:x.current,to:e.revision,classification:e.classification,at:e.at,recorded:e.recorded});
  x.revisions.add(e.revision);x.current=e.revision;
  // Even a declared nonmaterial revision requires a new explicit decision.
  // Material and uncertain changes additionally invalidate active work.
  if(e.classification!=="nonmaterial")for(const a of x.implementations)if(!a.correction)a.requiresCorrection=true;
  x.nomination=null;x.appraisal=null;x.decision=null;
  return accept();
 }
 if(e.type==="contain"||e.type==="correct"){
  const a=x.implementations.find(z=>z.id===e.implementation);
  if(!a||!a.requiresCorrection)return reject("no-correction-obligation");
  if(e.type==="contain"){
   if(!implementer)return reject("implementer-required");
   if(a.containment)return reject("already-contained");
   a.containment={id:e.id,evidence:e.evidence,at:e.at,recorded:e.recorded};
   return accept();
  }
  if(!reviewer)return reject("reviewer-required");
  if(!a.containment||a.containment.id!==e.containment)return reject("containment-mismatch");
  if(a.correction)return reject("already-corrected");
  a.correction={id:e.id,evidence:e.evidence,at:e.at,recorded:e.recorded};
  return accept();
 }
 if(e.revision!==x.current)return reject("stale-revision");
 switch(e.type){
  case "nominate":
   if(!analyst)return reject("analyst-required");
   if(x.nomination)return reject("already-nominated");
   x.nomination={id:e.id,at:e.at,recorded:e.recorded};
   return accept();
  case "appraise":
   if(!reviewer)return reject("reviewer-required");
   if(!x.nomination)return reject("nomination-required");
   if(x.appraisal)return reject("already-appraised");
   x.appraisal={id:e.id,judgment:e.judgment,reference:e.reference,at:e.at,recorded:e.recorded};
   return accept();
  case "decide":
   if(!owner)return reject("owner-required");
   if(!x.appraisal||x.appraisal.id!==e.appraisal)return reject("appraisal-mismatch");
   if(x.decision)return reject("already-decided");
   if(e.disposition==="adopt"&&x.appraisal.judgment!=="supports")return reject("unsupported-adoption");
   x.decision={id:e.id,disposition:e.disposition,at:e.at,recorded:e.recorded};
   return accept();
  case "implement":
   if(!implementer)return reject("implementer-required");
   if(!x.decision||x.decision.id!==e.decision||x.decision.disposition!=="adopt")return reject("adoption-required");
   if(!x.sites.includes(e.site))return reject("site-out-of-scope");
   if(x.implementations.some(a=>a.requiresCorrection&&!a.correction))return reject("outstanding-correction");
   if(x.implementations.some(a=>a.revision===x.current&&a.site===e.site))return reject("duplicate-site-implementation");
   x.implementations.push({id:e.id,site:e.site,revision:e.revision,at:e.at,recorded:e.recorded,outcome:null,requiresCorrection:false,containment:null,correction:null});
   return accept();
  case "outcome":{
   if(!reviewer)return reject("reviewer-required");
   const a=x.implementations.find(z=>z.id===e.implementation&&z.revision===e.revision);
   if(!a)return reject("implementation-mismatch");
   if(a.outcome)return reject("already-assessed");
   a.outcome={id:e.id,reference:e.reference,result:e.result,at:e.at,recorded:e.recorded};
   return accept();
  }
  default:throw Error("unhandled event");
 }
}
export function snapshot(p,events,cutoff){
 validateHistory(p,events);need(nat(cutoff),"invalid cutoff");
 const s=state(p),decisions=[];
 for(const e of events){
  if(e.recorded>cutoff)break;
  decisions.push({id:e.id,type:e.type,...apply(p,s,e)});
 }
 const rows=[...s.values()].filter(x=>x.opened<=cutoff).map(x=>{
  const current=x.implementations.filter(a=>a.revision===x.current);
  return {id:x.id,family:x.family,revision:x.current,mature:x.due<=cutoff,nomination:x.nomination,appraisal:x.appraisal,decision:x.decision,
   decisionByDue:!!x.decision&&x.decision.at<=x.due,
   sites:x.sites,currentImplementations:current.length,currentOutcomes:current.filter(a=>a.outcome).length,
   currentFavorable:current.filter(a=>a.outcome?.result==="favorable").length,
   outstandingCorrections:x.implementations.filter(a=>a.requiresCorrection&&!a.correction).length,
   implementations:x.implementations,revisionHistory:x.revisionHistory,clinicalAuthorization:false};
 });
 const mature=rows.filter(x=>x.mature),timely=mature.filter(x=>x.decisionByDue).length;
 return {synthetic:true,cutoff,rows,eligible:rows.length,mature:mature.length,timelyDispositions:timely,
  dispositionNotEstablished:mature.filter(x=>!x.decision).length,adoptions:rows.filter(x=>x.decision?.disposition==="adopt").length,
  implementedSites:rows.reduce((n,x)=>n+x.currentImplementations,0),outstandingCorrections:rows.reduce((n,x)=>n+x.outstandingCorrections,0),
  rejected:decisions.filter(x=>!x.accepted).length,decisions,actualPatientEffect:null,clinicalAuthorization:false};
}
export function fixture(){
 const plan={synthetic:true,id:"fictional-ledger",owner:"owner",reviewers:["reviewer"],analysts:["analyst"],implementers:["implementer"],
 items:[{id:"a",family:"family-a",revision:"v1",opened:0,due:5,sites:["site-1","site-2"]},{id:"b",family:"family-b",revision:"v1",opened:0,due:8,sites:["site-1"]},{id:"c",family:"family-c",revision:"v1",opened:3,due:12,sites:["site-1"]}]};
 const events=[];
 const add=(type,at,actor,fields,recorded=at)=>{const id="e"+(events.length+1);events.push({id,type,at,recorded,actor,...fields});return id};
 const nominate=(item,revision,t)=>add("nominate",t,"analyst",{item,revision});
 const appraise=(item,revision,t,judgment)=>add("appraise",t,"reviewer",{item,revision,judgment,reference:"ref-"+item+"-"+revision});
 const decide=(item,revision,t,appraisal,disposition)=>add("decide",t,"owner",{item,revision,appraisal,disposition});
 const implement=(item,revision,t,decision,site)=>add("implement",t,"implementer",{item,revision,decision,site});
 nominate("a","v1",0);const a=appraise("a","v1",1,"supports");const ad=decide("a","v1",2,a,"adopt");
 const ai=implement("a","v1",3,ad,"site-1");implement("a","v1",3,ad,"site-3");
 nominate("b","v1",3);const br=appraise("b","v1",4,"opposes");decide("b","v1",4,br,"adopt");decide("b","v1",4,br,"no-change");
 add("outcome",5,"reviewer",{item:"a",revision:"v1",implementation:ai,reference:"ref-out",result:"favorable"});
 add("revise",6,"owner",{item:"a",previous:"v1",revision:"v2",classification:"material"});
 implement("a","v1",6,ad,"site-2");
 nominate("a","v2",7);const a2=appraise("a","v2",8,"supports");const d2=decide("a","v2",9,a2,"adopt");
 implement("a","v2",9,d2,"site-1");
 const contain=add("contain",10,"implementer",{item:"a",implementation:ai,evidence:"containment"});
 add("correct",11,"reviewer",{item:"a",implementation:ai,containment:contain,evidence:"correction"});
 const i2=implement("a","v2",12,d2,"site-1");
 nominate("c","v1",12);
 add("outcome",13,"reviewer",{item:"a",revision:"v2",implementation:i2,reference:"ref-new",result:"unknown"},16);
 return {plan,events};
}
