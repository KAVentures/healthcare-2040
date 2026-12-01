import assert from "node:assert/strict";
import {registration as validateRegistration,validateEvents,report,contrast} from "./model.mjs";
import {registration,events} from "./fixture.mjs";
const copy=x=>JSON.parse(JSON.stringify(x));
const early=report(registration,events,12),mid=report(registration,events,20),late=report(registration,events,30);
assert.equal(early.overall.byArm.ordinary.outcomes.completion.mature,9);
assert.equal(early.overall.byArm.ordinary.outcomes.completion.notDue,3);
assert.equal(early.overall.byArm.ordinary.outcomes["adverse-event"].mature,0);
assert.equal(mid.overall.byArm.candidate.outcomes.completion.retracted,1);
assert.equal(late.overall.byArm.ordinary.outcomes.completion.known,10);
assert.equal(late.overall.byArm.candidate.outcomes.completion.known,6);
assert.equal(late.overall.byArm.candidate.outcomes.completion.retracted,1);
assert.equal(late.overall.byArm.candidate.outcomes.completion.positive,5);
assert.equal(late.overall.byArm.ordinary.outcomes.completion.positive,6);
assert.equal(late.overall.byArm.candidate.exposure.noRecordedExposure,1);
assert.equal(late.overall.byArm.candidate.exposure.otherOnly,1);
assert.equal(late.overall.byArm.candidate.exposure.mixed,1);
assert.equal(late.overall.byArm.candidate.exposure.assignedOnly,9);
assert(late.overall.comparisons.candidate.completion.includesZero);
assert(late.overall.comparisons.candidate.completion.observedCompleteCaseDifference>0);
for(let t=0;t<=40;t++){
 const x=report(registration,events,t);
 assert.equal(x.eventsVisible,events.filter(e=>e.recordedAt<=t).length);
 for(const a of registration.arms)for(const e of registration.endpoints){
  const z=x.overall.byArm[a].outcomes[e.id];
  assert.equal(z.registered,z.assigned+z.notAssigned);
  assert.equal(z.assigned,z.mature+z.notDue);
  assert.equal(z.mature,z.known+z.unresolved);
  assert.equal(z.known,z.positive+z.negative);
  if(z.bounds){
   assert(z.bounds.lower>=0&&z.bounds.upper<=1&&z.bounds.lower<=z.bounds.upper);
   if(z.observedRate!==null)assert(z.bounds.lower<=z.observedRate&&z.observedRate<=z.bounds.upper);
  }else assert.equal(z.mature,0);
 }
 // Future recordings cannot change historical report content.
 assert.deepEqual(x,report(registration,events.filter(e=>e.recordedAt<=t),t));
}
function rejectReg(f){const x=copy(registration);f(x);assert.throws(()=>validateRegistration(x))}
function rejectEvents(f){const x=copy(events);f(x);assert.throws(()=>validateEvents(registration,x))}
rejectReg(x=>x.cohort.push(x.cohort[0]));
rejectReg(x=>x.cohort[0].arm="unknown");
rejectReg(x=>x.cohort[0].personName="unexpected");
rejectReg(x=>x.endpoints.push({...x.endpoints[0],id:"second-primary"}));
rejectReg(x=>x.endpoints[0].window=0);
rejectReg(x=>x.reference="missing");
rejectEvents(x=>x.push(x[0]));
rejectEvents(x=>x[0].unit="unknown");
rejectEvents(x=>x[0].recordedAt=-1);
rejectEvents(x=>x[0].arm="invalid");
rejectEvents(x=>x[0].note="unknown-field");
rejectEvents(x=>x.find(e=>e.kind==="outcome").value=2);
rejectEvents(x=>x.find(e=>e.kind==="outcome").endpoint="unknown");
rejectEvents(x=>x.find(e=>e.kind==="outcome").supersedes="stale");
rejectEvents(x=>x.find(e=>e.supersedes).supersedes="stale");
rejectEvents(x=>x.find(e=>e.status==="retracted").value=1);
rejectEvents(x=>x.reverse());
assert.throws(()=>report(registration,events,-1));
assert.equal(contrast({bounds:null},{bounds:null},"benefit"),null);
console.log("Outcome ledger fixtures, revisions, historical snapshots and invalid inputs verified.");
