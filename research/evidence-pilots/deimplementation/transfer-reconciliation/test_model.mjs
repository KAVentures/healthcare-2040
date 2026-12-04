import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {eventModel,apply,checkState,permutationAudit,runCase,grid,focused} from './model.mjs';
test('accepted is not completed and stale events fail closed',()=>{
 const s=eventModel();
 assert.equal(apply(s,{id:'a',type:'accept',attempt:1,destination:'A'}),'applied');
 assert.equal(s.completed,false);
 assert.equal(apply(s,{id:'b',type:'cancel',attempt:1}),'applied');
 assert.equal(apply(s,{id:'c',type:'accept',attempt:2,destination:'B'}),'applied');
 assert.equal(apply(s,{id:'d',type:'arrive',attempt:1,destination:'A'}),'rejected');
 checkState(s);
 assert.equal(s.owner,'origin');
});
test('interruption requires verified reconciliation',()=>{
 const s=eventModel();
 for(const e of [{id:'a',type:'accept',attempt:1,destination:'A'},{id:'b',type:'depart',attempt:1},{id:'c',type:'interrupt',attempt:1}])assert.equal(apply(s,e),'applied');
 assert.equal(apply(s,{id:'d',type:'reconcile',attempt:1,evidence:false}),'rejected');
 assert.equal(s.owner,'transport');
 assert.equal(apply(s,{id:'e',type:'reconcile',attempt:1,evidence:true}),'applied');
 assert.equal(s.owner,'origin');
});
test('duplicate and conflicting identity are distinguished',()=>{
 const s=eventModel(),e={id:'a',type:'complete',attempt:0,evidence:true};
 assert.equal(apply(s,e),'applied');
 assert.equal(apply(s,e),'duplicate');
 assert.equal(apply(s,{...e,evidence:false}),'conflict');
 assert.equal(apply(s,{...e,id:'b'}),'rejected');
 assert.equal(s.completed,true);
});
test('zero capacity never completes work',()=>{
 const p={days:2,tail:4,capacity:[0,0,0],ordinary:1,recovery:1,audit:0,surge:0,loss:0,outage:0,transport:2,travel:1,cancel:0,interrupt:0,reconcile:0,access:0,reserve:0,window:4};
 const x=runCase(p,'alternate');
 assert.equal(x.stats.completed,0);
 assert.equal(x.stats.created,x.stats.open);
});
test('reproducible focused, ledger and network summaries',()=>{
 const s=JSON.parse(fs.readFileSync(new URL('./summary.json',import.meta.url),'utf8'));
 assert.equal(focused(),s.checks);
 assert.deepEqual(permutationAudit(),s.ledger);
 const {examples,...network}=grid();
 assert.deepEqual(network,s.network);
});
