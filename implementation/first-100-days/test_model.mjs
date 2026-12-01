import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {validateCatalogue,validateContext,plan,compare} from "./model.mjs";
const catalogue=JSON.parse(readFileSync(new URL("./catalogue.json",import.meta.url),"utf8"));
const contexts=JSON.parse(readFileSync(new URL("./contexts.json",import.meta.url),"utf8")).contexts;
const expected=JSON.parse(readFileSync(new URL("./example-summary.json",import.meta.url),"utf8"));
const copy=x=>JSON.parse(JSON.stringify(x));
assert.equal(validateCatalogue(catalogue).order.length,18);
assert.deepEqual(compare(catalogue,contexts),expected);
for(const x of contexts){
 const before=JSON.stringify(x),cBefore=JSON.stringify(catalogue),p=plan(catalogue,x);
 assert.equal(JSON.stringify(x),before);
 assert.equal(JSON.stringify(catalogue),cBefore);
 assert.equal(p.completed+p.partial+p.notStarted,18);
 assert.equal(p.totalCost.total,p.periods.reduce((n,t)=>n+t.startup+t.recurring,0));
 for(const t of p.periods){
  assert.equal(t.startup+t.recurring+t.unusedBudget,x.budget[t.period-1]);
  assert(t.unusedBudget>=0);
  for(const role of catalogue.roles)assert(t.usage[role]<=x.roles[role][t.period-1]);
 }
 const state=new Map(p.packages.map(s=>[s.id,s]));
 for(const task of catalogue.packages){
  const s=state.get(task.id);
  if(s.start!==null)for(const d of task.depends)assert(state.get(d).finish<=s.start);
  assert.equal(s.remainingPeriods===0,s.finish!==null);
  if(s.finish!==null)assert(s.finish<=x.horizon);
 }
 assert.equal(p.status,"planning-only; no actual completion, approval, deployment, or clinical exposure");
}
assert.equal(expected[0].finalDecisionDay,100);
assert(expected.slice(1).every(x=>x.finalDecisionDay===null));
assert.equal(expected[4].completed,4);
const rejectC=f=>{const x=copy(catalogue);f(x);assert.throws(()=>validateCatalogue(x))};
const rejectX=f=>{const x=copy(contexts[0]);f(x);assert.throws(()=>validateContext(catalogue,x))};
rejectC(x=>x.packages[0].depends=["P18"]);
rejectC(x=>x.packages[0].depends=["P99"]);
rejectC(x=>x.packages[0].duration=3);
rejectC(x=>x.packages[0].roles=["unknown"]);
rejectC(x=>x.packages[1].deliverables=x.packages[0].deliverables);
rejectC(x=>x.packages.push(x.packages[0]));
rejectX(x=>x.horizon=101);
rejectX(x=>x.budget.pop());
rejectX(x=>x.budget[0]=-1);
rejectX(x=>x.roles.clinical.pop());
rejectX(x=>x.roles.technical[0]=-1);
rejectX(x=>x.priority=["P99"]);
rejectX(x=>x.blocks=[{package:"P01",until:3,reason:"test"}]);
rejectX(x=>x.delays=[{package:"P99",extra:5}]);
const zero=copy(contexts[0]);zero.budget.fill(0);assert.equal(plan(catalogue,zero).completed,0);
const blocked=copy(contexts[0]);blocked.blocks=[{package:"P01",until:105,reason:"test"}];assert.equal(plan(catalogue,blocked).completed,0);
assert.throws(()=>compare(catalogue,[contexts[0],contexts[0]]));
console.log("First-100-days planning fixtures passed.");
