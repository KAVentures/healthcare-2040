// Fictional service access model. No real patient records, clinical eligibility,
// referral, treatment selection or automated patient contact.
// Choice and capacity are explicit, not inferred from engagement.
import {requireThat} from "./model.mjs";
const nat=x=>Number.isSafeInteger(x)&&x>=0;
const token=x=>typeof x==="string"&&/^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,80}$/.test(x);
const distinct=xs=>new Set(xs).size===xs.length;
const sum=xs=>xs.reduce((a,b)=>a+b,0);
const routes=["human","digital"];
const states=["not-offered","waiting","declined","started","finished"];
const exact=(x,keys,label)=>requireThat(x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===keys.slice().sort().join("|"),label+" fields");
export function validateContext(c){
 exact(c,["synthetic","id","periods","cohort","capacity","policy","recordLag","ordinaryDemand"],"context");
 requireThat(c.synthetic===true&&token(c.id)&&nat(c.periods)&&c.periods>0&&c.periods<=24&&nat(c.recordLag)&&c.recordLag<=24,"fictional context");
 requireThat(["human-only","digital-only","parallel","parallel-with-navigation"].includes(c.policy),"unknown policy");
 requireThat(Array.isArray(c.cohort)&&c.cohort.length<=1000&&distinct(c.cohort.map(x=>x.id)),"cohort identity");
 for(const x of c.cohort){
  exact(x,["id","group","opened","preference","acceptedRoutes","reachable","digitalAccess","workRequired","reference"],"cohort row");
  requireThat(token(x.id)&&token(x.group)&&nat(x.opened)&&x.opened<c.periods&&["human","digital","either","neither","unknown"].includes(x.preference),"cohort row");
  requireThat(Array.isArray(x.acceptedRoutes)&&distinct(x.acceptedRoutes)&&x.acceptedRoutes.every(y=>routes.includes(y)),"route choice");
  requireThat(typeof x.reachable==="boolean"&&typeof x.digitalAccess==="boolean"&&nat(x.workRequired)&&x.workRequired>0&&x.workRequired<=24,"access/work");
  requireThat(["positive","negative","unknown"].includes(x.reference),"independent fictional endpoint");
 }
 for(const q of [c.capacity,c.ordinaryDemand]){
  exact(q,["human","digital","navigation","reference"],"resource");
  requireThat(Object.values(q).every(x=>nat(x)&&x<=1000),"invalid resources");
 }
 return c;
}
function offered(policy){
 return policy==="human-only"?["human"]:policy==="digital-only"?["digital"]:routes;
}
function choice(item,policy){
 const x=item.entry;
 const available=offered(policy).filter(r=>x.acceptedRoutes.includes(r)&&(r!=="digital"||x.digitalAccess||item.navigationReceived));
 // A preference is not consent. If both routes are explicitly accepted,
 // use the declared preference first; for either, use a fixed tie rule.
 if(!available.length)return null;
 if(available.includes(x.preference))return x.preference;
 return available[0];
}
function resource(c){
 const out={};
 for(const k of Object.keys(c.capacity)){
  const protectedOrdinary=Math.min(c.capacity[k],c.ordinaryDemand[k]);
  out[k]={capacity:c.capacity[k],ordinary:protectedOrdinary,unmetOrdinary:c.ordinaryDemand[k]-protectedOrdinary,used:0,remaining:c.capacity[k]-protectedOrdinary};
 }
 return out;
}
function take(r,k){
 if(r[k].remaining===0)return false;
 r[k].remaining--;r[k].used++;return true;
}
export function simulate(c){
 validateContext(c);
 const rows=c.cohort.map(entry=>({entry:{...entry,acceptedRoutes:[...entry.acceptedRoutes]},state:"not-offered",offeredAt:null,navigationAt:null,navigationReceived:false,route:null,started:null,finished:null,work:0,referenceAt:null,referenceRecorded:null,trace:[]}));
 const periods=[];
 for(let t=0;t<c.periods;t++){
  const r=resource(c),visible=rows.filter(x=>x.entry.opened<=t);
  const event=(x,type,extra={})=>x.trace.push({t,type,...extra});
  // Independent reference work does not require programme completion.
  // Reference outcome is a declared fixture, never caused by app use.
  for(const x of visible){
   if(x.referenceAt!==null||x.entry.reference==="unknown"||t<x.entry.opened+4)continue;
   if(take(r,"reference")){
    x.referenceAt=t;x.referenceRecorded=t+c.recordLag;event(x,"reference");
   }
  }
  for(const x of visible){
   if(x.state==="not-offered"){
    if(!x.entry.reachable)continue;
    x.offeredAt=t;x.state="waiting";event(x,"offer");
    continue;
   }
   if(x.state==="waiting"){
    const direct=choice(x,c.policy);
    if(!direct&&c.policy==="parallel-with-navigation"&&!x.entry.digitalAccess&&!x.navigationReceived&&x.entry.acceptedRoutes.includes("digital")&&take(r,"navigation")){
     x.navigationReceived=true;x.navigationAt=t;event(x,"navigation");continue;
    }
    const selected=choice(x,c.policy);
    if(!selected){
     // No accepted accessible offered route is not a refusal of care.
     // Only explicitly accepting no routes is modeled as a decline.
     if(x.entry.acceptedRoutes.length===0){x.state="declined";event(x,"decline")}
     continue;
    }
    if(!take(r,selected))continue;
    x.route=selected;x.started=t;x.work=1;x.state="started";event(x,"start",{route:selected});
    if(x.work===x.entry.workRequired){x.finished=t;x.state="finished";event(x,"finish")}
    continue;
   }
   if(x.state==="started"){
    if(!take(r,x.route))continue;
    x.work++;event(x,"work",{route:x.route});
    if(x.work===x.entry.workRequired){x.finished=t;x.state="finished";event(x,"finish")}
   }
  }
  for(const q of Object.values(r))requireThat(q.capacity===q.ordinary+q.used+q.remaining,"resource conservation");
  const counts=Object.fromEntries(states.map(s=>[s,visible.filter(x=>x.state===s).length]));
  requireThat(sum(Object.values(counts))===visible.length,"cohort conservation");
  periods.push({t,eligible:visible.length,counts,resource:r});
 }
 return {synthetic:true,context:c,rows,periods,clinicalAuthorization:false};
}
function outcomeBounds(n,positive,negative){
 return n?[positive/n,(n-negative)/n]:null;
}
export function report(run,cutoff,horizon=4){
 requireThat(run.synthetic===true&&nat(cutoff)&&cutoff<run.context.periods&&nat(horizon),"invalid cutoff");
 const rows=run.rows.filter(x=>x.entry.opened<=cutoff);
 const groups=["all",...new Set(rows.map(x=>x.entry.group))].map(group=>{
  const all=group==="all"?rows:rows.filter(x=>x.entry.group===group);
  const mature=all.filter(x=>x.entry.opened+horizon<=cutoff);
  const known=mature.filter(x=>x.referenceRecorded!==null&&x.referenceRecorded<=cutoff);
  const positive=known.filter(x=>x.entry.reference==="positive").length,negative=known.filter(x=>x.entry.reference==="negative").length;
  return {group,eligible:all.length,mature:mature.length,pending:all.length-mature.length,
   offered:all.filter(x=>x.offeredAt!==null&&x.offeredAt<=cutoff).length,
   started:all.filter(x=>x.started!==null&&x.started<=cutoff).length,
   finished:all.filter(x=>x.finished!==null&&x.finished<=cutoff).length,
   timelyStarted:mature.filter(x=>x.started!==null&&x.started<=x.entry.opened+horizon).length,
   timelyFinished:mature.filter(x=>x.finished!==null&&x.finished<=x.entry.opened+horizon).length,
   knownPositive:positive,knownNegative:negative,unknown:mature.length-positive-negative,
   independentEndpointRange:outcomeBounds(mature.length,positive,negative),
   preferredRouteStarted:all.filter(x=>x.started!==null&&x.started<=cutoff&&x.entry.preference===x.route).length,
   routeStarts:Object.fromEntries(routes.map(r=>[r,all.filter(x=>x.started!==null&&x.started<=cutoff&&x.route===r).length])),
   navigated:all.filter(x=>x.navigationAt!==null&&x.navigationAt<=cutoff).length};
 });
 const periods=run.periods.filter(x=>x.t<=cutoff);
 return {synthetic:true,context:run.context.id,policy:run.context.policy,cutoff,horizon,groups,
  resource:Object.fromEntries(Object.keys(run.context.capacity).map(k=>[k,{
   used:sum(periods.map(x=>x.resource[k].used)),unmetOrdinary:sum(periods.map(x=>x.resource[k].unmetOrdinary))}])),
  actualClinicalBenefit:null,clinicalAuthorization:false};
}
export function makeContext({demand=4,human=6,digital=8,navigation=2,reference=6,access=2,choiceMix=0,recordLag=0,policy="parallel"}={}){
 const periods=12,cohort=[];
 let id=0;
 for(let t=0;t<6;t++)for(let j=0;j<demand;j++){
  const i=id++,group=j%2===0?"a":"b",mix=(i+choiceMix)%6;
  const preference=["human","digital","either","human","unknown","neither"][mix];
  const acceptedRoutes=[["human"],["digital"],["human","digital"],["human","digital"],["digital"],[]][mix];
  cohort.push({id:"case-"+i,group,opened:t,preference,acceptedRoutes,reachable:i%11!==0,
   digitalAccess:(i+Number(group==="b"))%4<access,workRequired:1+i%3,reference:i%7===0?"unknown":i%3===0?"positive":"negative"});
 }
 return {synthetic:true,id:[demand,human,digital,navigation,reference,access,choiceMix,recordLag].join("-"),periods,cohort,
  capacity:{human,digital,navigation,reference},ordinaryDemand:{human:2,digital:1,navigation:1,reference:2},policy,recordLag};
}
export function contexts(){
 const out=[];
 for(const demand of [3,6])
 for(const human of [3,7])
 for(const digital of [3,9])
 for(const navigation of [1,3])
 for(const reference of [3,7])
 for(const access of [1,3])
 for(const choiceMix of [0,2])
 for(const recordLag of [0,2])out.push(makeContext({demand,human,digital,navigation,reference,access,choiceMix,recordLag}));
 return out;
}
export const policies=["human-only","digital-only","parallel","parallel-with-navigation"];
export function gridSummary(){
 const counts=Object.fromEntries(policies.map(x=>[x,{runs:0,timelyFinished:0,started:0,unknownEndpoints:0,unmetOrdinary:0}]));
 let contextsN=0,runs=0,periods=0,navigationBetter=0,navigationEqual=0,navigationWorse=0,endpointUnchanged=0;
 for(const c of contexts()){
  const outcomes={};
  for(const policy of policies){
   const z=report(simulate({...c,policy}),c.periods-1,4),g=z.groups[0],x=counts[policy];
   x.runs++;x.timelyFinished+=g.timelyFinished;x.started+=g.started;x.unknownEndpoints+=g.unknown;
   x.unmetOrdinary+=sum(Object.values(z.resource).map(r=>r.unmetOrdinary));
   outcomes[policy]=g;runs++;periods+=c.periods;
  }
  const a=outcomes.parallel,b=outcomes["parallel-with-navigation"];
  if(b.timelyFinished>a.timelyFinished)navigationBetter++;
  else if(b.timelyFinished<a.timelyFinished)navigationWorse++;
  else navigationEqual++;
  if(policies.every(p=>outcomes[p].knownPositive===a.knownPositive&&outcomes[p].knownNegative===a.knownNegative&&outcomes[p].unknown===a.unknown))endpointUnchanged++;
  contextsN++;
 }
 return {synthetic:true,contexts:contextsN,runs,periods,counts,navigationComparedWithParallel:{better:navigationBetter,equal:navigationEqual,worse:navigationWorse},contextsWithIdenticalIndependentEndpointCounts:endpointUnchanged,causalClinicalEffect:null,clinicalAuthorization:false};
}
