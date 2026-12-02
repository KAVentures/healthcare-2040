import assert from "node:assert/strict";
import {ascertain,pairDifference,enumerateTiny,syntheticGrid} from "./ascertainment.mjs";

const near=(x,y)=>Math.abs(x-y)<1e-12;
const rows=(flag)=>[
 {id:flag,flag,population:0,reviewed:0,eligible:0,ineligible:0,completed:0,notCompleted:0,outcomeUnknown:0},
 {id:flag,flag,population:1,reviewed:0,eligible:0,ineligible:0,completed:0,notCompleted:0,outcomeUnknown:0},
 {id:flag,flag,population:1,reviewed:1,eligible:0,ineligible:0,completed:0,notCompleted:0,outcomeUnknown:0},
 {id:flag,flag,population:1,reviewed:1,eligible:0,ineligible:1,completed:0,notCompleted:0,outcomeUnknown:0},
 {id:flag,flag,population:1,reviewed:1,eligible:1,ineligible:0,completed:1,notCompleted:0,outcomeUnknown:0},
 {id:flag,flag,population:1,reviewed:1,eligible:1,ineligible:0,completed:0,notCompleted:1,outcomeUnknown:0},
 {id:flag,flag,population:1,reviewed:1,eligible:1,ineligible:0,completed:0,notCompleted:0,outcomeUnknown:1},
 {id:flag,flag,population:2,reviewed:1,eligible:1,ineligible:0,completed:1,notCompleted:0,outcomeUnknown:0},
 {id:flag,flag,population:2,reviewed:2,eligible:1,ineligible:0,completed:0,notCompleted:1,outcomeUnknown:0},
 {id:flag,flag,population:2,reviewed:2,eligible:2,ineligible:0,completed:0,notCompleted:1,outcomeUnknown:1}
];
let enumerated=0;
for(const f of rows("flagged"))for(const n of rows("unflagged"))for(const u of rows("flag-unknown")){
 const strata=[f,n,u],a=ascertain(strata),e=enumerateTiny(strata);
 assert.equal(a.totals.population,a.totals.knownEligible+a.totals.knownIneligible+a.totals.unknownEligibility);
 assert.equal(a.totals.knownEligible,a.totals.knownCompleted+a.totals.knownNotCompleted+a.totals.unknownOutcomeEligible);
 assert.equal(a.denominatorMayBeEmpty,a.eligibleRange[0]===0);
 if(!e.count){
  assert.equal(a.completionRange,null);
  assert.equal(a.documentedDetectionRange,null);
 }else{
  assert.ok(near(a.completionRange[0],e.completion[0]));
  assert.ok(near(a.completionRange[1],e.completion[1]));
  assert.ok(near(a.documentedDetectionRange[0],e.detection[0]));
  assert.ok(near(a.documentedDetectionRange[1],e.detection[1]));
 }
 enumerated++;
}
assert.equal(enumerated,1000);
const grid=syntheticGrid();
assert.equal(grid.length,1215);
for(const g of grid){
 const p=g.report,t=g.truth;
 assert.ok(p.eligibleRange[0]<=t.eligible&&p.eligibleRange[1]>=t.eligible);
 assert.ok(p.completionRange[0]<=t.completion+1e-12&&p.completionRange[1]>=t.completion-1e-12);
 assert.ok(p.documentedDetectionRange[0]<=t.detection+1e-12&&p.documentedDetectionRange[1]>=t.detection-1e-12);
 if(g.coverage===100){
  assert.equal(p.eligibleRange[0],p.eligibleRange[1]);
  assert.ok(near(p.documentedDetectionRange[0],p.documentedDetectionRange[1]));
  if(g.outcomeCoverage===100)assert.ok(near(p.completionRange[0],p.completionRange[1]));
 }
 if(g.coverage===0){
  assert.deepEqual(p.completionRange,[0,1]);
  assert.deepEqual(p.documentedDetectionRange,[0,1]);
 }
}
const a=ascertain([rows("flagged")[4],rows("unflagged")[5]]);
assert.deepEqual(a.completionRange,[0.5,0.5]);
assert.deepEqual(a.documentedDetectionRange,[0.5,0.5]);
assert.deepEqual(pairDifference(a,a).completionDifference,[0,0]);
const unknown=ascertain([rows("flagged")[0]]);
assert.equal(pairDifference(a,unknown).completionDifference,null);
assert.throws(()=>ascertain([]));
assert.throws(()=>ascertain([rows("flagged")[4],rows("flagged")[4]]));
assert.throws(()=>ascertain([{...rows("flagged")[4],completed:2}]));
assert.throws(()=>ascertain([{...rows("flagged")[4],reviewed:0}]));
assert.throws(()=>ascertain([{...rows("flagged")[4],population:-1}]));
assert.throws(()=>ascertain([{...rows("flagged")[4],flag:"bogus"}]));
assert.throws(()=>ascertain([{...rows("flagged")[4],eligible:1.5}]));
assert.throws(()=>enumerateTiny([{...rows("flagged")[1],population:13}]));
console.log("Ascertainment bounds and exhaustive tiny verifier passed.");
