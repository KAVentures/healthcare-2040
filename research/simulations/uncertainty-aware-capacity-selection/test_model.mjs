import assert from "node:assert/strict";
import {TIERS,FAMILIES,RULES,generateBank,select,splitGroup,evaluate,evaluateBank,delta,satisfies,selectionCsv,evaluationCsv} from "./model.mjs";
import {LEVELS,OBJECTIVES,sensitivity,sensitivityCsv} from "./sensitivity.mjs";
const {bank,runs,periods,assertions}=generateBank();
assert.equal(bank.length,768);
assert.equal(runs,6144);
assert.equal(periods,294912);
assert.equal(assertions,7898521);
const result=evaluateBank(bank),s=result.summary;
assert.equal(s.visibleGroups,24);
assert.equal(s.folds,10);
assert.equal(s.selections,3360);
assert.equal(s.evaluations,43008);
for(const a of Object.values(s.aggregate))assert.equal(a.n,768);
const support=s.aggregate["holdout-support|no-increment|strict-regret"];
assert.equal(support.ruleLimitBreaches,184);
assert.equal(support.nonworse,584);
assert.equal(support.referenceSelections,400);
const shock=s.aggregate["holdout-shock|equal-purchased-units|mean-inherited-area"];
assert.equal(shock.ordinaryAreaLoss,584);
assert.equal(shock.inheritedAreaDeltaTotal,-130002);
const groups=new Map();
for(const row of bank){if(!groups.has(row.visible))groups.set(row.visible,[]);groups.get(row.visible).push(row);}
for(const group of groups.values())for(const family of FAMILIES)for(const value of family.values){
 const {train,test}=splitGroup(group,family,value);
 const keys=new Set(train.map(x=>x.key));
 assert(test.every(x=>!keys.has(x.key)));
 for(const tier of TIERS)for(const rule of RULES){
  const first=select(train,tier,rule);
  // Perturb every held-out inherited outcome while preserving the original training rows.
  const changed=group.map(x=>keys.has(x.key)?x:{...x,outcomes:Object.fromEntries(Object.entries(x.outcomes).map(([id,y])=>[id,{...y,inheritedArea:y.inheritedArea+1000000+id.length}]))});
  const second=select(splitGroup(changed,family,value).train,tier,rule);
  assert.deepEqual(second,first);
  assert(tier.policies.includes(first.policy));
  assert(satisfies(first.metrics.envelope,rule.limits));
  for(const row of test){
   const out=evaluate(row,tier,rule,first);
   assert(out.areaRegret>=0);
   assert.equal(out.purchased,row.outcomes[tier.reference].purchased);
   if(rule.id==="reference")assert(out.nonworse);
  }
 }
}
const sweep=sensitivity(bank);
assert.equal(sweep.summary.selectionCount,7200);
assert.equal(sweep.summary.evaluations,92160);
assert.equal(sweep.summary.aggregate["holdout-support|no-increment|regret|medium"].ruleBreaches,120);
assert.equal(sweep.summary.aggregate["holdout-shock|equal-purchased-units|regret|large"].areaDelta,4796);
for(const a of Object.values(sweep.summary.aggregate))assert.equal(a.n,768);
assert.equal(selectionCsv(result.selections).trimEnd().split("\n").length,3361);
assert.equal(evaluationCsv(result.evaluations).trimEnd().split("\n").length,43009);
assert.equal(sensitivityCsv(sweep.rows).trimEnd().split("\n").length,7201);
console.log("Synthetic selection, held-out isolation, accounting and sensitivity checks passed.");
