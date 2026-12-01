import assert from "node:assert/strict";
import {validatePlan,validateObservations,summarizeStates,compareForecast,evaluate} from "./model.mjs";
import {fixture} from "./fixture.mjs";
const {plan,records}=fixture(),copy=x=>JSON.parse(JSON.stringify(x));
const report=evaluate(plan,records);
assert.equal(report.trainingEpisodes,200);
assert.equal(report.holdoutEpisodes,100);
assert.equal(report.results.length,6);
assert(report.results.every(x=>x.holdout.overall.notMature===0));
assert(report.results.every(x=>x.training.overall.notMature>0));
assert(report.results.some(x=>x.training.overall.missing>0));
assert(report.results.some(x=>x.training.overall.missing===0));
assert(report.results.some(x=>x.holdout.overall.missing>0));
assert(report.results.some(x=>x.holdout.overall.missing===0));
for(const result of report.results){
 for(const a of [result.training,result.holdout]){
  assert.equal(a.overall.eligible,a.overall.mature+a.overall.notMature);
  assert.equal(a.overall.mature,a.overall.known+a.overall.missing);
  assert(a.overall.observedMedian<=a.overall.observedP90);
  assert(a.overall.withinBounds.lower<=a.overall.withinBounds.upper);
  assert(a.overall.withinBounds.lower<=a.overall.observedWithinShare);
  assert(a.overall.withinBounds.upper>=a.overall.observedWithinShare);
  for(const field of ["eligible","mature","known","missing","within"]){
   assert.equal(a.bySite.reduce((n,x)=>n+x[field],0),a.overall[field]);
   assert.equal(a.byDayType.reduce((n,x)=>n+x[field],0),a.overall[field]);
  }
 }
 assert.equal(result.pooled.predictedWithinShare,result.training.overall.observedWithinShare);
 assert(result.pooled.distanceOutsideBounds>=0);
 for(const d of result.byDay)assert.equal(d.stratified.predictedWithinShare,result.training.byDayType.find(x=>x.dayType===d.dayType).observedWithinShare);
}
for(const a of [...report.trainingCapacity,...report.finalCapacity]){
 assert.equal(a.expectedDays,a.recordedDays+a.missingRows);
 for(const x of Object.values(a.fields))assert.equal(x.knownDays+x.missingDays,a.expectedDays);
 assert(a.occupancyExceedsStaffedDays<=a.knownOccupancyStaffedPairs);
}
const late=copy(records);
late.events=late.events.filter(x=>x.recordedAt<=plan.split);
const onlyTrain=evaluate(plan,late);
assert.deepEqual(report.results.map(x=>x.training),onlyTrain.results.map(x=>x.training));
assert.deepEqual(report.results.map(x=>x.pooled.predictedWithinShare),onlyTrain.results.map(x=>x.training.overall.observedWithinShare));
const changed=copy(records);
const holdout=new Set(plan.cohort.filter(x=>x.entry>=plan.split).map(x=>x.id));
changed.events=changed.events.filter(x=>!holdout.has(x.episode));
const erased=evaluate(plan,changed);
assert.deepEqual(report.results.map(x=>x.training),erased.results.map(x=>x.training));
assert(erased.results.every(x=>x.holdout.overall.known===0));
assert(erased.results.every(x=>x.holdout.overall.withinBounds.lower===0&&x.holdout.overall.withinBounds.upper===1));
assert.equal(compareForecast(null,report.results[0].holdout.overall),null);
const sample=summarizeStates([{state:"not-applicable"},{state:"not-mature"},{state:"known",duration:2,within:true},{state:"missing",missingFrom:true,missingTo:false}]);
assert.deepEqual(sample.withinBounds,{lower:0.5,upper:1});
assert.equal(sample.observedMedian,2);
assert.equal(sample.missingFrom,1);
assert.deepEqual(summarizeStates([{state:"not-mature"}]).withinBounds,null);
const rev=copy(records);rev.events.reverse();rev.capacity.reverse();assert.deepEqual(evaluate(plan,rev),report);
const rejectP=f=>{const x=copy(plan);f(x);assert.throws(()=>validatePlan(x))};
const rejectR=f=>{const x=copy(records);f(x);assert.throws(()=>validateObservations(plan,x))};
rejectP(x=>x.cohort.push(x.cohort[0]));
rejectP(x=>x.cohort[0].expected.reverse());
rejectP(x=>x.cohort[0].route="invalid");
rejectP(x=>x.thresholds.boarding=0);
rejectP(x=>x.split=x.finalCutoff);
rejectP(x=>x.finalCutoff=100000000);
rejectR(x=>x.events.push(x.events[0]));
rejectR(x=>x.events[0].episode="unknown");
rejectR(x=>x.events[0].stage="arrival");
rejectR(x=>x.events[0].recordedAt=0);
rejectR(x=>x.events[0].observedAt=100000);
rejectR(x=>x.events[0].patientName="unexpected");
rejectR(x=>x.events.push({...x.events[0],id:"new-id"}));
rejectR(x=>x.capacity.push(x.capacity[0]));
rejectR(x=>x.capacity[0].staffedBeds=x.capacity[0].physicalBeds+1);
rejectR(x=>x.capacity[0].receiverSlots=-1);
rejectR(x=>x.capacity[0].recordedAt=0);
console.log("Temporal calibration and missingness fixtures passed.");
