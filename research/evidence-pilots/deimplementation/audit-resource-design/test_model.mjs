import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {validate,totalCost,factor,designVariance,realizedCoefficients,verifyPlan,optimize,heuristic,plans,exhaustive,conditionalUnresolved,roster,audit,run} from './model.mjs';
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-12);
const sample=[
{id:'positive',group:'positive',N:5,cost:2,min:1,max:5,p:.8,lo:.4,hi:.95},
{id:'negative',group:'negative',N:10,cost:1,min:2,max:10,p:.1,lo:.01,hi:.4},
{id:'unknown',group:'unknown',N:4,cost:3,min:1,max:4,p:.2,lo:0,hi:.8}
];
test('infeasible budget never relaxes minima',()=>{
  assert.equal(optimize(sample,6,'prior').status,'infeasible');
  assert.equal(heuristic(sample,6,'equal').status,'infeasible');
  assert.deepEqual(optimize(sample,7,'prior').counts,[1,2,1]);
});
test('integer solver matches exact enumeration',()=>{
  for(const mode of ['prior','robust'])for(let b=7;b<=32;b++){
    const p=optimize(sample,b,mode),q=exhaustive(sample,b,mode);
    close(p.objective,q.best);
    verifyPlan(sample,b,p.counts);
  }
});
test('full permitted census and singleton variance',()=>{
  const counts=sample.map(s=>s.N),co=sample.map(s=>factor(s,19,'robust'));
  close(designVariance(sample,counts,co),0);
  close(factor({N:1,p:.4,lo:0,hi:1},1,'robust'),0);
});
test('robust coefficient bounds all grid priors',()=>{
  for(const s of sample){
    const max=factor(s,19,'robust');
    for(let i=0;i<=100;i++){
      const p=s.lo+(s.hi-s.lo)*i/100;
      assert.ok(factor({...s,p},19,'prior')<=max+1e-12);
    }
  }
});
test('realized risk rounded to feasible finite count',()=>{
  const co=realizedCoefficients(sample,[.1,0,1]);
  close(co[1],0);close(co[2],0);
  assert.ok(co[0]>0);
});
test('invalid inputs',()=>{
  for(const f of [
    ()=>validate([],10),
    ()=>validate([sample[0],sample[0]],10),
    ()=>validate([{...sample[0],min:6}],10),
    ()=>validate([{...sample[0],p:0}],10),
    ()=>validate([{...sample[0],cost:0}],10),
    ()=>optimize(sample,-1,'prior'),
    ()=>verifyPlan(sample,10,[1,2,5]),
    ()=>conditionalUnresolved(sample,[1,2,1],[0,2,0])
  ])assert.throws(f);
});
test('unresolved records do not become determinate',()=>{
  const q=conditionalUnresolved(sample,[2,4,2],[.5,.5,.5]);
  assert.equal(q.selected,8);assert.equal(q.unresolved,4);assert.equal(q.determinate,4);
  close(q.logicalWidth,1-4/19);
});
test('protected minimum and budget',()=>{
  const s=roster(7,2,2,1);
  const budget=totalCost(s,s.map(x=>x.min))+12;
  for(const p of plans(s,budget)){
    assert.equal(p.status,'feasible');
    assert.ok(p.counts[3]>=Math.ceil(s[3].N*.35));
    verifyPlan(s,budget,p.counts);
  }
});
test('reproducible audit and grid summary',()=>{
  const expected=JSON.parse(fs.readFileSync(new URL('./summary.json',import.meta.url),'utf8'));
  assert.deepEqual(audit(),expected.audit);
  assert.deepEqual(run().stats,expected.summary);
});
