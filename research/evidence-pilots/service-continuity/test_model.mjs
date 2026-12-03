import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {replay,validateRegistration,validateHistory} from "./ledger.mjs";
import {baseContext,simulate,capacityReport,contextGrid,gridSummary} from "./capacity.mjs";
import {validateExtraction,summarizeEvidence} from "./evidence.mjs";
import {fixture} from "./fixture.mjs";
const data=JSON.parse(readFileSync(new URL("./extraction.json",import.meta.url),"utf8"));
const committed=JSON.parse(readFileSync(new URL("./derived.json",import.meta.url),"utf8"));
const near=(a,b)=>assert.ok(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-10);
const clone=x=>JSON.parse(JSON.stringify(x));
const e=summarizeEvidence(data);
assert.equal(e.lab.normalRecordedTests,10376);
assert.equal(e.lab.downtimeRecordedTests,293);
assert.equal(e.lab.testTypes,15);
assert.equal(e.lab.positiveContrasts,11);
assert.equal(e.lab.markedSignificant,9);
near(e.lab.simpleUnweightedMeanPercent,38.512);
assert.equal(e.lab.reportedMeanRelativeDelayPercent,62);
assert.equal(e.lab.actualReportingTime,null);
assert.equal(e.lab.clinicalHarm,null);
near(e.incidentReports.reportFraction,76/80381);
near(e.incidentReports.labFraction,37/76);
near(e.incidentReports.medicationFraction,11/76);
assert.equal(e.incidentReports.remainingProcedureRecords,20);
assert.equal(e.incidentReports.clinicalIncidence,null);
for(const mutate of [
 x=>{x.schema="wrong"},
 x=>{x.lab.rows.pop()},
 x=>{x.lab.rows[0].downtime=-1},
 x=>{x.lab.actualReportingTime=20},
 x=>{x.eventStudy.contrasts[0].ci=[0,1]},
 x=>{x.incidentReports.labReports=77},
 x=>{x.incidentReports.procedureSuccessfullyExecuted=76}
]){const x=clone(data);mutate(x);assert.throws(()=>validateExtraction(x))}
const f=fixture(),snap=t=>replay(f.reg,f.events,t),find=(s,id)=>s.obligations.find(x=>x.id===id);
const a=snap(5),b=snap(12),c=snap(16),d=snap(22),late=snap(25),last=snap(30);
assert.equal(a.mode,"suspended");assert.equal(a.verified,1);assert.equal(a.duplicateObservations,1);
assert.equal(a.rejectedEvents,1);
assert.equal(find(a,"b").sent,false);
assert.equal(b.mode,"restored-unreconciled");
assert.equal(find(b,"b").current,"v2");
assert.equal(find(b,"b").verified,false);
assert.equal(find(b,"b").previousVerifications,1);
assert.equal(b.reconciliation,null);
assert.equal(c.mode,"available");
assert.equal(find(c,"b").verified,true);
assert.equal(find(c,"b").verifiedByDue,false);
assert.equal(c.rejectedEvents,6);
assert.equal(find(d,"d").verified,false);
assert.equal(find(d,"d").handled,true);
assert.equal(find(late,"d").verified,true);
assert.equal(find(late,"d").verifiedByDue,true);
assert.equal(last.eligible,5);assert.equal(last.mature,5);assert.equal(last.verified,4);
assert.equal(last.verifiedByDue,2);assert.equal(last.unresolvedMature,1);
assert.deepEqual(last.conditionalTimelyRange,[0.4,0.6]);
assert.equal(last.clinicalAuthorization,false);
assert.equal(last.actualHarm,null);
assert.ok(last.decisions.some(x=>x.reason==="receiver-mismatch"));
assert.ok(last.decisions.some(x=>x.reason==="stale-attempt"));
assert.ok(last.decisions.some(x=>x.reason==="reconciliation-required"));
assert.ok(last.decisions.some(x=>x.reason==="distinct-reviewer-required"));
assert.throws(()=>validateRegistration({...f.reg,synthetic:false}));
assert.throws(()=>validateRegistration({...f.reg,reviewers:[f.reg.owner]}));
assert.throws(()=>validateHistory(f.reg,[...f.events,f.events[0]]));
assert.throws(()=>validateHistory(f.reg,[{...f.events[0],recorded:-1}]));
assert.throws(()=>validateHistory(f.reg,[{...f.events[0],surprise:true}]));
let cutoffChecks=0;
for(let t=0;t<=35;t++){
 const z=snap(t);
 assert.deepEqual(z,replay(f.reg,f.events.filter(x=>x.recorded<=t),t));
 assert.equal(z.eligible,z.mature+z.pending);
 assert.equal(z.eligible,z.obligations.length);
 assert.equal(z.bySite.reduce((n,x)=>n+x.eligible,0),z.eligible);
 assert.equal(z.bySite.reduce((n,x)=>n+x.verifiedByDue,0),z.verifiedByDue);
 assert.ok(z.obligations.every(x=>x.actualPatientOutcome===null));
 assert.ok(z.decisions.every(x=>x.recorded<=t));
 if(z.conditionalTimelyRange)assert.ok(z.conditionalTimelyRange[0]<=z.conditionalTimelyRange[1]);
 for(const x of z.obligations){
  if(x.verified)assert.ok(x.handled&&x.received&&x.sent);
  if(x.handled)assert.ok(x.received&&x.sent);
  if(x.received)assert.ok(x.sent);
  if(x.verifiedByDue)assert.ok(x.verified);
 }
 cutoffChecks++;
}
// Explicit recovery challenges independent of the longer history.
const mini={...f.reg,obligations:[{id:"a",site:"local",version:"v1",receiver:"local-receiver",opened:0,due:3},{id:"b",site:"local",version:"v1",receiver:"local-receiver",opened:4,due:8}]};
const ev=(id,type,at,actor,fields={})=>({id,type,at,recorded:at,actor,...fields});
const events=[
 ev("s","suspend",0,"owner"),ev("r","restore",1,"owner"),
 ev("rec","reconcile",2,"reviewer",{roster:[{id:"a",version:"v1",open:true}]}),
 ev("reopen","reopen",4,"owner",{reconciliation:"rec"})
];
const stale=replay(mini,events,4);
assert.equal(stale.mode,"restored-unreconciled");
assert.equal(stale.decisions.at(-1).reason,"reconciliation-stale");
const sendEvents=[
 ev("reg","register",0,"sender",{obligation:"a",version:"v1",attempt:"a1",channel:"ordinary",receiver:"local-receiver"}),
 ev("reg2","register",0,"sender",{obligation:"a",version:"v1",attempt:"a1",channel:"candidate",receiver:"local-receiver"}),
 ev("send","send",1,"sender",{attempt:"a1"}),
 ev("wrong","verify",1,"reviewer",{attempt:"a1",handling:"not-yet",evidence:"x"}),
 ev("rec","receipt",2,"local-receiver",{attempt:"a1",evidence:"e1"}),
 ev("handle","handle",2,"local-receiver",{attempt:"a1",evidence:"e1"}),
 ev("handle2","handle",2,"local-receiver",{attempt:"a1",evidence:"e2"}),
 ev("verify","verify",3,"reviewer",{attempt:"a1",handling:"e2",evidence:"e3"})
];
const checked=replay(mini,sendEvents,3);
assert.equal(checked.verified,1);
assert.equal(checked.rejectedEvents,3);
assert.ok(checked.decisions.some(x=>x.reason==="attempt-identity-conflict"));
assert.ok(checked.decisions.some(x=>x.reason==="evidence-token-reuse"));
assert.ok(checked.decisions.some(x=>x.reason==="handling-evidence-mismatch"));
const base=baseContext(),br=capacityReport(simulate(base),base.periods-1,4);
assert.equal(br.eligible,112);assert.equal(br.mature,80);
assert.equal(br.declaredTimelyCompletion,46);
assert.equal(br.recordedTimelyCompletion,46);
assert.equal(br.bySite[1].receivedTransferCount,12);
assert.equal(br.actualClinicalOutcome,null);
let runs=0,periods=0;
const roles=["source","receiver","reconciliation"],sites=["local","neighbor"];
for(const ctx of contextGrid()){
 for(const transferPolicy of ["none","declared-overflow"]){
  const cfg={...ctx,transferPolicy},run=simulate(cfg);
  const z=capacityReport(run,cfg.periods-1,4);
  assert.equal(z.eligible,cfg.periods*(cfg.localArrivals+cfg.neighborArrivals));
  assert.equal(z.mature,z.byOrigin.reduce((n,x)=>n+x.mature,0));
  assert.equal(z.declaredTimelyCompletion,z.byOrigin.reduce((n,x)=>n+x.declaredTimelyCompletion,0));
  assert.ok(z.recordedTimelyCompletion<=z.declaredTimelyCompletion);
  if(transferPolicy==="none")assert.ok(run.items.every(x=>x.transferred===null));
  for(const period of run.periods){
   periods++;
   assert.equal(period.cohort,(period.period+1)*(cfg.localArrivals+cfg.neighborArrivals));
   assert.ok(period.transferred<=cfg.transferCapacity);
   assert.equal(period.cohort,sites.reduce((n,site)=>n+Object.values(period.backlog[site]).reduce((a,b)=>a+b,0),0));
   for(const site of sites)for(const k of roles){
    const res=period.resource[site];
    assert.equal(res.capacity[k],res.protectedOrdinary[k]+res.used[k]+res.available[k]);
    assert.ok(res.available[k]>=0);
    assert.equal(res.protectedOrdinary[k]+res.unmet[k],(site==="local"?cfg.ordinaryLocal:cfg.ordinaryNeighbor)[k]);
   }
  }
  for(const x of run.items){
   assert.ok(x.trace.every((e,i)=>i===0||e.period>x.trace[i-1].period));
   assert.ok(x.source===null||x.source>=x.opened);
   if(x.transferred!==null){assert.equal(x.origin,"local");assert.equal(x.site,"neighbor");if(x.source!==null)assert.ok(x.source>x.transferred)}
   if(x.receiver!==null)assert.ok(x.source!==null&&x.receiver>x.source);
   if(x.reconciliation!==null){assert.ok(x.receiver!==null&&x.reconciliation>x.receiver);assert.equal(x.recorded,x.reconciliation+cfg.recordLag)}
  }
  runs++;
 }
}
assert.equal(runs,768);assert.equal(periods,10752);
const grid=gridSummary();
assert.equal(grid.contexts,384);
assert.equal(grid.transferComparedWithNone.better+grid.transferComparedWithNone.equal+grid.transferComparedWithNone.worse,384);
assert.equal(grid.transferComparedWithNone.neighborWorse,170);
assert.equal(grid.transferComparedWithNone.localBetterNeighborWorse,130);
assert.deepEqual({evidence:e,ledger:[5,12,16,22,25,30].map(snap),capacity:br,grid},committed);
console.log(JSON.stringify({cutoffChecks,runs,periods}));
