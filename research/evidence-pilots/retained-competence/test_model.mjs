import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {validate,contrast,summarize,binaryBounds,differenceBounds,pairedBounds,missingnessGrid} from "./model.mjs";
import {validatePlan,validateHistory,snapshot,fixture} from "./assessment.mjs";
import {baseContext,validateContext,simulate,report,contextGrid,compareGrid,gridSummary} from "./capacity.mjs";
const data=JSON.parse(readFileSync(new URL("./extraction.json",import.meta.url),"utf8"));
const committed=JSON.parse(readFileSync(new URL("./derived.json",import.meta.url),"utf8"));
const committedGrid=readFileSync(new URL("./contexts.jsonl",import.meta.url),"utf8").trim().split("\n").map(x=>JSON.parse(x));
const clone=x=>JSON.parse(JSON.stringify(x));
const near=(a,b)=>assert.ok(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-10);
const ev=summarize(data);
assert.equal(ev.observational.n,1443);
near(ev.observational.raw.difference,145/648-226/795);
assert.equal(ev.observational.adjustedOR,0.69);
assert.equal(ev.observational.causalSkillEffect,null);
assert.equal(ev.prospective.inexperiencedProcedures,1805);
assert.equal(ev.prospective.otherProcedures,3208);
near(ev.prospective.after.difference,173/476-216/678);
assert.equal(ev.prospective.adjustedAfter.or,1.03);
assert.equal(ev.prospective.experiencedPhaseCells,null);
assert.equal(ev.review.allPredictionIntervalsIncludeNull,true);
assert.equal(ev.review.laterUnaidedTrials,0);
assert.equal(ev.pooledEffect,null);
assert.throws(()=>contrast({n:1,events:2},{n:1,events:0}));
for(const mutate of [
 x=>{x.schema="wrong"},
 x=>{x.observational.pre.events=800},
 x=>{x.observational.adjustedSupplementVerified=true},
 x=>{x.prospective.endpoint="ADR"},
 x=>{x.prospective.operators=1},
 x=>{x.prospective.experiencedPhaseCells=[]},
 x=>{x.fellowTrial.postUnaided=0},
 x=>{x.review.laterUnaidedTrials=5}
]){const x=clone(data);mutate(x);assert.throws(()=>validate(x))}
let binaryCases=0;
for(let n=0;n<=20;n++)for(let p=0;p<=n;p++)for(let q=0;q<=n-p;q++){
 const x=binaryBounds(n,p,q);
 assert.equal(x.unknown,n-p-q);
 if(n===0)assert.equal(x.range,null);
 else{
  near(x.range[0],p/n);near(x.range[1],(n-q)/n);
  for(let u=0;u<=x.unknown;u++)assert.ok((p+u)/n>=x.range[0]-1e-12&&(p+u)/n<=x.range[1]+1e-12);
 }
 binaryCases++;
}
const possible=x=>x==="unknown"?[0,1]:[Number(x==="pass")];
let pairCases=0;
for(const a of ["pass","fail","unknown"])for(const b of ["pass","fail","unknown"])
for(const c of ["pass","fail","unknown"])for(const d of ["pass","fail","unknown"]){
 const oracle=possible(a).flatMap(i=>possible(b).flatMap(j=>possible(c).flatMap(k=>possible(d).map(l=>j-i+l-k))));
 assert.deepEqual(pairedBounds([{id:"a",baseline:a,followup:b},{id:"b",baseline:c,followup:d}]).followupMinusBaselineCountRange,[Math.min(...oracle),Math.max(...oracle)]);
 pairCases++;
}
assert.throws(()=>pairedBounds([{id:"a",baseline:"pass",followup:"pass"},{id:"a",baseline:"fail",followup:"unknown"}]));
const mg=missingnessGrid();
assert.equal(mg.length,144);
for(const row of mg){
 assert.ok(row.conditionalDifference[0]<=row.conditionalDifference[1]);
 assert.ok(row.conditionalDifference[0]>=-1-1e-12&&row.conditionalDifference[1]<=1+1e-12);
 assert.equal(row.assumptionsNotMeasured,true);
}
assert.deepEqual(differenceBounds(binaryBounds(4,1,1),binaryBounds(4,2,1)),[-0.25,0.5]);
const f=fixture(),snap=t=>snapshot(f.plan,f.exposures,f.records,t);
const get=(s,id)=>s.rows.find(x=>x.appointment===id);
assert.equal(f.plan.appointments.length,32);
assert.equal(snap(5).pairedTransfer.n,0);
assert.equal(snap(25).pairedTransfer.n,8);
assert.equal(snap(25).pairedTransfer.completePairs,3);
assert.equal(get(snap(25),"l5-delayed").outcome,"pass");
assert.equal(get(snap(27),"l5-delayed").outcome,"unknown");
assert.ok(get(snap(27),"l5-delayed").reasons.includes("prior-item-exposure"));
assert.equal(get(snap(27),"l6-delayed").outcome,"unknown");
assert.equal(get(snap(28),"l6-delayed").outcome,"pass");
assert.equal(get(snap(28),"l0-delayed").outcome,"fail");
assert.equal(get(snap(29),"l0-delayed").outcome,"pass");
assert.equal(get(snap(25),"l1-delayed").criticalError,true);
assert.equal(get(snap(25),"l1-delayed").outcome,"unknown");
assert.ok(get(snap(25),"l2-delayed").reasons.includes("mode-mismatch"));
assert.ok(get(snap(25),"l3-delayed").reasons.includes("configuration-mismatch"));
assert.ok(get(snap(35),"l4-recovery").reasons.includes("reference-or-rubric-mismatch"));
assert.equal(get(snap(35),"l7-delayed").outcome,"unknown");
assert.deepEqual(snap(35).pairedTransfer.followupMinusBaselineCountRange,[-4,1]);
assert.equal(snap(35).credentialGranted,false);
for(const mutate of [
 p=>{p.synthetic=false},
 p=>{p.appointments.pop()},
 p=>{p.forms[0].items.push(p.forms[0].items[0])},
 p=>{p.appointments[0].form="train"},
 p=>{p.appointments[1].start=0},
 p=>{p.assessors.push(p.participants[0].id)}
]){const p=clone(f.plan);mutate(p);assert.throws(()=>validatePlan(p))}
for(const mutate of [
 records=>{records.push(clone(records[0]))},
 records=>{records[0].scope="unavailable"},
 records=>{records[0].recorded=-1},
 records=>{records.push({...records[0],id:"another-root"})},
 records=>{records.at(-1).recorded=0}
]){const rows=clone(f.records);mutate(rows);assert.throws(()=>validateHistory(f.plan,f.exposures,rows))}
const contaminated=clone(f.plan);
contaminated.forms.find(x=>x.id==="delayed").items=["b1","d2"];
const contaminatedResult=snapshot(contaminated,f.exposures,f.records,35);
assert.ok(get(contaminatedResult,"l0-delayed").reasons.includes("reused-assessment-item"));
let cutoffChecks=0;
for(let t=0;t<=40;t++){
 const s=snap(t);
 assert.deepEqual(s,snapshot(f.plan,f.exposures.filter(x=>x.recorded<=t),f.records.filter(x=>x.recorded<=t),t));
 for(const g of s.groups){
  assert.equal(g.eligible,g.mature+g.pending);
  assert.equal(g.mature,g.competence.positive+g.competence.negative+g.competence.unknown);
  assert.equal(g.mature,g.criticalErrors.positive+g.criticalErrors.negative+g.criticalErrors.unknown);
 }
 assert.ok(s.rows.every(x=>x.credentialGranted===false));
 assert.equal(s.clinicalAuthorization,false);
 cutoffChecks++;
}
const base=baseContext(),policies=["ordinary","routine-assistance","protected-practice","faculty-investment"];
assert.throws(()=>validateContext({...base,workers:0}));
assert.throws(()=>validateContext({...base,experienced:9}));
assert.throws(()=>simulate(base,"invented"));
let runs=0,periods=0,readouts=0;
for(const c of contextGrid())for(const policy of policies){
 const run=simulate(c,policy);
 assert.equal(run.completed.length+run.pending.length,c.initialQueue+c.arrivals*c.periods);
 assert.equal(new Set([...run.completed,...run.pending].map(x=>x.id)).size,c.initialQueue+c.arrivals*c.periods);
 assert.ok(run.completed.every(x=>x.completed>=x.arrived));
 for(const p of run.periods){
  assert.equal(p.baseSlots,p.protectedDemandDone+p.practice+p.ordinaryCompleted+p.assistedCompleted-p.extraUsed+p.idle);
  assert.equal(p.protectedDemandDone+p.protectedDemandUnmet,c.ordinaryDemand);
  assert.ok(p.practice<=p.facultyBudget);
  assert.ok(p.extraUsed<=p.extraCreated);
  if(p.outage)assert.equal(p.assistedCompleted,0);
  assert.equal(p.transitions.length,c.workers);
  assert.equal(p.practice,p.transitions.filter(x=>x.practiced).length);
  assert.equal(p.qualifiedAtStart,p.transitions.filter(x=>x.before>=c.independentThreshold).length);
  assert.equal(p.qualifiedAfter,p.transitions.filter(x=>x.after>=c.independentThreshold).length);
  for(const w of p.transitions){
   assert.ok(w.before>=0&&w.before<=c.maxSkill&&w.after>=0&&w.after<=c.maxSkill);
   assert.ok(w.independentWork===0||w.before>=c.independentThreshold);
   if(w.practiced||w.independentWork>0)assert.equal(w.unexercised,0);
  }
  periods++;
 }
 for(let t=0;t<c.periods;t++){
  const z=report(run,t);
  const completed=run.completed.filter(x=>x.completed<=t);
  const actualMature=[...run.completed,...run.pending].filter(x=>x.arrived+c.lateHorizon<=t);
  const timely=completed.filter(x=>x.arrived+c.lateHorizon<=t&&x.completed<=x.arrived+c.lateHorizon);
  assert.equal(z.mature,actualMature.length);
  assert.equal(z.timely,timely.length);
  assert.equal(z.completed,completed.length);
  assert.equal(z.eligible,z.completed+z.queue);
  assert.equal(z.eligible,z.mature+z.pendingOutcome);
  assert.ok(z.timely<=z.mature);
  assert.equal(z.actualCompetence,null);
  assert.equal(z.clinicalAuthorization,false);
  readouts++;
 }
 runs++;
}
assert.equal(runs,1024);assert.equal(periods,16384);assert.equal(readouts,16384);
const grid=compareGrid();
assert.equal(grid.length,256);
assert.deepEqual(grid,committedGrid);
const summary=gridSummary(grid);
assert.equal(summary.protectedVersusRoutine.timely.better+summary.protectedVersusRoutine.timely.equal+summary.protectedVersusRoutine.timely.worse,256);
assert.equal(summary.protectedVersusRoutine.timelyLossWithQualifiedGain,18);
const calculated={evidence:ev,missingness:mg,assessment:[5,15,25,27,28,29,35].map(snap),capacity:policies.map(p=>report(simulate(base,p),base.periods-1)),grid:summary};
assert.deepEqual(calculated,committed);
console.log(JSON.stringify({binaryCases,pairCases,cutoffChecks,runs,periods,readouts}));
