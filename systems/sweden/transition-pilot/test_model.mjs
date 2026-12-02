import assert from "node:assert/strict";
import {resources,actors,config,simulate,report,compare,grid} from "./model.mjs";

const g=grid();
assert.equal(g.length,864);
for(const x of g){
 for(const p of Object.values(x.reports)){
  assert.equal(p.mature+p.pending,p.eligible);
  assert.ok(p.recorded<=p.served&&p.served<=p.departed);
  assert.equal(p.recorded+p.declined+p.unknown,p.mature);
  assert.equal(p.joint,Object.values(p.netCash).reduce((a,b)=>a+b,0));
  assert.equal(Object.values(p.transfers).reduce((a,b)=>a+b,0),0);
  assert.ok(p.lateRecorded<=p.unknown);
  assert.ok(p.conditionalCompletionBounds===null||p.conditionalCompletionBounds[0]<=p.conditionalCompletionBounds[1]);
 }
 for(const k of ["strengthened","candidate","combined"]){
  const p=x.comparisons[k];
  assert.equal(Object.values(p.netCashDifference).reduce((a,b)=>a+b,0),p.jointDifference);
 }
}
const c={synthetic:true,periods:20,arrivals:1,capacity:{ward:12,outpatient:8,municipal:8,review:8,transport:4},ordinary:{ward:2,outpatient:2,municipal:1,review:1,transport:1},missingEvery:0,correctionEvery:0,declineEvery:0,outageEvery:0,recordDelay:3,caseMixOffset:0,draftCost:2,reviewCost:3,receivingCost:4,wardCost:5,transportCost:2,patientCost:1,fixedCost:0,transferPerServed:6,arm:"ordinary"};
const full=simulate(c);
for(const p of full.periods){
 for(const k of resources)assert.equal(p.used[k]+p.ordinary[k]+p.remaining[k],c.capacity[k]);
 assert.equal(Object.values(p.transfers).reduce((a,b)=>a+b,0),0);
 assert.ok(p.recorded<=p.served&&p.served<=p.departed&&p.departed<=p.cohort);
}
for(let t=0;t<c.periods;t++){
 const prefix=simulate({...c,periods:t+1});
 assert.deepEqual(report(full,t,8),report(prefix,t,8));
}
const first=full.cases[0];
assert.equal(first.departure,5);
assert.equal(first.service,6);
assert.equal(first.verified,7);
assert.equal(first.recorded,10);
assert.ok(report(full,8,8).lateRecorded>0);
assert.equal(report(full,10,8).recorded,1);
const noTransfer=report(simulate({...c,transferPerServed:0}),19,8);
const transferred=report(full,19,8);
assert.equal(noTransfer.joint,transferred.joint);
assert.ok(transferred.netCash.region>noTransfer.netCash.region);
assert.ok(transferred.netCash.municipality<noTransfer.netCash.municipality);
const blocked=report(simulate({...c,capacity:{...c.capacity,municipal:0}}),19,8);
assert.equal(blocked.served,0);
assert.equal(blocked.recorded,0);
assert.ok(blocked.uncoveredOrdinary.municipal>0);
const none=report(simulate({...c,arrivals:0}),19,8);
assert.equal(none.eligible,0);
assert.equal(none.recordedFraction,null);
assert.throws(()=>config({...c,synthetic:false}));
assert.throws(()=>config({...c,periods:0}));
assert.throws(()=>config({...c,capacity:{...c.capacity,review:-1}}));
assert.throws(()=>report(full,20,8));
assert.throws(()=>compare(report(full,19,8),report(full,19,9)));
console.log("Synthetic transition regression checks passed.");
