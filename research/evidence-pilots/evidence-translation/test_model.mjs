import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {validatePlan,validateHistory,snapshot,fixture} from "./ledger.mjs";
import {baseContext,validateContext,simulate,report,contextGrid,compareGrid,gridSummary} from "./capacity.mjs";
const derived=JSON.parse(readFileSync(new URL("./derived.json",import.meta.url),"utf8"));
const saved=readFileSync(new URL("./contexts.jsonl",import.meta.url),"utf8").trim().split("\n").map(x=>JSON.parse(x));
const f=fixture(),snap=t=>snapshot(f.plan,f.events,t),item=(s,id)=>s.rows.find(x=>x.id===id);
assert.equal(snap(5).implementedSites,1);
assert.equal(snap(5).rejected,2);
assert.equal(item(snap(5),"a").currentFavorable,1);
assert.equal(snap(6).outstandingCorrections,1);
assert.equal(item(snap(6),"a").revision,"v2");
assert.equal(item(snap(6),"a").currentFavorable,0);
assert.equal(item(snap(6),"a").implementations[0].outcome.result,"favorable");
assert.equal(snap(9).implementedSites,0);
assert.equal(snap(9).rejected,4);
assert.ok(snap(9).decisions.some(x=>x.reason==="outstanding-correction"));
assert.equal(snap(11).outstandingCorrections,0);
assert.equal(snap(12).implementedSites,1);
assert.equal(item(snap(15),"a").currentOutcomes,0);
assert.equal(item(snap(16),"a").currentOutcomes,1);
assert.equal(item(snap(16),"a").currentFavorable,0);
assert.equal(item(snap(16),"b").decision.disposition,"no-change");
assert.equal(item(snap(16),"c").decision,null);
assert.equal(snap(16).actualPatientEffect,null);
assert.equal(snap(16).clinicalAuthorization,false);
assert.throws(()=>validatePlan({...f.plan,synthetic:false}));
assert.throws(()=>validatePlan({...f.plan,reviewers:[f.plan.owner]}));
assert.throws(()=>validateHistory(f.plan,[...f.events,f.events[0]]));
assert.throws(()=>validateHistory(f.plan,[{...f.events[0],recorded:-1}]));
assert.throws(()=>validateHistory(f.plan,[{...f.events[0],unexpected:true}]));
let cutoffs=0;
for(let t=0;t<=20;t++){
 const z=snap(t);
 assert.deepEqual(z,snapshot(f.plan,f.events.filter(x=>x.recorded<=t),t));
 assert.equal(z.eligible,z.rows.length);
 assert.equal(z.mature,z.rows.filter(x=>x.mature).length);
 assert.equal(z.implementedSites,z.rows.reduce((n,x)=>n+x.currentImplementations,0));
 assert.ok(z.rows.every(x=>x.clinicalAuthorization===false));
 assert.ok(z.timelyDispositions<=z.mature);
 cutoffs++;
}
const base=baseContext();
assert.throws(()=>validateContext({...base,synthetic:false}));
assert.throws(()=>validateContext({...base,adoptable:99}));
assert.throws(()=>simulate(base,"invalid"));
const plans=["ordinary","faster-surveillance","extra-review","full-pathway"];
let runs=0,periods=0,readouts=0;
for(const c of contextGrid())for(const plan of plans){
 const run=simulate(c,plan);
 assert.equal(run.items.length,c.arrivals*c.periods);
 assert.equal(new Set(run.items.map(x=>x.id)).size,run.items.length);
 for(const p of run.periods){
  assert.equal(p.eligible,(p.period+1)*c.arrivals);
  assert.equal(Object.values(p.byStage).reduce((a,b)=>a+b,0),p.eligible);
  for(const k of Object.keys(p.cap)){
   assert.equal(p.cap[k],p.reserved[k]+p.used[k]+p.idle[k]);
   assert.equal(p.reserved[k]+p.unmet[k],c.ordinary);
   assert.ok(p.idle[k]>=0);
  }
  periods++;
 }
 for(const x of run.items){
  const work=x.history.filter(e=>e.stage!=="revision");
  assert.ok(work.every((e,i)=>i===0||e.period>work[i-1].period));
  assert.ok(x.history.every(e=>e.period>=x.opened));
  assert.ok(x.history.filter(e=>e.stage==="revision").length<=1);
  if(x.corrected!==null)assert.ok(x.correctionDue!==null&&x.corrected>=x.correctionDue);
 }
 for(let t=0;t<c.periods;t++){
  const z=report(run,t);
  assert.equal(z.eligible,(t+1)*c.arrivals);
  assert.equal(z.mature,Math.max(0,t-6+1)*c.arrivals);
  assert.ok(z.recordedTimely<=z.timelyCurrentPathwayCompletion);
  assert.ok(z.timelyCurrentPathwayCompletion<=z.mature);
  assert.ok(z.timelyDispositions<=z.mature);
  assert.equal(z.actualPatientOutcome,null);
  assert.equal(z.clinicalAuthorization,false);
  // Independent shorter-horizon simulation has identical prefix when the
  // context is otherwise unchanged (minimum model horizon is two).
  if(t===3||t===8||t===12){
   const prefix=simulate({...c,periods:t+1},plan);
   assert.deepEqual(z,report(prefix,t));
  }
  readouts++;
 }
 runs++;
}
const grid=compareGrid();
assert.equal(grid.length,512);
assert.equal(runs,2048);
assert.equal(periods,32768);
assert.equal(readouts,32768);
assert.deepEqual(grid,saved);
assert.deepEqual({ledger:[5,6,9,11,12,15,16].map(snap),grid:gridSummary(grid)},derived);
console.log(JSON.stringify({cutoffs,runs,periods,readouts}));
