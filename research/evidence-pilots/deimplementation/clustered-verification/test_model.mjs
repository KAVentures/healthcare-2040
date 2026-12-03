import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {arm,compare,pairedArm,zeroAuditUpper,auditBudget,coverageAudit,settingsGrid,auditGrid,summarize} from './model.mjs';

const c=(id,n,o,h,fp=0,fn=0)=>({id,n,o,h,fp,fn});
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-10);
test('logical bounds with unknown and label errors',()=>{
  const a=arm([c('a',100,90,5,1,3)],'cluster');
  close(a.logicalLower,.04);
  close(a.logicalUpper,.18);
});
test('participant and cluster targets diverge',()=>{
  const a=[c('a',100,100,2),c('b',10,10,2)];
  close(arm(a,'participant').logicalLower,4/110);
  close(arm(a,'cluster').logicalLower,.11);
  assert.ok(arm(a,'participant').radius>arm(a,'cluster').radius);
});
test('reject invalid and repeated cluster inputs',()=>{
  for(const f of [
    ()=>arm([],'cluster'),()=>arm([c('a',10,11,0)],'cluster'),
    ()=>arm([c('a',10,10,3,4)],'cluster'),
    ()=>arm([c('a',10,10,3,0,8)],'cluster'),
    ()=>arm([c('a',1,1,0),c('a',1,1,0)],'cluster'),
    ()=>compare([c('a',1,1,0)],[c('a',1,1,0)],'cluster'),
    ()=>arm([c('a',1,1,0)],'bad'),()=>zeroAuditUpper(5,6)
  ])assert.throws(f);
});
test('all missing is not no harm',()=>{
  const a=arm([c('a',100,0,0)],'cluster');
  assert.equal(a.logicalUpper,1);
  assert.equal(a.logicalLower,0);
});
test('paired envelope preserves logical difference',()=>{
  const a=c('a',10,8,2,1,2),b=c('b',20,20,1);
  const x=pairedArm([{a,b}],'pair');
  close(x.logicalUpper,.55);close(x.logicalLower,.05);
});
test('finite audit endpoints and monotonic sample effort',()=>{
  assert.equal(zeroAuditUpper(100,0),100);
  assert.equal(zeroAuditUpper(100,100),0);
  assert.ok(zeroAuditUpper(100,50)<=zeroAuditUpper(100,20));
  const x=auditBudget(c('x',100,100,10),10,90,.01);
  assert.equal(x.fp,0);assert.equal(x.fn,0);
});
test('coverage and saved reproducibility',()=>{
  const s=JSON.parse(fs.readFileSync(new URL('./summary.json',import.meta.url),'utf8'));
  assert.deepEqual(coverageAudit(),s.audit);
  assert.deepEqual(summarize(settingsGrid(),auditGrid()),s.summary);
});
