// Retrospective synthetic decision experiment. No clinical deployment or resource recommendation.
import {POLICIES as SERVICE_POLICIES,run,contexts,contextKey} from "../multiresource-capacity-contracts/model.mjs";

const TIERS=[
 {id:"no-increment",reference:"local-only",policies:["local-only","open-preempt","open-guarded","nominal-reservation"]},
 {id:"equal-purchased-units",reference:"local-incremental",policies:["local-incremental","remote-incremental-open","remote-incremental-reserve","remote-incremental-preempt"]}
];
const FAMILIES=[
 {id:"holdout-shock",key:"shock",values:["none","surge","loss","correlated"]},
 {id:"holdout-permission",key:"permission",values:["steady","revoked"]},
 {id:"holdout-support",key:"support",values:[0,1]},
 {id:"holdout-dependency",key:"dependency",values:["independent","shared"]}
];
// These numerical allowances are illustrative arithmetic tolerances only, not acceptable clinical harms.
const RULES=[
 {id:"reference",kind:"reference",limits:null},
 {id:"mean-inherited-area",kind:"mean",limits:null},
 {id:"strict-mean",kind:"mean",limits:{ordinaryCount:0,ordinaryArea:0,inheritedCount:0,inheritedArea:0}},
 {id:"strict-worst",kind:"worst",limits:{ordinaryCount:0,ordinaryArea:0,inheritedCount:0,inheritedArea:0}},
 {id:"strict-regret",kind:"regret",limits:{ordinaryCount:0,ordinaryArea:0,inheritedCount:0,inheritedArea:0}},
 {id:"bounded-regret",kind:"regret",limits:{ordinaryCount:1,ordinaryArea:24,inheritedCount:2,inheritedArea:48}},
 {id:"bounded-mean",kind:"mean",limits:{ordinaryCount:1,ordinaryArea:24,inheritedCount:2,inheritedArea:48}}
];
const sum=x=>x.reduce((s,v)=>s+v,0);
const max=x=>Math.max(...x);
const min=x=>Math.min(...x);
const mean=x=>sum(x)/x.length;
const positive=x=>Math.max(0,x);
function assert(ok,msg){if(!ok)throw Error(msg)}
function visibleKey(c){return [c.cohort,c.duration,c.lag,c.load].join("/")}
function hiddenKey(c){return [c.shock,c.permission,c.support,c.dependency].join("/")}
function groupBy(rows,key){
 const groups=new Map();
 for(const row of rows){const k=key(row);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(row);}
 return groups;
}
function purchased(x){return sum(x.purchased.flat())}
function realized(x){return sum(x.realized.flat())}
function compact(x){
 return {ordinaryDone:x.ordinaryDone.slice(),ordinaryArea:x.ordinaryArea.slice(),
 inheritedDone:x.inheritedDone,inheritedArea:x.inheritedArea,
 purchased:purchased(x),realized:realized(x),planIssued:x.planIssued,planCompleted:x.planCompleted,
 planActionOnTime:x.planActionOnTime,planCanceled:x.planCanceled,livePlans:x.livePlans,
 supportUnmet:sum(x.supportUnmet),dispatches:x.dispatches,accepted:x.accepted,checks:x.checks};
}
function generateBank(){
 const bank=[];
 let assertions=0,runs=0,periods=0;
 for(const c of contexts()){
  const outcomes=Object.fromEntries(SERVICE_POLICIES.map(p=>[p.id,compact(run(c,p.id))]));
  for(const tier of TIERS){
   const budgets=tier.policies.map(id=>outcomes[id].purchased);
   assert(budgets.every(v=>v===budgets[0]),"Unequal purchased units within tier");
  }
  bank.push({context:c,key:contextKey(c),visible:visibleKey(c),hidden:hiddenKey(c),outcomes});
  assertions+=sum(Object.values(outcomes).map(x=>x.checks));runs+=SERVICE_POLICIES.length;
  periods+=SERVICE_POLICIES.length*c.horizon;
 }
 assert(new Set(bank.map(x=>x.key)).size===bank.length,"Duplicate context");
 return {bank,runs,periods,assertions};
}
function delta(reference,actual){
 const ordinaryCount=actual.ordinaryDone.map((v,i)=>v-reference.ordinaryDone[i]);
 const ordinaryArea=actual.ordinaryArea.map((v,i)=>v-reference.ordinaryArea[i]);
 const inheritedCount=actual.inheritedDone-reference.inheritedDone;
 const inheritedArea=actual.inheritedArea-reference.inheritedArea;
 return {ordinaryCount,ordinaryArea,inheritedCount,inheritedArea,
  losses:{ordinaryCount:max(ordinaryCount.map(v=>positive(-v))),
   ordinaryArea:max(ordinaryArea.map(positive)),inheritedCount:positive(-inheritedCount),
   inheritedArea:positive(inheritedArea)}};
}
function satisfies(losses,limits){
 return limits===null||Object.keys(limits).every(k=>losses[k]<=limits[k]);
}
function nonworse(d){return Object.values(d.losses).every(v=>v===0)}
function trainingMetrics(training,tier,id){
 assert(training.length>0,"Empty training set");
 const ds=training.map(row=>delta(row.outcomes[tier.reference],row.outcomes[id]));
 const areas=training.map(row=>row.outcomes[id].inheritedArea);
 const counts=training.map(row=>row.outcomes[id].inheritedDone);
 const regret=training.map(row=>row.outcomes[id].inheritedArea-min(tier.policies.map(p=>row.outcomes[p].inheritedArea)));
 return {policy:id,trainingN:training.length,meanArea:mean(areas),worstArea:max(areas),
  meanCount:mean(counts),worstRegret:max(regret),meanRegret:mean(regret),
  envelope:Object.fromEntries(Object.keys(ds[0].losses).map(k=>[k,max(ds.map(d=>d.losses[k]))])),
  nonworseN:ds.filter(nonworse).length};
}
function orderedMetrics(a,b,kind){
 const k=kind==="regret"?"worstRegret":kind==="worst"?"worstArea":"meanArea";
 return a[k]-b[k]||a.meanArea-b.meanArea||b.meanCount-a.meanCount||a.policy.localeCompare(b.policy);
}
function select(training,tier,rule){
 // This function has no held-out input and cannot inspect the test outcomes.
 const metrics=tier.policies.map(p=>trainingMetrics(training,tier,p));
 const eligible=metrics.filter(m=>satisfies(m.envelope,rule.limits));
 assert(eligible.some(m=>m.policy===tier.reference),"Reference must remain feasible under nonnegative allowances");
 const selected=rule.kind==="reference"?metrics.find(m=>m.policy===tier.reference):
  eligible.slice().sort((a,b)=>orderedMetrics(a,b,rule.kind))[0];
 return {policy:selected.policy,metrics:selected,eligiblePolicies:eligible.map(m=>m.policy).sort(),metricsAll:metrics};
}
function splitGroup(group,family,value){
 const train=group.filter(r=>r.context[family.key]!==value);
 const test=group.filter(r=>r.context[family.key]===value);
 assert(train.length>0&&test.length>0,"Empty partition");
 assert(train.length+test.length===group.length,"Partition does not cover group");
 const trainKeys=new Set(train.map(r=>r.key));
 assert(test.every(r=>!trainKeys.has(r.key)),"Train/test overlap");
 return {train,test};
}
function evaluate(row,tier,rule,selection){
 const actual=row.outcomes[selection.policy],reference=row.outcomes[tier.reference];
 const d=delta(reference,actual);
 assert(actual.purchased===reference.purchased,"Purchased budget mismatch at evaluation");
 const oracleArea=min(tier.policies.map(p=>row.outcomes[p].inheritedArea));
 return {key:row.key,visible:row.visible,hidden:row.hidden,policy:selection.policy,reference:tier.reference,
  ordinaryCountDelta:d.ordinaryCount,ordinaryAreaDelta:d.ordinaryArea,
  inheritedCountDelta:d.inheritedCount,inheritedAreaDelta:d.inheritedArea,
  losses:d.losses,nonworse:nonworse(d),withinRuleLimits:rule.limits===null?null:satisfies(d.losses,rule.limits),
  withinTrainingEnvelope:satisfies(d.losses,selection.metrics.envelope),
  areaRegret:actual.inheritedArea-oracleArea,actualArea:actual.inheritedArea,actualCount:actual.inheritedDone,
  purchased:actual.purchased,realized:actual.realized,referenceRealized:reference.realized,
  planIssued:actual.planIssued,planCompleted:actual.planCompleted,planActionOnTime:actual.planActionOnTime,
  supportUnmet:actual.supportUnmet};
}
function emptyAggregate(){
 return {n:0,referenceSelections:0,nonworse:0,ordinaryCountLoss:0,ordinaryAreaLoss:0,
 inheritedCountLoss:0,inheritedAreaLoss:0,inheritedCountImproved:0,inheritedAreaImproved:0,
 rulesWithLimitsN:0,ruleLimitBreaches:0,trainingEnvelopeBreaches:0,areaRegretTotal:0,
 inheritedAreaDeltaTotal:0,inheritedCountDeltaTotal:0,realizedDeltaTotal:0,
 worstLosses:{ordinaryCount:0,ordinaryArea:0,inheritedCount:0,inheritedArea:0},
 chosenPolicies:{},purchased:0,planIssued:0,planCompleted:0,planActionOnTime:0,supportUnmet:0};
}
function aggregateOne(a,x){
 a.n++;a.referenceSelections+=Number(x.policy===x.reference);a.nonworse+=Number(x.nonworse);
 for(const k of Object.keys(x.losses)){a[k+"Loss"]+=Number(x.losses[k]>0);a.worstLosses[k]=Math.max(a.worstLosses[k],x.losses[k])}
 a.inheritedCountImproved+=Number(x.inheritedCountDelta>0);a.inheritedAreaImproved+=Number(x.inheritedAreaDelta<0);
 if(x.withinRuleLimits!==null){a.rulesWithLimitsN++;a.ruleLimitBreaches+=Number(!x.withinRuleLimits)}
 a.trainingEnvelopeBreaches+=Number(!x.withinTrainingEnvelope);
 a.areaRegretTotal+=x.areaRegret;a.inheritedAreaDeltaTotal+=x.inheritedAreaDelta;
 a.inheritedCountDeltaTotal+=x.inheritedCountDelta;a.realizedDeltaTotal+=x.realized-x.referenceRealized;
 a.chosenPolicies[x.policy]=(a.chosenPolicies[x.policy]||0)+1;
 for(const k of ["purchased","planIssued","planCompleted","planActionOnTime","supportUnmet"])a[k]+=x[k];
}
function evaluateBank(bank){
 const groups=groupBy(bank,r=>r.visible);
 const aggregate={},foldAggregate={},selections=[],evaluations=[];
 let partitionChecks=0,selectionChecks=0,heldoutChecks=0;
 for(const family of FAMILIES){
  for(const [visible,group] of groups){
   const covered=new Set();
   for(const value of family.values){
    const {train,test}=splitGroup(group,family,value);
    for(const row of test){assert(!covered.has(row.key),"Duplicate held-out context");covered.add(row.key);partitionChecks++}
    for(const tier of TIERS)for(const rule of RULES){
     const choice=select(train,tier,rule);
     // Verify that each selected policy belongs to the budget tier and its recorded training envelope.
     assert(tier.policies.includes(choice.policy),"Selected outside tier");
     assert(satisfies(choice.metrics.envelope,rule.limits),"Training constraint violated");selectionChecks+=2;
     const selectionId=[family.id,String(value),visible,tier.id,rule.id].join("|");
     selections.push({id:selectionId,family:family.id,heldout:String(value),visible,tier:tier.id,rule:rule.id,
      selected:choice.policy,reference:tier.reference,trainingN:train.length,testN:test.length,
      eligible:choice.eligiblePolicies,trainingMetrics:choice.metrics,allTrainingMetrics:choice.metricsAll});
     const aggKey=[family.id,tier.id,rule.id].join("|");
     const foldKey=[family.id,String(value),tier.id,rule.id].join("|");
     if(!aggregate[aggKey])aggregate[aggKey]=emptyAggregate();
     if(!foldAggregate[foldKey])foldAggregate[foldKey]=emptyAggregate();
     for(const row of test){
      const x=evaluate(row,tier,rule,choice);
      assert(x.areaRegret>=0,"Negative oracle regret");heldoutChecks++;
      if(rule.kind==="reference"){assert(x.nonworse&&x.withinTrainingEnvelope,"Reference delta failure");heldoutChecks++}
      evaluations.push({selectionId,family:family.id,heldout:String(value),tier:tier.id,rule:rule.id,...x});
      aggregateOne(aggregate[aggKey],x);aggregateOne(foldAggregate[foldKey],x);
     }
    }
   }
   assert(covered.size===group.length,"Fold family does not cover group");partitionChecks++;
  }
 }
 for(const a of Object.values(aggregate))assert(a.n===bank.length,"Unequal family denominators");
 assert(new Set(selections.map(x=>x.id)).size===selections.length,"Duplicate selection ID");
 assert(new Set(evaluations.map(x=>x.selectionId+"|"+x.key)).size===evaluations.length,"Duplicate heldout evaluation");
 return {summary:{contexts:bank.length,visibleGroups:groups.size,foldFamilies:FAMILIES.length,folds:FAMILIES.reduce((s,f)=>s+f.values.length,0),
  tiers:TIERS.length,rules:RULES.length,selections:selections.length,evaluations:evaluations.length,
  partitionChecks,selectionChecks,heldoutChecks,aggregate,foldAggregate},selections,evaluations};
}
function fullExperiment(){
 const {bank,runs,periods,assertions}=generateBank();
 const result=evaluateBank(bank);
 return {...result,summary:{...result.summary,serviceRuns:runs,servicePeriods:periods,serviceAssertions:assertions}};
}
function selectionCsv(rows){
 const h=["selection_id","family","heldout","visible","tier","rule","selected","reference","training_n","test_n","eligible_policies",
 "mean_area","worst_area","mean_count","worst_regret","mean_regret","max_ordinary_count_loss","max_ordinary_area_loss","max_inherited_count_loss","max_inherited_area_loss"];
 return [h.join(","),...rows.map(x=>[x.id,x.family,x.heldout,x.visible,x.tier,x.rule,x.selected,x.reference,x.trainingN,x.testN,x.eligible.join(";"),
 x.trainingMetrics.meanArea,x.trainingMetrics.worstArea,x.trainingMetrics.meanCount,x.trainingMetrics.worstRegret,x.trainingMetrics.meanRegret,
 x.trainingMetrics.envelope.ordinaryCount,x.trainingMetrics.envelope.ordinaryArea,x.trainingMetrics.envelope.inheritedCount,x.trainingMetrics.envelope.inheritedArea].join(","))].join("\n")+"\n";
}
function evaluationCsv(rows){
 const h=["selection_id","family","heldout","tier","rule","context","visible","hidden","policy","reference",
 "ordinary_count_delta_0","ordinary_count_delta_1","ordinary_count_delta_2","ordinary_area_delta_0","ordinary_area_delta_1","ordinary_area_delta_2",
 "inherited_count_delta","inherited_area_delta","nonworse","within_rule_limits","within_training_envelope","area_regret","actual_area","actual_count",
 "purchased","realized","reference_realized","plan_issued","plan_completed","plan_action_on_time","support_unmet"];
 return [h.join(","),...rows.map(x=>[x.selectionId,x.family,x.heldout,x.tier,x.rule,x.key,x.visible,x.hidden,x.policy,x.reference,...x.ordinaryCountDelta,...x.ordinaryAreaDelta,
 x.inheritedCountDelta,x.inheritedAreaDelta,Number(x.nonworse),x.withinRuleLimits===null?"":Number(x.withinRuleLimits),Number(x.withinTrainingEnvelope),
 x.areaRegret,x.actualArea,x.actualCount,x.purchased,x.realized,x.referenceRealized,x.planIssued,x.planCompleted,x.planActionOnTime,x.supportUnmet].join(","))].join("\n")+"\n";
}
export {TIERS,FAMILIES,RULES,visibleKey,hiddenKey,generateBank,delta,satisfies,nonworse,trainingMetrics,select,splitGroup,evaluate,evaluateBank,fullExperiment,selectionCsv,evaluationCsv};
