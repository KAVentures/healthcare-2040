import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {simulate,grid,audit} from './model.mjs';
const p={days:3,tail:2,capacity:[[0,0,0],[8,8,8]],ordinary:1,recovery:1,audit:0,burst:0,outage:0,loss:0,transport:2,travel:1,access:0,reserve:1,shock:0,phase:0,window:3};
test('transfer does not close an obligation by itself',()=>{
  const x=simulate({...p,capacity:[[0,0,0],[0,0,0]]},'accept-first');
  assert.ok(x.accepted>0);
  assert.equal(x.done,0);
  assert.equal(x.created,x.open);
});
test('local policies never transfer',()=>{
  for(const m of ['local','protected-local'])assert.equal(simulate(p,m).accepted,0);
});
test('all origin and class obligations conserved',()=>{
  for(const m of ['local','accept-first','reserved','deadline-reserved','protected-local']){
    const x=simulate(p,m,true);
    for(const a of x.counts)for(const b of a)assert.equal(b.created,b.done+b.open);
    assert.ok(x.daily.every(d=>d.remaining.flat().every(v=>v>=0)));
    assert.equal(x.accepted,x.arrived+x.inTransit);
  }
});
test('no transport means no accepted transfers',()=>{
  assert.equal(simulate({...p,transport:0},'reserved').accepted,0);
});
test('adequate capacity clears both gates',()=>{
  const x=simulate({...p,capacity:[[100,100,100],[100,100,100]]},'protected-local');
  assert.ok(x.clinicalClear&&x.auditClear);
});
test('invalid inputs',()=>{
  assert.throws(()=>simulate({...p,travel:0},'reserved'));
  assert.throws(()=>simulate(p,'unknown'));
});
test('saved grid and finite audit reproducible',()=>{
  const s=JSON.parse(fs.readFileSync(new URL('./summary.json',import.meta.url),'utf8'));
  assert.equal(audit(),s.checks);
  assert.deepEqual(grid().stats,s.stats);
});
