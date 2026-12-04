import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {posterior,evaluate,optimize,small,verify,grid} from './observations.mjs';
test('all unknown preserves identification set',()=>{const c=small(0),a=posterior(c,{pass:0,fail:0,unknown:0},2,0,[1,1,1]);assert.deepEqual(posterior(c,{pass:0,fail:0,unknown:15},2,0,[1,1,1]),a);});
test('checks do not repair underlying failure',()=>{const c=small(1);assert.equal(optimize(c,2,0,0,[1,1,1],[1,1,1,1],4).best.worstUpper,evaluate(c,0,2,0,0,[1,1,1]).worstUpper);});
test('incorrect observation allowance cannot narrow bounds',()=>{const c=small(1),o={pass:1,fail:4,unknown:0},a=posterior(c,o,2,0,[1,1,1]),b=posterior(c,o,2,1,[1,1,1]);assert.ok(b.min<=a.min);assert.ok(b.max>=a.max);});
test('saved exact experiments reproduce',()=>{const s=JSON.parse(fs.readFileSync(new URL('./observation-summary.json',import.meta.url),'utf8'));assert.deepEqual(verify(),s.verification);assert.deepEqual(grid(),s.grid);});
