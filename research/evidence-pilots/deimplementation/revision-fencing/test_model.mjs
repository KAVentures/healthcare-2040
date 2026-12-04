import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {state,claim,correction,send,simulate,experiment,focused} from './model.mjs';
test('unseen correction can defeat receiver-only monotonicity',()=>{
 const s=state();correction(s);const m=claim(s,0,0,3);correction(s);
 send(s,m,1,'monotone',false);assert.equal(s.staleAtEffect,1);
 const t=state();correction(t);const n=claim(t,0,0,3);correction(t);
 send(t,n,1,'authoritative',false);assert.equal(t.effects,0);assert.equal(t.blocked,1);
});
test('expired worker cannot apply under authoritative policy',()=>{
 const s=state();correction(s);const m=claim(s,0,0,1);
 send(s,m,1,'authoritative',false);assert.equal(s.effects,0);
});
test('unknown acknowledgement is deduplicated',()=>{
 const s=state();correction(s);const m=claim(s,0,0,3);
 send(s,m,0,'authoritative',true);send(s,m,1,'authoritative',false);
 assert.equal(s.effects,1);assert.equal(s.duplicates,1);assert.equal(s.unknown,1);
});
test('conflict prevents new effect',()=>{
 const s=state();correction(s);const m=claim(s,0,0,3);s.conflict=true;
 send(s,m,0,'authoritative',false);assert.equal(s.effects,0);
});
test('saved experiment and focused assertions reproduce',()=>{
 const s=JSON.parse(fs.readFileSync(new URL('./summary.json',import.meta.url),'utf8'));
 assert.equal(focused(),s.focused);assert.deepEqual(experiment(),s.experiment);
});
