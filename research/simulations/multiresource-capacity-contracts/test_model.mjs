import assert from "node:assert/strict";
import {POLICIES,run,contexts,compare,comparisonCsv} from "./model.mjs";
const c={horizon:48,incident:6,cohort:18,duration:10,lag:1,load:2,shock:"loss",permission:"steady",support:1,dependency:"independent"};
const uncoupled={...c,support:0};
const base=run(c,"local-only",true);
const coupled=run(c,"open-guarded",true);
const guarded=run(uncoupled,"open-guarded",true);
assert.deepEqual(base.ordinaryDone,[106,96,96]);
assert.deepEqual(base.ordinaryArea,[191,75,0]);
assert.deepEqual(coupled.ordinaryDone,base.ordinaryDone);
assert.deepEqual(coupled.ordinaryArea,[191,200,0]);
assert.equal(coupled.inheritedDone,18);
assert.equal(coupled.inheritedArea,297);
assert.equal(base.inheritedArea,448);
assert.deepEqual(coupled.supportPaid,[0,24,9]);
assert.deepEqual(guarded.ordinaryArea,base.ordinaryArea);
assert.equal(guarded.inheritedArea,276);
assert(compare(base,coupled).ordinaryCountPreserved);
assert(!compare(base,coupled).ordinaryAreaPreserved);
assert(compare(run(uncoupled,"local-only"),guarded).ordinaryAreaPreserved);
const stress={horizon:48,incident:6,cohort:36,duration:18,lag:3,load:3,shock:"correlated",permission:"revoked",support:1,dependency:"shared"};
const local=run(stress,"local-incremental");
const remote=run(stress,"remote-incremental-reserve");
assert.equal(local.purchased.flat().reduce((s,v)=>s+v,0),288);
assert.equal(remote.purchased.flat().reduce((s,v)=>s+v,0),288);
assert.equal(local.realized.flat().reduce((s,v)=>s+v,0),180);
assert.equal(remote.realized.flat().reduce((s,v)=>s+v,0),228);
assert.equal(local.inheritedDone,6);
assert.equal(remote.inheritedDone,3);
assert.equal(remote.planIssued,14);
assert.equal(remote.planCompleted,3);
assert.equal(remote.planActionOnTime,0);
for(const p of POLICIES){
  for(const config of [c,uncoupled,stress]){
    const x=run(config,p.id,true);
    assert.equal(x.periods.length,config.horizon);
    assert.equal(x.inheritedDone+x.inheritedUnresolved,config.cohort);
    assert.equal(x.planIssued,x.planCompleted+x.planCanceled+x.livePlans);
    assert.equal(x.planCompleted,x.planActionOnTime+x.planActionLate);
    assert.equal(x.dispatches,x.end.outbound+x.end.waiting+x.accepted+x.refused);
    assert.equal(x.accepted,x.end.remoteReview+x.end.remoteAction+x.completedBySite[1]+x.completedBySite[2]+x.recalls);
    assert.equal(x.refused+x.recalls,x.end.returning+x.returned);
    for(const period of x.periods){
      assert.equal(Object.values(period.stock).reduce((s,v)=>s+v,0),period.tick<config.incident?0:config.cohort);
      assert(period.used.every((v,s)=>v.every((n,i)=>n>=0&&n<=period.budget[s][i])));
      for(let s=0;s<3;s++)for(let i=0;i<3;i++)
        assert.equal(period.used[s][i],Object.values(period.spentByKind[s]).reduce((total,units)=>total+units[i],0));
    }
  }
}
assert.equal([...contexts()].length,768);
assert.equal(comparisonCsv([]).split("\n").length,2);
assert.throws(()=>run({...c,lag:0},"local-only"));
assert.throws(()=>run({...c,support:2},"local-only"));
assert.throws(()=>run({...c,shock:"unknown"},"local-only"));
assert.throws(()=>run(c,"unknown"));
console.log("Named synthetic examples, trace conservation and invalid inputs verified.");
