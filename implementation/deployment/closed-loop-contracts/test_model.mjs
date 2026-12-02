import assert from "node:assert/strict";
import {contracts} from "./contracts.mjs";
import {validateContract,makeRegistry,validateRoster,orderedEvents} from "./schema.mjs";
import {snapshot} from "./model.mjs";
import {summarize,transitionBreakdown,compareArms} from "./metrics.mjs";
import {fixture} from "./fixture.mjs";
import {scenarioDefinitions} from "./scenario-definitions.mjs";

const f=fixture();
const by=(t)=>new Map(snapshot(contracts,f.roster,f.events,t).map(x=>[x.id,x]));
const last=by(40);
assert.equal(f.roster.length,42);
assert.equal(f.events.length,399);
assert.equal(last.size,42);
for(const d of scenarioDefinitions){
 const x=last.get(d.id);
 assert.equal(x.status,d.expected,d.id);
 assert.equal(x.assignedArm,d.assignedArm);
 assert.equal(x.site,d.site);
 assert.equal(x.group,d.group);
 assert.equal(x.mature,d.due<=40);
 if(x.clinicalCompleted){
  assert.equal(x.accepted,true);
  assert.equal(x.receiver,true);
  assert.equal(x.service,true);
  assert.equal(x.administrativeCompleted,false);
 }
 if(x.administrativeCompleted)assert.equal(x.clinicalCompleted,false);
 assert.equal(x.trace.length,f.events.filter(e=>e.caseId===d.id&&e.recorded<=40).length);
 assert.equal(x.trace.filter(t=>t.result==="blocked").length,x.violations.length);
}
assert.equal(by(20).get("clinical-late-record").status,"unresolved-due");
assert.equal(by(29).get("clinical-late-record").status,"unresolved-due");
assert.equal(by(30).get("clinical-late-record").status,"clinical-completion-recorded");
assert.equal(by(12).get("clinical-retracted").status,"clinical-completion-recorded");
assert.equal(by(18).get("clinical-retracted").status,"pending-not-due");
assert.equal(last.get("clinical-unknown-outcome").attempts,1);
assert.equal(last.get("clinical-unknown-outcome").unknownOperations,1);
assert.equal(last.get("clinical-duplicate-id").attempts,1);
assert.equal(last.get("clinical-escalation-late").overdueAcknowledgments,1);
assert.equal(last.get("clinical-escalation-late").lateAcknowledgments,1);
assert.equal(last.get("clinical-fallback-unavailable").fallbackUnavailable,1);
assert.equal(last.get("clinical-fallback-completed").fallbackCompleted,1);
assert.equal(last.get("clinical-fallback-completed").clinicalCompleted,false);
assert.equal(last.get("administrative-closure").violations[0].reasons[0],"closure-out-of-scope");
assert.equal(last.get("administrative-pending").mature,false);
assert.equal(last.get("administrative-pending").status,"pending-not-due");
assert.equal(last.get("clinical-revised-input").attempts,0);
assert.equal(last.get("clinical-stale-input").attempts,0);
assert.equal(last.get("clinical-material-change").attempts,0);
assert.equal(last.get("clinical-past-approval").attempts,0);
const global=summarize([...last.values()],[])[0];
assert.equal(global.eligible,42);
assert.equal(global.mature,41);
assert.equal(global.clinicalEligible,32);
assert.equal(global.clinicalCompleted,2);
assert.equal(global.administrativeEligible,10);
assert.equal(global.administrativeMature,9);
assert.equal(global.administrativeDelivered,2);
assert.equal(global.clinicalRecordedCompletionFraction,2/32);
assert.equal(global.administrativeRecordedDeliveryFraction,2/9);
assert.equal(global.blockedEvents,45);
assert.equal(global.blockedCases,27);
const groups=summarize([...last.values()]);
for(const k of ["eligible","mature","pending","clinicalEligible","clinicalCompleted","administrativeDelivered","blockedCases","blockedEvents"]){
 assert.equal(groups.reduce((a,g)=>a+g[k],0),global[k],k);
}
for(const g of transitionBreakdown([...last.values()])){
 assert.equal(g.discordant,0);
 assert.ok(g.stages.clinicalCompleted<=g.stages.service);
 assert.ok(g.stages.service<=g.stages.receiver);
 assert.ok(g.stages.receiver<=g.stages.accepted);
}
const compared=compareArms([...last.values()],"usual-plus","candidate");
assert.equal(compared.arms["usual-plus"].eligibleMature,15);
assert.equal(compared.arms.candidate.eligibleMature,17);
assert.ok(compared.logicalDifferenceRange[0]<=compared.recordedFractionDifference);
assert.ok(compared.logicalDifferenceRange[1]>=compared.recordedFractionDifference);
assert.equal(compareArms([],"usual-plus","candidate").recordedFractionDifference,null);
assert.throws(()=>compareArms([],"candidate","candidate"));
assert.throws(()=>summarize([],["unknown"]));
assert.throws(()=>makeRegistry([contracts[0],contracts[0]]));
assert.throws(()=>validateContract({...contracts[0],allowed:["close-clinical-obligation"]}));
assert.throws(()=>validateContract({...contracts[1],receiverRequired:false}));
assert.throws(()=>validateRoster([f.roster[0],f.roster[0]],makeRegistry(contracts)));
assert.throws(()=>orderedEvents([f.events[0],f.events[0]],validateRoster(f.roster,makeRegistry(contracts))));
assert.throws(()=>snapshot(contracts,f.roster,[{...f.events[0],synthetic:false}],0));
assert.throws(()=>snapshot(contracts,f.roster,[{...f.events[0],recorded:-1}],0));
assert.throws(()=>snapshot(contracts,f.roster,[{...f.events[0],caseId:"unknown"}],0));
assert.throws(()=>snapshot(contracts,f.roster,f.events,-1));

// Temporal replay: the report at each cutoff is invariant to adding future valid records.
for(let cutoff=0;cutoff<=42;cutoff++){
 const full=snapshot(contracts,f.roster,f.events,cutoff);
 const prefix=snapshot(contracts,f.roster,f.events.filter(e=>e.recorded<=cutoff),cutoff);
 assert.deepEqual(full,prefix);
 const reversed=snapshot(contracts,f.roster,[...f.events].reverse(),cutoff);
 assert.deepEqual(full,reversed);
 const summary=summarize(full,[])[0];
 assert.equal(summary.eligible,summary.mature+summary.pending);
 assert.equal(summary.eligible,summary.clinicalEligible+summary.administrativeEligible);
 assert.equal(Object.values(summary.statuses).reduce((a,v)=>a+v,0),summary.eligible);
 assert.ok(summary.clinicalMatureCompleted<=summary.clinicalMature);
 assert.ok(summary.administrativeMatureDelivered<=summary.administrativeMature);
 assert.equal(full.some(x=>x.clinicalCompleted&&x.administrativeCompleted),false);
}
console.log("Closed-loop contract regression suite passed.");
