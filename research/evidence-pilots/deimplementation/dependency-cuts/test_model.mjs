import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {paths,cuts,compile,risk,plans,greedy,fixture,audit,experiment} from './model.mjs';
test('common root defeats three copies',()=>{const p=paths(fixture(3,0));assert.deepEqual(p[0],[1]);assert.deepEqual(cuts(p[0],6),[1]);});
test('unknown is unresolved even after checking all roots',()=>{const g={roots:1,nodes:[{kind:'unknown'}],targets:[0]};assert.deepEqual(cuts(paths(g)[0],1),[0]);assert.equal(risk(compile([g],[1]),1,0,[1]).worst,1);});
test('complementary checks defeat greedy early stop',()=>{const g={roots:2,nodes:[{kind:'root',root:0},{kind:'root',root:1},{kind:'and',inputs:[0,1]}],targets:[2]};const c=compile([g],[1,1]);assert.equal(greedy(c,1,[1],[1,1],2).worst,1);assert.equal(plans(c,1,[1],[1,1],2).best.worst,0);});
test('cyclic graph rejected',()=>assert.throws(()=>paths({roots:1,nodes:[{kind:'or',inputs:[0]}],targets:[0]})));
test('saved experiments reproduce',()=>{const s=JSON.parse(fs.readFileSync(new URL('./summary.json',import.meta.url),'utf8'));assert.deepEqual(audit(),s.audit);assert.deepEqual(experiment(),s.experiment);});
