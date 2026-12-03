import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {cdf,upper,lower,arm,compare,clusterLogZero,clusterUpper,lookPlan,summarize,audit} from './model.mjs';

test('closed-form zero and all-event endpoints',()=>{
  assert.ok(Math.abs(upper(100,0,.05)-(1-Math.pow(.05,.01)))<1e-12);
  assert.equal(upper(100,100),1);
  assert.equal(lower(100,0),0);
  assert.ok(Math.abs(lower(100,100)-Math.pow(.025,.01))<1e-12);
});

test('nonzero tail inversions',()=>{
  for(const n of [10,100,1000]){
    for(const k of [1,2,3,5]){
      assert.ok(Math.abs(cdf(k,n,upper(n,k))-.025)<1e-8);
      assert.ok(Math.abs(cdf(k-1,n,lower(n,k))-.975)<1e-8);
    }
  }
});

test('missing outcomes and independent confidence envelope',()=>{
  const a={n:100,o:90,k:0};
  const b={n:100,o:100,k:0};
  const d=compare(a,b);
  assert.equal(d.logicalUpper,.1);
  assert.ok(d.upper>.1);
  assert.equal(arm(100,0,0).completeCaseUpper,null);
  assert.equal(arm(100,0,0).upper,1);
});

test('malformed counts or probabilities rejected',()=>{
  for(const f of [
    ()=>arm(10,11,0),()=>arm(10,3,4),()=>upper(0,0),
    ()=>lower(10,11),()=>upper(10,2,0),()=>cdf(2,10,2),
    ()=>clusterUpper(0,20,.5),()=>clusterUpper(3,20,2),
    ()=>lookPlan(.05,0,1,1)
  ])assert.throws(f);
});

test('common shock endpoints and ordering',()=>{
  assert.equal(clusterLogZero(20,100,0,.5),0);
  assert.equal(clusterLogZero(20,100,1,.5),-Infinity);
  assert.ok(Math.abs(clusterUpper(20,100,0)-upper(2000,0,.05))<1e-10);
  assert.ok(Math.abs(clusterUpper(20,100,1)-upper(20,0,.05))<1e-10);
  assert.ok(clusterUpper(20,100,.5)>clusterUpper(20,100,.1));
});

test('planned-look allocation is explicit',()=>{
  const p=lookPlan(.05,4,2,3);
  assert.equal(p.claims,24);
  assert.equal(p.comparisonAlpha,.05/24);
  assert.equal(p.armAlpha,.05/48);
});

test('finite numerical audit',()=>{
  assert.equal(audit(),279);
});

test('reproducible saved summary',()=>{
  const expected=JSON.parse(fs.readFileSync(new URL('./summary.json',import.meta.url),'utf8'));
  assert.deepEqual(summarize(),expected);
});
