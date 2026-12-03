// Deterministic fictional service exercise. All units, capacities and
// demand are invented. No scheduling, triage or clinical recommendation.
import {requireThat,nat} from "./ledger.mjs";
const roles=["source","receiver","reconciliation"];
const sum=xs=>xs.reduce((a,b)=>a+b,0);
const names=["local","neighbor"];
const stages=["source","receiver","reconciliation","verified"];
const exact=(x,keys)=>requireThat(x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===keys.slice().sort().join("|"),"unexpected fields");
export function validateContext(c){
 exact(c,["synthetic","id","periods","outageStart","outageLength","restorationLag","localArrivals","neighborArrivals","localCapacity","neighborCapacity","fallbackSource","sharedFailure","recordLag","ordinaryLocal","ordinaryNeighbor","transferCapacity","transferPolicy"]);
 requireThat(c.synthetic===true&&typeof c.id==="string"&&c.id.length>0,"fictional context");
 for(const k of ["periods","outageStart","outageLength","restorationLag","localArrivals","neighborArrivals","fallbackSource","recordLag","transferCapacity"])requireThat(nat(c[k])&&c[k]<=100,"invalid "+k);
 requireThat(c.periods>=2&&c.periods<=30&&c.outageStart<c.periods&&c.outageLength>0&&c.localArrivals<=20&&c.neighborArrivals<=20,"invalid horizon/demand");
 requireThat(typeof c.sharedFailure==="boolean"&&["none","declared-overflow"].includes(c.transferPolicy),"invalid exercise mode");
 for(const x of [c.localCapacity,c.neighborCapacity,c.ordinaryLocal,c.ordinaryNeighbor]){
  exact(x,roles);
  requireThat(roles.every(k=>nat(x[k])&&x[k]<=100),"invalid resource");
 }
 return c;
}
export function baseContext(){
 return {synthetic:true,id:"fictional-base",periods:14,outageStart:3,outageLength:4,restorationLag:2,localArrivals:5,neighborArrivals:3,
 localCapacity:{source:8,receiver:7,reconciliation:7},neighborCapacity:{source:6,receiver:6,reconciliation:6},
 fallbackSource:3,sharedFailure:false,recordLag:0,ordinaryLocal:{source:2,receiver:2,reconciliation:1},ordinaryNeighbor:{source:2,receiver:2,reconciliation:1},transferCapacity:2,transferPolicy:"declared-overflow"};
}
function modeAt(c,t){
 if(t<c.outageStart)return "available";
 if(t<c.outageStart+c.outageLength)return "outage";
 if(t<c.outageStart+c.outageLength+c.restorationLag)return "technical-restoration";
 return "available";
}
function capacityAt(c,t){
 const local={...c.localCapacity},neighbor={...c.neighborCapacity},mode=modeAt(c,t);
 if(mode!=="available"){
  local.source=Math.min(local.source,c.fallbackSource);
  if(c.sharedFailure){
   neighbor.source=Math.min(neighbor.source,c.fallbackSource);
   local.receiver=Math.min(local.receiver,c.fallbackSource);
   neighbor.receiver=Math.min(neighbor.receiver,c.fallbackSource);
  }
 }
 return {mode,local,neighbor};
}
function newItem(id,site,t){
 return {id,origin:site,site,opened:t,stage:"source",transferred:null,source:null,receiver:null,reconciliation:null,recorded:null,trace:[]};
}
function reserve(capacity,ordinary){
 const used={},unmet={},available={},protectedOrdinary={};
 for(const k of roles){
  protectedOrdinary[k]=Math.min(capacity[k],ordinary[k]);
  unmet[k]=ordinary[k]-protectedOrdinary[k];
  used[k]=0;available[k]=capacity[k]-protectedOrdinary[k];
 }
 return {capacity,used,unmet,available,protectedOrdinary};
}
export function simulate(c){
 validateContext(c);
 const items=[],periods=[];
 let id=0;
 for(let t=0;t<c.periods;t++){
  for(let i=0;i<c.localArrivals;i++)items.push(newItem(++id,"local",t));
  for(let i=0;i<c.neighborArrivals;i++)items.push(newItem(++id,"neighbor",t));
  const available=capacityAt(c,t),resource={local:reserve(available.local,c.ordinaryLocal),neighbor:reserve(available.neighbor,c.ordinaryNeighbor)};
  let transferred=0;
  // This is a fixed fictional transfer policy, not a medical priority.
  // Transfer only before source work, consume one receiving source slot
  // as a coordination resource, and never transfer back or duplicate.
  if(available.mode!=="available"&&c.transferPolicy==="declared-overflow"){
   const waiting=items.filter(x=>x.site==="local"&&x.stage==="source");
   const overflow=Math.max(0,waiting.length-resource.local.available.source);
   for(const x of waiting.slice(0,Math.min(overflow,c.transferCapacity))){
    if(resource.neighbor.available.source<=0)break;
    resource.neighbor.available.source--;resource.neighbor.used.source++;
    x.site="neighbor";x.transferred=t;
    x.trace.push({period:t,event:"transfer",site:"neighbor"});
    transferred++;
   }
  }
  for(const x of items){
   if(x.stage==="verified")continue;
   if(x.transferred===t)continue;
   const k=x.stage,rs=resource[x.site];
   if(rs.available[k]===0)continue;
   rs.available[k]--;rs.used[k]++;
   x[k]=t;x.trace.push({period:t,event:k,site:x.site});
   x.stage=stages[stages.indexOf(k)+1];
   if(x.stage==="verified")x.recorded=t+c.recordLag;
  }
  for(const site of names)for(const k of roles){
   const q=resource[site];
   requireThat(q.capacity[k]===q.protectedOrdinary[k]+q.used[k]+q.available[k],"resource conservation");
  }
  const backlog=Object.fromEntries(names.map(site=>[site,Object.fromEntries(stages.map(k=>[k,items.filter(x=>x.site===site&&x.stage===k).length]))]));
  requireThat(sum(names.map(site=>sum(Object.values(backlog[site]))))===items.length,"cohort conservation");
  periods.push({period:t,mode:available.mode,transferred,resource,backlog,cohort:items.length});
 }
 return {synthetic:true,context:c,items,periods,clinicalAuthorization:false};
}
export function capacityReport(result,cutoff,horizon){
 requireThat(result.synthetic===true&&nat(cutoff)&&cutoff<result.context.periods&&nat(horizon),"invalid readout");
 const rows=result.items.filter(x=>x.opened<=cutoff);
 const mature=rows.filter(x=>x.opened+horizon<=cutoff),ps=result.periods.filter(x=>x.period<=cutoff);
 const byOrigin=names.map(origin=>{
  const all=rows.filter(x=>x.origin===origin),m=mature.filter(x=>x.origin===origin);
  const knownDone=m.filter(x=>x.reconciliation!==null&&x.reconciliation<=x.opened+horizon&&x.recorded<=cutoff).length;
  const latentDone=m.filter(x=>x.reconciliation!==null&&x.reconciliation<=x.opened+horizon).length;
  return {origin,eligible:all.length,mature:m.length,pending:all.length-m.length,
   declaredTimelyCompletion:latentDone,recordedTimelyCompletion:knownDone,
   unrecordedTimelyCompletion:latentDone-knownDone,
   transferred:all.filter(x=>x.transferred!==null&&x.transferred<=cutoff).length};
 });
 const bySite=names.map(site=>({site,
  totalBacklogArea:sum(ps.map(x=>sum(stages.filter(k=>k!=="verified").map(k=>x.backlog[site][k])))),
  receivedTransferCount:site==="neighbor"?sum(ps.map(x=>x.transferred)):0,
  used:Object.fromEntries(roles.map(k=>[k,sum(ps.map(x=>x.resource[site].used[k]))])),
  unmetOrdinary:Object.fromEntries(roles.map(k=>[k,sum(ps.map(x=>x.resource[site].unmet[k]))]))
 }));
 return {synthetic:true,context:result.context.id,cutoff,horizon,eligible:rows.length,mature:mature.length,
  byOrigin,bySite,declaredTimelyCompletion:sum(byOrigin.map(x=>x.declaredTimelyCompletion)),
  recordedTimelyCompletion:sum(byOrigin.map(x=>x.recordedTimelyCompletion)),
  technicalAvailabilityPeriods:ps.filter(x=>x.mode==="available").length,
  actualClinicalOutcome:null,clinicalAuthorization:false};
}
export function contextGrid(){
 const out=[];
 for(const localArrivals of [3,6])
 for(const neighborArrivals of [2,5])
 for(const fallbackSource of [1,3,5])
 for(const outageLength of [2,5])
 for(const restorationLag of [0,2])
 for(const sharedFailure of [false,true])
 for(const transferCapacity of [1,3])
 for(const recordLag of [0,2]){
  const c={...baseContext(),localArrivals,neighborArrivals,fallbackSource,outageLength,restorationLag,sharedFailure,transferCapacity,recordLag};
  c.id=[localArrivals,neighborArrivals,fallbackSource,outageLength,restorationLag,Number(sharedFailure),transferCapacity,recordLag].join("-");
  out.push(c);
 }
 return out;
}
export function gridSummary(){
 const contexts=contextGrid();
 let runs=0,periods=0,better=0,equal=0,worse=0,neighborWorse=0,localBetterNeighborWorse=0;
 for(const c of contexts){
  const a=capacityReport(simulate({...c,transferPolicy:"none"}),c.periods-1,4);
  const b=capacityReport(simulate(c),c.periods-1,4);
  const delta=b.declaredTimelyCompletion-a.declaredTimelyCompletion;
  if(delta>0)better++;else if(delta<0)worse++;else equal++;
  const nd=b.byOrigin[1].declaredTimelyCompletion-a.byOrigin[1].declaredTimelyCompletion;
  const ld=b.byOrigin[0].declaredTimelyCompletion-a.byOrigin[0].declaredTimelyCompletion;
  if(nd<0)neighborWorse++;
  if(ld>0&&nd<0)localBetterNeighborWorse++;
  runs+=2;periods+=2*c.periods;
 }
 return {synthetic:true,contexts:contexts.length,runs,periods,transferComparedWithNone:{better,equal,worse,neighborWorse,localBetterNeighborWorse},actualClinicalOutcome:null,clinicalAuthorization:false};
}
