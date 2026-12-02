import {invariant,nonempty} from "./schema.mjs";

export function summarize(cases,groupBy=["assignedArm","site","group","contract"]){
 invariant(Array.isArray(cases),"case reports required");
 invariant(Array.isArray(groupBy)&&new Set(groupBy).size===groupBy.length&&groupBy.every(k=>["assignedArm","site","group","contract"].includes(k)),"invalid grouping");
 const groups=new Map();
 for(const x of cases){
  const k=JSON.stringify(groupBy.map(g=>x[g]));
  if(!groups.has(k))groups.set(k,{group:Object.fromEntries(groupBy.map(g=>[g,x[g]])),eligible:0,mature:0,pending:0,clinicalEligible:0,clinicalMature:0,administrativeEligible:0,administrativeMature:0,clinicalCompleted:0,clinicalMatureCompleted:0,administrativeDelivered:0,administrativeMatureDelivered:0,matureUnresolved:0,declined:0,withdrawn:0,invalidated:0,accepted:0,receiving:0,service:0,attempted:0,unknownOperations:0,overdueAcknowledgments:0,lateAcknowledgments:0,fallbackUnavailable:0,fallbackCompleted:0,blockedEvents:0,blockedCases:0,statuses:{}});
  const g=groups.get(k);
  g.eligible++;g.mature+=Number(x.mature);g.pending+=Number(!x.mature);
  const clinical=x.contract.startsWith("clinical-coordination@");
  if(clinical){g.clinicalEligible++;g.clinicalMature+=Number(x.mature);g.clinicalCompleted+=Number(x.clinicalCompleted);g.clinicalMatureCompleted+=Number(x.mature&&x.clinicalCompleted)}
  else{g.administrativeEligible++;g.administrativeMature+=Number(x.mature);g.administrativeDelivered+=Number(x.administrativeCompleted);g.administrativeMatureDelivered+=Number(x.mature&&x.administrativeCompleted)}
  g.matureUnresolved+=Number(x.mature&&!x.clinicalCompleted&&!x.administrativeCompleted&&!x.declined&&!x.withdrawn);
  for(const [a,b] of [["declined","declined"],["withdrawn","withdrawn"],["invalidated","invalidated"],["accepted","accepted"],["receiving","receiver"],["service","service"]])g[a]+=Number(x[b]);
  g.attempted+=Number(x.attempts>0);
  for(const f of ["unknownOperations","overdueAcknowledgments","lateAcknowledgments","fallbackUnavailable","fallbackCompleted"])g[f]+=x[f];
  g.blockedEvents+=x.violations.length;g.blockedCases+=Number(x.violations.length>0);
  g.statuses[x.status]=(g.statuses[x.status]??0)+1;
 }
 return [...groups.values()].map(g=>({...g,
  clinicalRecordedCompletionFraction:g.clinicalMature?g.clinicalMatureCompleted/g.clinicalMature:null,
  administrativeRecordedDeliveryFraction:g.administrativeMature?g.administrativeMatureDelivered/g.administrativeMature:null}));
}

export function transitionBreakdown(cases){
 const stages=["accepted","receiver","service","clinicalCompleted"];
 const clinical=cases.filter(x=>x.contract.startsWith("clinical-coordination@"));
 const groups=new Map();
 for(const x of clinical){
  const k=JSON.stringify([x.assignedArm,x.site,x.group]);
  if(!groups.has(k))groups.set(k,{arm:x.assignedArm,site:x.site,group:x.group,eligible:0,mature:0,stages:{},discordant:0,declined:0,withdrawn:0,unresolved:0});
  const g=groups.get(k);g.eligible++;if(!x.mature)continue;g.mature++;
  for(const stage of stages)g.stages[stage]=(g.stages[stage]??0)+Number(x[stage]);
  g.discordant+=Number(x.clinicalCompleted&&(!x.accepted||!x.receiver||!x.service));
  g.declined+=Number(x.declined);g.withdrawn+=Number(x.withdrawn);g.unresolved+=Number(!x.clinicalCompleted&&!x.declined&&!x.withdrawn);
 }
 return [...groups.values()].map(g=>({...g,stages:Object.fromEntries(stages.map(s=>[s,g.stages[s]??0]))}));
}

export function compareArms(cases,reference,candidate){
 invariant(nonempty(reference)&&nonempty(candidate)&&reference!==candidate,"distinct arm names required");
 const clinical=cases.filter(x=>x.mature&&x.contract.startsWith("clinical-coordination@"));
 const out={};
 for(const a of [reference,candidate]){
  const rows=clinical.filter(x=>x.assignedArm===a);
  const recorded=rows.filter(x=>x.clinicalCompleted).length;
  const declined=rows.filter(x=>x.declined&&!x.clinicalCompleted).length;
  const withdrawn=rows.filter(x=>x.withdrawn&&!x.declined&&!x.clinicalCompleted).length;
  const unresolved=rows.length-recorded-declined-withdrawn;
  // Illustrative bounds for a declared binary completion endpoint, treating
  // every other state as unknown, including patient decisions. Not inference.
  out[a]={eligibleMature:rows.length,recorded,declined,withdrawn,unresolved,missingOrOther:rows.length-recorded,recordedFraction:rows.length?recorded/rows.length:null,logicalRange:rows.length?[recorded/rows.length,1]:null};
 }
 const a=out[reference],b=out[candidate];
 return {reference,candidate,arms:out,recordedFractionDifference:a.recordedFraction===null||b.recordedFraction===null?null:b.recordedFraction-a.recordedFraction,logicalDifferenceRange:a.logicalRange&&b.logicalRange?[b.logicalRange[0]-a.logicalRange[1],b.logicalRange[1]-a.logicalRange[0]]:null,interpretation:"Descriptive fictional recorded-state accounting. Assignment labels do not imply randomization. Bounds assume verified positives are true and all other states unknown; no clinical effect or causal inference."};
}
