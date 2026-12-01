import assert from 'node:assert/strict';
import {POLICIES,run,compare,contexts,grid} from './model.mjs';
const example={horizon:64,incident:8,duration:20,cohort:72,lag:3,forecast:4,shock:'correlated',ordinary:4,permission:'revoked'};
const base=run(example,'local-only',true);
assert.equal(base.dispatches,0);
assert.equal(base.inheritedDone,35);
assert.deepEqual(base.ordinaryDone,[276,300,300]);
for(const p of POLICIES){
 const x=run(example,p.id,true);
 assert.equal(x.periods.length,example.horizon);
 assert.equal(x.inheritedDone+x.inheritedUnresolved,example.cohort);
 assert.equal(x.dispatches,x.accepted+x.refused+x.periods.at(-1).outbound);
 assert.equal(x.reservations,x.actionOnTime+x.actionLate+x.canceledPlans+x.livePlans);
 for(const row of x.periods){
  assert(row.used.every((v,i)=>v<=row.capacity[i]));
  assert.equal(row.done+row.unresolved,row.tick<example.incident?0:example.cohort);
  assert(row.ordinaryBacklog.every(v=>v>=0));
 }
}
const reserve=run(example,'reservation-ordinary-first');
assert.equal(reserve.inheritedDone,53);
assert.deepEqual(reserve.ordinaryBacklogArea,base.ordinaryBacklogArea);
assert.equal(reserve.actionOnTime,0);
assert(compare(base,reserve).preservedAreas);
assert(!compare(base,run(example,'reservation-first')).preservedCounts);
assert.throws(()=>run({...example,lag:0},'local-only'));
assert.throws(()=>run(example,'unknown'));
assert.equal([...contexts()].length,576);
console.log('Named cases and conservation checks passed; no clinical validity implied.');
