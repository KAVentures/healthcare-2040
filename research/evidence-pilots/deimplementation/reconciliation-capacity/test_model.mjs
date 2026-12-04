import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {MODES,simulate,grid,audit} from './model.mjs';
const p={days:3,tail:3,clinician:4,accessStaff:1,ordinary:2,review:2,accessReview:1,surge:0,burst:0,outage:0,loss:0,shared:0,unknown:0,recoveryEvery:2,deadline:2,accessFloor:1,surgeStaff:2};
test('queue conservation',()=>{for(const m of MODES){const x=simulate(p,m);for(let k=0;k<4;k++)assert.equal(x.arr[k],x.done[k]+x.q[k]);}});
test('zero access resource keeps access review open',()=>{const x=simulate({...p,accessStaff:0},'protected');assert.equal(x.done[2],0);assert.ok(x.q[2]>0);});
test('unknown reference does not create verified recovery',()=>{const x=simulate({...p,unknown:1},'protected');assert.equal(x.actualCare,0);assert.ok(x.unresolvedReference>0);assert.equal(x.reconciliationClear,false);});
test('saved summary and focused assertions',()=>{const x=JSON.parse(fs.readFileSync(new URL('./summary.json',import.meta.url),'utf8'));assert.equal(audit(),x.focused);assert.deepEqual(grid(),x.experiment);});
