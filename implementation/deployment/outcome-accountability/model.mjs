// Research-only prospective binary outcome ledger. No patient data or clinical authorization.
const ID=/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,95}$/;
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const arr=x=>Array.isArray(x);
const object=x=>x!==null&&typeof x==="object"&&!arr(x);
const positiveInt=x=>Number.isSafeInteger(x)&&x>0;
const time=x=>Number.isSafeInteger(x)&&x>=0;
const id=x=>typeof x==="string"&&ID.test(x);
function check(ok,msg){if(!ok)throw Error(msg)}
function unique(rows,key,label){
 const m=new Map();
 for(const x of rows){const k=x[key];check(id(k),"Invalid "+label+" identifier");check(!m.has(k),"Duplicate "+label+": "+k);m.set(k,x)}
 return m;
}
function exactKeys(x,keys,label){
 check(object(x),label+" must be object");
 check(Object.keys(x).every(k=>keys.includes(k)),label+" contains unknown field");
}
function registration(x){
 exactKeys(x,["schema","studyId","version","frozenAt","arms","reference","endpoints","sites","strata","cohort"],"registration");
 check(x.schema===1&&id(x.studyId)&&id(x.version)&&time(x.frozenAt),"Registration header");
 check(arr(x.arms)&&x.arms.length>=2&&x.arms.length<=12&&x.arms.every(id)&&new Set(x.arms).size===x.arms.length,"Arms");
 check(x.arms.includes(x.reference),"Reference arm");
 for(const k of ["sites","strata"])check(arr(x[k])&&x[k].length>0&&x[k].every(id)&&new Set(x[k]).size===x[k].length,"Invalid "+k);
 check(arr(x.endpoints)&&x.endpoints.length>0&&x.endpoints.length<=32,"Endpoints");
 const endpoints=unique(x.endpoints,"id","endpoint");
 for(const e of endpoints.values()){
  exactKeys(e,["id","direction","window","role"],"endpoint");
  check(["benefit","harm"].includes(e.direction),"Endpoint direction");
  check(positiveInt(e.window),"Endpoint observation window");
  check(["primary","balancing","secondary"].includes(e.role),"Endpoint role");
 }
 check([...endpoints.values()].filter(e=>e.role==="primary").length===1,"Exactly one primary endpoint required");
 check(arr(x.cohort)&&x.cohort.length>0&&x.cohort.length<=100000,"Cohort size");
 const units=unique(x.cohort,"id","unit");
 for(const u of units.values()){
  exactKeys(u,["id","arm","site","stratum","assignedAt"],"unit");
  check(x.arms.includes(u.arm)&&x.sites.includes(u.site)&&x.strata.includes(u.stratum),"Unit scope: "+u.id);
  check(time(u.assignedAt)&&u.assignedAt>=x.frozenAt,"Assignment before freeze");
  for(const e of endpoints.values())check(Number.isSafeInteger(u.assignedAt+e.window),"Observation horizon overflow");
 }
 return {units,endpoints};
}
// A document is an append-only declared event history. Time is integer abstract units.
// Every revision supersedes exactly the latest record for its own unit/endpoint.
// A correction can retract adjudication; no automatically inferred outcomes.
function validateEvents(reg,events){
 const {units,endpoints}=registration(reg);
 check(arr(events)&&events.length<=1000000,"Event list");
 const seen=new Set(),latest=new Map(),exposures=new Map();
 let previous=-1;
 for(const ev of events){
  exactKeys(ev,["id","kind","unit","recordedAt","observedAt","arm","endpoint","value","status","supersedes","evidence"],"event");
  check(id(ev.id)&&!seen.has(ev.id),"Duplicate or invalid event ID");seen.add(ev.id);
  check(units.has(ev.unit),"Unknown unit");
  const u=units.get(ev.unit);
  check(time(ev.recordedAt)&&time(ev.observedAt)&&ev.recordedAt>=ev.observedAt&&ev.observedAt>=u.assignedAt,"Event time");
  check(ev.recordedAt>=previous,"Out-of-order recording");previous=ev.recordedAt;
  if(ev.kind==="exposure"){
   check(reg.arms.includes(ev.arm),"Unknown actual exposure");
   check(!own(ev,"endpoint")&&!own(ev,"value")&&!own(ev,"status")&&!own(ev,"supersedes"),"Unexpected exposure fields");
   check(id(ev.evidence),"Exposure evidence reference");
   if(!exposures.has(ev.unit))exposures.set(ev.unit,[]);
   exposures.get(ev.unit).push(ev);
  }else if(ev.kind==="outcome"){
   check(endpoints.has(ev.endpoint),"Unknown endpoint");
   const e=endpoints.get(ev.endpoint);
   check(ev.observedAt<=u.assignedAt+e.window,"Outcome outside registered observation window");
   check(["adjudicated","unverified","retracted"].includes(ev.status),"Outcome status");
   check(!own(ev,"arm"),"Outcome must not change assignment");
   if(ev.status==="retracted")check(ev.value===null,"Retraction must not claim outcome");
   else check(ev.value===0||ev.value===1,"Binary outcome required");
   check(id(ev.evidence),"Outcome evidence reference");
   const key=u.id+"|"+e.id;
   const prior=latest.get(key);
   if(prior)check(ev.supersedes===prior.id,"Missing or stale outcome revision");
   else check(!own(ev,"supersedes"),"Initial outcome cannot supersede");
   check(prior||ev.status!=="retracted","Cannot retract absent outcome");
   latest.set(key,ev);
  }else throw Error("Unknown event kind");
 }
 return {units,endpoints,events};
}
function outcomeRow(u,e,latest,cutoff){
 const due=u.assignedAt+e.window;
 if(u.assignedAt>cutoff)return {state:"not-assigned",value:null};
 if(due>cutoff)return {state:"not-due",value:null};
 const obs=latest.get(u.id+"|"+e.id);
 if(!obs)return {state:"missing",value:null};
 if(obs.status!=="adjudicated")return {state:obs.status,value:null};
 return {state:"known",value:obs.value};
}
function tally(units,e,latest,cutoff){
 const counts={registered:units.length,assigned:0,mature:0,notAssigned:0,notDue:0,known:0,positive:0,negative:0,missing:0,unverified:0,retracted:0};
 for(const u of units){
  const row=outcomeRow(u,e,latest,cutoff);
  if(row.state==="not-assigned"){counts.notAssigned++;continue}
  counts.assigned++;
  if(row.state==="not-due"){counts.notDue++;continue}
  counts.mature++;
  if(row.state==="known"){counts.known++;if(row.value===1)counts.positive++;else counts.negative++}
  else counts[row.state]++;
 }
 const unresolved=counts.mature-counts.known;
 check(counts.registered===counts.notAssigned+counts.assigned,"Registered conservation");
 check(counts.assigned===counts.notDue+counts.mature,"Maturity conservation");
 check(counts.mature===counts.known+counts.missing+counts.unverified+counts.retracted,"Mature outcome conservation");
 check(counts.known===counts.positive+counts.negative,"Binary outcome conservation");
 const observedRate=counts.known?counts.positive/counts.known:null;
 const bounds=counts.mature?{lower:counts.positive/counts.mature,upper:(counts.positive+unresolved)/counts.mature}:null;
 return {...counts,unresolved,observedRate,bounds};
}
function contrast(reference,candidate,direction){
 if(!reference.bounds||!candidate.bounds)return null;
 const low=candidate.bounds.lower-reference.bounds.upper;
 const high=candidate.bounds.upper-reference.bounds.lower;
 const observed=reference.observedRate===null||candidate.observedRate===null?null:candidate.observedRate-reference.observedRate;
 return {riskDifference:{lower:low,upper:high},observedCompleteCaseDifference:observed,
 favorableDirection:direction==="benefit"?"positive":"negative",
 boundsEntirelyFavorable:direction==="benefit"?low>0:high<0,
 boundsEntirelyUnfavorable:direction==="benefit"?high<0:low>0,
 includesZero:low<=0&&high>=0};
}
function exposureSummary(units,events,cutoff){
 const counts={registered:units.length,assigned:0,noRecordedExposure:0,assignedOnly:0,otherOnly:0,mixed:0,events:0};
 for(const u of units){
  if(u.assignedAt>cutoff)continue;
  counts.assigned++;
  const xs=events.get(u.id)||[];
  counts.events+=xs.length;
  const observed=new Set(xs.map(x=>x.arm));
  if(!observed.size)counts.noRecordedExposure++;
  else if(observed.size===1&&observed.has(u.arm))counts.assignedOnly++;
  else if(!observed.has(u.arm))counts.otherOnly++;
  else counts.mixed++;
 }
 check(counts.assigned===counts.noRecordedExposure+counts.assignedOnly+counts.otherOnly+counts.mixed,"Exposure conservation");
 return counts;
}
function report(reg,events,cutoff){
 check(time(cutoff)&&cutoff>=reg.frozenAt,"Invalid cutoff");
 const verified=validateEvents(reg,events);
 const latest=new Map(),exposures=new Map();
 for(const ev of verified.events){
  if(ev.recordedAt>cutoff)break;
  if(ev.kind==="outcome")latest.set(ev.unit+"|"+ev.endpoint,ev);
  else{if(!exposures.has(ev.unit))exposures.set(ev.unit,[]);exposures.get(ev.unit).push(ev)}
 }
 const group=(units,label)=>{
  const byArm={};
  for(const arm of reg.arms){
   const subset=units.filter(u=>u.arm===arm);
   byArm[arm]={exposure:exposureSummary(subset,exposures,cutoff),outcomes:Object.fromEntries(reg.endpoints.map(e=>[e.id,tally(subset,e,latest,cutoff)]))};
  }
  const comparisons={};
  for(const arm of reg.arms.filter(a=>a!==reg.reference))
   comparisons[arm]=Object.fromEntries(reg.endpoints.map(e=>[e.id,contrast(byArm[reg.reference].outcomes[e.id],byArm[arm].outcomes[e.id],e.direction)]));
  return {label,byArm,comparisons};
 };
 const all=[...verified.units.values()];
 const overall=group(all,"overall");
 const sites=reg.sites.map(s=>group(all.filter(u=>u.site===s),s));
 const strata=reg.strata.map(s=>group(all.filter(u=>u.stratum===s),s));
 for(const arm of reg.arms)for(const e of reg.endpoints){
  const x=overall.byArm[arm].outcomes[e.id];
  for(const g of [sites,strata])for(const field of ["registered","assigned","mature","known","positive","negative","missing","unverified","retracted","notDue","notAssigned"]){
   check(g.reduce((n,row)=>n+row.byArm[arm].outcomes[e.id][field],0)===x[field],"Group denominator reconciliation");
  }
 }
 return {schema:1,studyId:reg.studyId,version:reg.version,cutoff,reference:reg.reference,
  notice:"Declared fictional records; bounds are descriptive missing-outcome identification bounds, not confidence intervals, causal effects, clinical criteria or authorization.",
  eventsVisible:events.filter(e=>e.recordedAt<=cutoff).length,overall,sites,strata};
}
export {registration,validateEvents,tally,contrast,report};
