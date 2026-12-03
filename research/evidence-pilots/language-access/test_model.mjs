import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {bounds,difference,marginReadout,summarize} from "./model.mjs";
import {validate,replay,fixture} from "./pathway.mjs";
import {base,validateContext,simulate,report,grid,compare,summary} from "./capacity.mjs";
const data=JSON.parse(readFileSync(new URL("./extraction.json",import.meta.url),"utf8"));
const committed=JSON.parse(readFileSync(new URL("./derived.json",import.meta.url),"utf8"));
const saved=readFileSync(new URL("./contexts.jsonl",import.meta.url),"utf8").trim().split("\n").map(x=>JSON.parse(x));
const near=(a,b)=>assert.ok(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-10);
const ev=summarize(data);
near(ev.historical.rows[0].sentenceErrorFraction,53/647);
near(ev.historical.rows[1].potentialHarmPerSentence,50/647);
near(ev.historical.rows[0].potentialHarmPerError,15/53);
assert.equal(ev.comparison.rows[4].setErrorMinusSentenceErrorPP,45);
assert.equal(ev.professional.rows[2].domains[2].state,"displayed-boundary");
assert.equal(ev.professional.rows[2].domains[3].state,"displayed-upper-below-margin");
assert.equal(ev.professional.rows[0].domains[1].state,"displayed-lower-above-margin");
assert.equal(ev.later.numericIntervals,null);
assert.equal(ev.interpretation.arms[0].allAssignedDiagnosis.unknown,20);
assert.equal(ev.interpretation.arms[1].allAssignedDiagnosis.unknown,28);
near(ev.interpretation.observedVideoMinusTelephone,85/114-52/87);
near(ev.interpretation.conditionalAllAssignedDifference[0],85/142-72/107);
near(ev.interpretation.conditionalAllAssignedDifference[1],113/142-52/107);
assert.equal(ev.errors.patientIncidence,null);
assert.equal(ev.actualPatientHarm,null);
assert.equal(ev.pooledEffect,null);
assert.throws(()=>marginReadout([1,2,3],.2));
assert.throws(()=>bounds(3,2,2));
assert.throws(()=>difference(bounds(0,0,0),bounds(1,1,0)));
assert.equal(marginReadout([0,-1,1],.2).state,"crosses-margin");
let boundCases=0;
for(let n=0;n<=20;n++)for(let p=0;p<=n;p++)for(let q=0;q<=n-p;q++){
 const x=bounds(n,p,q);
 assert.equal(x.unknown,n-p-q);
 if(n===0)assert.equal(x.range,null);
 else{
  near(x.range[0],p/n);near(x.range[1],(n-q)/n);
  for(let u=0;u<=x.unknown;u++)assert.ok((p+u)/n>=x.range[0]-1e-12&&(p+u)/n<=x.range[1]+1e-12);
 }
 boundCases++;
}
const f=fixture(),snap=t=>replay(f.plan,f.events,t),item=(s,id)=>s.rows.find(x=>x.id===id);
assert.equal(item(snap(2),"a").received,true);
assert.equal(item(snap(2),"a").understood,"unknown");
assert.equal(item(snap(4),"a").understood,"unknown");
assert.equal(item(snap(5),"a").understood,"yes");
assert.equal(item(snap(8),"b").received,true);
assert.equal(item(snap(8),"b").understood,"unknown");
assert.equal(item(snap(9),"a").received,false);
assert.equal(item(snap(9),"a").outstanding,1);
assert.equal(item(snap(11),"a").outstanding,1);
assert.equal(item(snap(12),"a").outstanding,0);
assert.equal(item(snap(12),"a").understood,"yes");
assert.equal(item(snap(15),"b").understood,"unknown");
assert.equal(snap(15).decisions.filter(x=>!x.accepted).length,5);
for(const reason of ["adequate-review-required","method-out-of-scope","access-mismatch","stale-source","correction-evidence-missing"])assert.ok(snap(15).decisions.some(x=>x.reason===reason));
assert.throws(()=>validate({...f.plan,synthetic:false},f.events));
assert.throws(()=>validate({...f.plan,reviewers:f.plan.producers},f.events));
assert.throws(()=>validate(f.plan,[...f.events,f.events[0]]));
assert.throws(()=>validate(f.plan,[{...f.events[0],recorded:-1}]));
const late=f.events.map(e=>e.type==="correct"&&e.at===12?{...e,at:13,recorded:13}:e);
assert.equal(item(replay(f.plan,late,15),"a").lateCorrection,true);
assert.equal(item(replay(f.plan,late,15),"a").understood,"unknown");
let cutoffs=0;
for(let t=0;t<=18;t++){
 const z=snap(t);
 assert.deepEqual(z,replay(f.plan,f.events.filter(x=>x.recorded<=t),t));
 assert.equal(z.actualHarm,null);
 assert.equal(z.clinicalAuthorization,false);
 for(const g of z.groups){
  assert.ok(g.received<=g.mature);
  assert.equal(g.mature,g.comprehension.positive+g.comprehension.negative+g.comprehension.unknown);
 }
 cutoffs++;
}
const b=base(),policies=["ordinary","draft-support","qualified-capacity","combined"];
assert.throws(()=>validateContext({...b,synthetic:false}));
assert.throws(()=>validateContext({...b,preferenceA:99}));
assert.throws(()=>simulate(b,"invalid"));
let runs=0,periods=0,readouts=0;
for(const c of grid())for(const policy of policies){
 const run=simulate(c,policy);
 assert.equal(run.items.length,(c.arrivalsA+c.arrivalsB)*c.periods);
 assert.equal(new Set(run.items.map(x=>x.id)).size,run.items.length);
 for(const p of run.periods){
  assert.equal(p.eligible,(p.period+1)*(c.arrivalsA+c.arrivalsB));
  assert.equal(Object.values(p.byGroup).flatMap(x=>Object.values(x)).reduce((a,b)=>a+b,0),p.eligible);
  for(const g of ["A","B"]){
   const z=p.resources[g];
   assert.ok(z.usedDraft<=z.draft);
   if(g==="B")assert.equal(z.usedDraft,0);
   for(const k of Object.keys(z.cap)){
    assert.equal(z.cap[k],z.reserved[k]+z.used[k]+z.idle[k]);
    assert.equal(z.reserved[k]+z.unmet[k],c.ordinary);
    assert.ok(z.idle[k]>=0);
   }
  }
  periods++;
 }
 for(const x of run.items){
  const work=x.history.filter(e=>e.event!=="revision");
  assert.ok(work.every((e,i)=>i===0||e.period>work[i-1].period));
  assert.ok(work.every(e=>e.period>=x.opened));
  assert.ok(work.every(e=>e.method!=="draft-slot"||x.group==="A"&&x.acceptDraft&&e.event==="producer"));
  for(const e of work.filter(z=>z.event==="delivery"))assert.ok(work.some(z=>z.version===e.version&&z.event==="reviewer"&&z.period<e.period));
  if(x.done!==null)assert.equal(x.recorded,x.done+c.recordLag);
 }
 for(let t=0;t<c.periods;t++){
  const z=report(run,t);
  assert.equal(z.eligible,(t+1)*(c.arrivalsA+c.arrivalsB));
  assert.equal(z.mature,Math.max(0,t-5+1)*(c.arrivalsA+c.arrivalsB));
  assert.ok(z.recordedTimely<=z.modeledTimely&&z.modeledTimely<=z.mature);
  assert.equal(z.modeledTimely,z.strata.reduce((n,x)=>n+x.modeledTimely,0));
  assert.equal(z.actualComprehension,null);
  assert.equal(z.actualPatientOutcome,null);
  assert.equal(z.clinicalAuthorization,false);
  if(t===3||t===8)assert.deepEqual(z,report(simulate({...c,periods:t+1},policy),t));
  readouts++;
 }
 runs++;
}
const rows=compare();
assert.equal(rows.length,256);
assert.equal(runs,1024);assert.equal(periods,14336);assert.equal(readouts,14336);
assert.deepEqual(rows,saved);
assert.deepEqual({evidence:ev,pathway:[2,5,8,9,11,12,15].map(snap),capacity:summary(rows)},committed);
console.log(JSON.stringify({boundCases,cutoffs,runs,periods,readouts}));
