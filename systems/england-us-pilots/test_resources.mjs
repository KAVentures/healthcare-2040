import assert from "node:assert/strict";
import {roles,arms,validate,run,summary,contrast,resourceGrid} from "./resources.mjs";
const g=resourceGrid();
assert.equal(g.length,1024);
for(const x of g){
 for(const p of Object.values(x.reports)){
  assert.equal(p.mature+p.pending,p.eligible);
  assert.equal(p.complete+p.negative+p.unknown,p.mature);
  assert.ok(p.complete<=p.service&&p.service<=p.action&&p.action<=p.decision&&p.decision<=p.received);
  assert.equal(p.joint,Object.values(p.cash).reduce((a,b)=>a+b,0));
  assert.equal(Object.values(p.transfer).reduce((a,b)=>a+b,0),0);
  assert.ok(p.late<=p.unknown);
  assert.ok(p.logicalRange===null||p.logicalRange[0]<=p.logicalRange[1]);
 }
 for(const p of Object.values(x.contrasts)){
  assert.equal(p.jointDifference,Object.values(p.cashDifference).reduce((a,b)=>a+b,0));
 }
}
const base={synthetic:true,country:"england",arm:"ordinary",periods:18,arrivals:1,capacity:{origin:9,review:4,receiver:5,service:5,adjudication:4},ordinary:{origin:1,review:1,receiver:1,service:1,adjudication:1},unitCost:{origin:2,review:3,receiver:4,service:6,adjudication:3},missingEvery:0,negativeEvery:0,appealEvery:2,declineEvery:0,outageEvery:0,recordLag:3,fixedCost:0,transferPerService:0,originWork:3};
const full=run(base);
for(const row of full.periods){
 for(const k of roles)assert.equal(row.used[k]+row.remaining[k]+row.ordinary[k],base.capacity[k]);
}
for(let t=0;t<base.periods;t++){
 assert.deepEqual(summary(full,t,8),summary(run({...base,periods:t+1}),t,8));
}
const first=full.cases[0];
assert.equal(first.receipt,2);
assert.equal(first.decision,3);
assert.equal(first.action,4);
assert.equal(first.service,5);
assert.equal(first.adjudication,6);
assert.equal(first.recorded,9);
assert.equal(summary(full,8,8).complete,0);
assert.equal(summary(full,8,8).late,1);
assert.equal(summary(full,9,8).complete,1);
const a=summary(full,17,10);
const b=summary(run({...base,transferPerService:4}),17,10);
assert.equal(a.joint,b.joint);
assert.ok(b.cash.origin>a.cash.origin);
assert.ok(b.cash.receiver<a.cash.receiver);
const blocked=summary(run({...base,capacity:{...base.capacity,service:0}}),17,10);
assert.equal(blocked.complete,0);
assert.equal(blocked.service,0);
assert.ok(blocked.uncoveredOrdinary.service>0);
const zero=summary(run({...base,arrivals:0}),17,10);
assert.equal(zero.eligible,0);
assert.equal(zero.recordedFraction,null);
const negative=summary(run({...base,negativeEvery:1}),17,10);
assert.equal(negative.service,0);
assert.ok(negative.negative>0);
const appeal=summary(run({...base,country:"us",negativeEvery:1,appealEvery:1}),17,10);
assert.ok(appeal.service>0);
assert.throws(()=>validate({...base,synthetic:false}));
assert.throws(()=>validate({...base,originWork:0}));
assert.throws(()=>validate({...base,capacity:{...base.capacity,service:-1}}));
assert.throws(()=>summary(full,18,8));
assert.throws(()=>contrast(a,appeal));
console.log("Comparative resource checks passed.");
