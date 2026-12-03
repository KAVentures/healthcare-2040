import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {zeroN,zeroUpper,logical,restore,grid} from './model.mjs';
test('closed form',()=>{assert.equal(zeroN(.001),2995);assert.ok(zeroUpper(100)>.029&&zeroUpper(100)<.030);});
test('unknown outcomes',()=>{assert.equal(logical(100,90,0).upper,.1);assert.throws(()=>logical(100,101,0));});
test('conservation',()=>{let q=restore(3,5,5,0,7,1);assert.equal(q.late,3);assert.equal(q.total,q.done+q.remaining);});
test('grid',()=>assert.deepEqual(grid(),JSON.parse(fs.readFileSync(new URL('./summary.json',import.meta.url)))));
