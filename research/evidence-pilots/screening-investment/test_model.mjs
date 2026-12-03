import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {validateExtraction,trialArithmetic,economicArithmetic,economicSensitivity,resourceBridge,sensitivityGrid,bridgeGrid} from "./arithmetic.mjs";
import {resources,baseContext,fundingPlan,run,report,fixedPlans,evaluatePlans,pareto,scenarioGrid,gridSummary} from "./sequencing.mjs";
const data=JSON.parse(readFileSync(new URL("./extraction.json",import.meta.url),"utf8"));
const committed=JSON.parse(readFileSync(new URL("./derived.json",import.meta.url),"utf8"));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
const clone=x=>JSON.parse(JSON.stringify(x));
const trial=trialArithmetic(data),economic=economicArithmetic(data);
assert.equal(trial.randomized,105934);
assert.equal(trial.analyzed,105915);
assert.equal(trial.rawReadCountDifference,-48444);
assert.equal(trial.rawRecallCountDifference,83);
assert.equal(trial.rawConsensusCountDifference,65);
assert.equal(trial.normalizedConsensusDifference,null);
assert.equal(trial.actualHoursFreed,null);
assert.equal(trial.actualCashSaved,null);
assert.equal(trial.mortalityEffect,null);
near(trial.readsAvoidedPer1000,1000*(109692/52872-61248/53043));
near(trial.extraRecallsPer1000,1000*(1110/53043-1027/52872));
near(trial.extraScreenDetectedPer1000,1000*(338/53043-262/52872));
assert.equal(economic.roundedTotalIncrement,-59321);
assert.equal(economic.reportedTotalIncrement,-59320);
assert.equal(economic.roundingDifference,-1);
assert.equal(economic.readingAndLicenseIncrement,137);
assert.equal(economic.otherScreeningResidual,415);
assert.equal(economic.modeledDownstreamIncrement,-59872);
assert.equal(economic.actualQalyEffect,null);
for(const mutate of [x=>{x.trial.intervention.analyzed=0},x=>{x.trial.control.recalls=1},x=>{x.economic.priceYear=2026},x=>{x.economic.source="unknown"}]){
 const x=clone(data);mutate(x);assert.throws(()=>validateExtraction(x));
}
const sens=sensitivityGrid(data),bridge=bridgeGrid(data);
assert.equal(sens.length,864);
assert.equal(bridge.length,648);
for(const x of sens){
 near(x.total,x.screening+x.downstream);
 near(x.qaly,10.8*x.assumptions.qalyRetention-x.assumptions.extraQalyLoss);
 near(x.downstream,-59872*x.assumptions.downstreamRetention);
 near(x.retentionForCostNeutrality,x.screening/59872);
 assert.equal(x.notAnEmpiricalEstimate,true);
 assert.equal(x.clinicalAuthorization,false);
 if(x.assumptions.downstreamRetention===0)assert.ok(x.total>0);
}
const p={downstreamRetention:1,qalyRetention:1,screeningMultiplier:1,extraCost:0,extraQalyLoss:0};
assert.equal(economicSensitivity(data,p).total,-59320);
assert.equal(economicSensitivity(data,{...p,downstreamRetention:0}).total,552);
assert.throws(()=>economicSensitivity(data,{...p,downstreamRetention:2}));
for(const x of bridge){
 near(x.netReaderHours,x.grossReaderHours-x.additionalReviewHours);
 near(x.availableReaderHours,Math.max(0,x.netReaderHours)*x.assumptions.realizableReaderFraction);
 near(x.releasedReaderCash,x.availableReaderHours*x.assumptions.readerCashFraction*x.assumptions.readerHourCost);
 near(x.incrementalCash,x.diagnosticHours*x.assumptions.diagnosticHourCost+x.assumptions.extraCashCost-x.releasedReaderCash);
 assert.equal(x.observedStaffTime,false);
 assert.equal(x.clinicalAuthorization,false);
 if(x.assumptions.readerCashFraction===0)assert.equal(x.releasedReaderCash,0);
}
const c=baseContext();
const blocked={...c,candidateGate:false};
assert.equal(fundingPlan(blocked,fixedPlans()[3].schedule).feasible,false);
assert.equal(fundingPlan({...c,integrationGate:false},fixedPlans()[3].schedule).feasible,false);
assert.equal(fundingPlan(c,[{project:"candidate",period:0}]).feasible,false);
assert.equal(fundingPlan(c,[{project:"integration",period:0},{project:"candidate",period:0}]).feasible,false);
assert.throws(()=>fundingPlan(c,[{project:"ordinary",period:0},{project:"ordinary",period:1}]));
assert.throws(()=>fundingPlan(c,[{project:"ordinary",period:12}]));
const laterBudget={...c,budget:[10,...Array(11).fill(0)]};
assert.equal(fundingPlan(laterBudget,[{project:"ordinary",period:0}]).feasible,false);
const baseline=run(c,[]);
assert.equal(baseline.feasible,true);
assert.equal(baseline.cases.length,c.periods*c.arrivals);
assert.equal(baseline.finance.total,0);
const late=run({...c,recordLag:3},[]);
assert.equal(report(late,11,5).verified,report(baseline,11,5).verified);
assert.ok(report(late,11,5).recordedVerified<=report(baseline,11,5).recordedVerified);
const noReceiver=run({...c,capacity:{...c.capacity,receiver:0}},[]);
assert.equal(report(noReceiver,11,5).receivingDone,0);
const noReviewer=run({...c,capacity:{...c.capacity,reviewer:0}},fixedPlans()[3].schedule);
assert.ok(noReviewer.cases.some(x=>x.stage==="reviewer"));
const outage=run({...c,outageEvery:1},fixedPlans()[3].schedule);
assert.equal(report(outage,11,5).candidateReads,0);
assert.equal(report(outage,11,5).verified,report(baseline,11,5).verified);
const delayed=run({...c,candidateDelay:24},fixedPlans()[3].schedule);
assert.equal(report(delayed,11,5).candidateReads,0);
assert.ok(delayed.finance.total>0);
let checkedRuns=0,checkedPeriods=0;
for(const ctx of scenarioGrid()){
 const rows=evaluatePlans(ctx),front=pareto(rows);
 assert.ok(front.includes("baseline"));
 assert.equal(rows[0].feasible,true);
 for(const plan of fixedPlans()){
  const x=run(ctx,plan.schedule),row=rows.find(y=>y.id===plan.id);
  assert.equal(x.feasible,row.feasible);
  if(!x.feasible){assert.ok(x.finance.errors.length>0);continue}
  checkedRuns++;
  assert.equal(x.cases.length,ctx.arrivals*ctx.periods);
  assert.equal(x.finance.total,x.finance.periods.reduce((a,p)=>a+p.total,0));
  for(const period of x.periods){
   checkedPeriods++;
   assert.ok(period.funding.total<=period.funding.budget);
   assert.equal(period.funding.total,period.funding.capital+period.funding.recurrent);
   assert.equal(Object.values(period.stages).reduce((a,b)=>a+b,0),period.cohort);
   for(const k of resources){
    assert.equal(period.capacity[k],period.ordinary[k]+period.used[k]+period.remaining[k]);
    assert.equal(ctx.ordinaryDemand[k],period.ordinary[k]+period.unmet[k]);
    assert.ok(period.remaining[k]>=0);
   }
   if(period.outage)assert.equal(period.candidateReads,0);
  }
  for(const episode of x.cases){
   assert.ok(episode.trace.every((e,i)=>i===0||e.period>episode.trace[i-1].period));
   if(episode.adjudication!==null){
    assert.ok(episode.reader!==null&&episode.reader<episode.adjudication);
    if(episode.requiresReceiving)assert.ok(episode.receiver!==null&&episode.receiver<episode.adjudication);
    if(episode.path==="candidate")assert.ok(episode.reviewer!==null&&episode.reviewer<episode.adjudication);
    assert.equal(episode.recorded,episode.adjudication+ctx.recordLag);
   }
  }
  const q=report(x,ctx.periods-1,5);
  assert.equal(q.mature+q.pending,q.eligible);
  assert.equal(q.knownUnfinished+q.verified,q.mature);
  assert.equal(q.recordedVerified+q.late,q.verified);
  assert.ok(q.verified<=q.read);
  assert.ok(q.receivingDone<=q.receivingRequired);
  assert.equal(q.financialCost,q.capitalCost+q.recurrentCost);
  assert.equal(q.clinicalAuthorization,false);
  assert.deepEqual(q,row.report);
 }
}
assert.equal(checkedRuns,3712);
assert.equal(checkedPeriods,44544);
// Prefix invariance for a feasible fixed schedule without future launches.
for(let cutoff=1;cutoff<c.periods;cutoff++){
 const short={...c,periods:cutoff+1,budget:c.budget.slice(0,cutoff+1)};
 assert.deepEqual(report(baseline,cutoff,3),report(run(short,[]),cutoff,3));
}
assert.deepEqual({trial,economic,sensitivity:sens.length,bridge:bridge.length,basePlans:evaluatePlans(c),grid:gridSummary()},committed);
console.log(JSON.stringify({checkedRuns,checkedPeriods,sensitivity:sens.length,bridge:bridge.length}));
