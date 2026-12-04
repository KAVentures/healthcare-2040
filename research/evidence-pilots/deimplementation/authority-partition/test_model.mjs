import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PROFILES,timeline,allowed,exposure,exposureByClock,evaluate,audit,experiment} from './model.mjs';
const p={profile:PROFILES[0],correction:4,request:1,readDelay:1,replyDelay:1,useDelay:3,invalidateDelay:5,repairDelay:5,ttl:10};
test('successful remote check can become obsolete before use',()=>{
 const t=timeline(p);
 assert.equal(t.remote,'fresh');assert.equal(t.fresh,false);
 assert.equal(allowed(t,'remote'),true);assert.equal(allowed(t,'atomic-reference'),false);
 assert.equal(exposure(t,true).duration,3);
});
test('fresh at use does not mean always fresh afterwards',()=>{
 const x=evaluate({...p,correction:8},'atomic-reference');
 assert.equal(x.accept,true);assert.equal(x.fresh,true);assert.equal(x.duration,5);
});
test('prior repair cannot retroactively clear blind overwrite',()=>{
 const t=timeline({...p,invalidateDelay:1,repairDelay:1});
 assert.equal(t.knowledge,true);assert.equal(allowed(t,'local'),false);
 assert.deepEqual(exposure(t,true),exposureByClock(t,true));
 assert.equal(exposure(t,true).residual,true);
});
test('asymmetric check failure is unavailable',()=>{
 const x=evaluate({...p,profile:PROFILES.find(x=>x.id==='reply-only')},'remote');
 assert.equal(x.remote,'unavailable');assert.equal(x.accept,false);
});
test('TTL rejects at equality',()=>{
 const t=timeline({...p,ttl:6});
 assert.equal(t.ageOK,false);assert.equal(allowed(t,'remote-ttl'),false);
});
test('no correction has no stale exposure',()=>{
 assert.equal(evaluate({...p,correction:-1},'blind').duration,0);
});
test('saved experiment and focused audit reproduce',()=>{
 const s=JSON.parse(fs.readFileSync(new URL('./summary.json',import.meta.url),'utf8'));
 assert.deepEqual(audit(),s.audit);assert.deepEqual(experiment(),s.experiment);
});
