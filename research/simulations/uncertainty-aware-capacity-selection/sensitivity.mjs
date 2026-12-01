// Exploratory stress analysis of stipulated constraints; no clinically acceptable-loss threshold is asserted.
import {TIERS,FAMILIES,generateBank,select,evaluate,splitGroup} from "./model.mjs";
const LEVELS=[
 {id:"zero",ordinaryCount:0,ordinaryArea:0,inheritedCount:0,inheritedArea:0},
 {id:"small",ordinaryCount:1,ordinaryArea:24,inheritedCount:2,inheritedArea:48},
 {id:"medium",ordinaryCount:4,ordinaryArea:96,inheritedCount:6,inheritedArea:192},
 {id:"large",ordinaryCount:12,ordinaryArea:384,inheritedCount:18,inheritedArea:768},
 {id:"very-large",ordinaryCount:48,ordinaryArea:1536,inheritedCount:54,inheritedArea:3072}
];
const OBJECTIVES=["mean","worst","regret"];
function check(ok,msg){if(!ok)throw Error(msg)}
function empty(){return {n:0,nonworse:0,reference:0,ruleBreaches:0,envelopeBreaches:0,ordinaryCountLoss:0,
 ordinaryAreaLoss:0,inheritedCountLoss:0,inheritedAreaLoss:0,areaDelta:0,countDelta:0,areaRegret:0,
 maxOrdinaryCountLoss:0,maxOrdinaryAreaLoss:0,maxInheritedCountLoss:0,maxInheritedAreaLoss:0,choices:{}}}
function add(a,x){
 a.n++;a.nonworse+=Number(x.nonworse);a.reference+=Number(x.policy===x.reference);
 a.ruleBreaches+=Number(!x.withinRuleLimits);a.envelopeBreaches+=Number(!x.withinTrainingEnvelope);
 for(const k of Object.keys(x.losses))a[k+"Loss"]+=Number(x.losses[k]>0);
 a.areaDelta+=x.inheritedAreaDelta;a.countDelta+=x.inheritedCountDelta;a.areaRegret+=x.areaRegret;
 a.maxOrdinaryCountLoss=Math.max(a.maxOrdinaryCountLoss,x.losses.ordinaryCount);
 a.maxOrdinaryAreaLoss=Math.max(a.maxOrdinaryAreaLoss,x.losses.ordinaryArea);
 a.maxInheritedCountLoss=Math.max(a.maxInheritedCountLoss,x.losses.inheritedCount);
 a.maxInheritedAreaLoss=Math.max(a.maxInheritedAreaLoss,x.losses.inheritedArea);
 a.choices[x.policy]=(a.choices[x.policy]||0)+1;
}
function sensitivity(bank){
 const groups=new Map();
 for(const r of bank){if(!groups.has(r.visible))groups.set(r.visible,[]);groups.get(r.visible).push(r);}
 const aggregate={},rows=[];let checks=0,evaluations=0,selectionCount=0;
 for(const f of FAMILIES)for(const value of f.values)for(const [visible,group] of groups){
  const {train,test}=splitGroup(group,f,value);
  for(const tier of TIERS)for(const kind of OBJECTIVES){
   let previousEligible=new Set();
   for(const level of LEVELS){
    const {id,...limits}=level;
    const rule={id,kind,limits};
    const selected=select(train,tier,rule);
    check([...previousEligible].every(p=>selected.eligiblePolicies.includes(p)),"Nested allowance set shrank");checks++;
    previousEligible=new Set(selected.eligiblePolicies);
    selectionCount++;
    const key=[f.id,tier.id,kind,id].join("|"),foldKey=[key,String(value)].join("|");
    if(!aggregate[key])aggregate[key]=empty();
    const local=empty();
    for(const row of test){const out=evaluate(row,tier,rule,selected);add(aggregate[key],out);add(local,out);evaluations++;}
    rows.push({family:f.id,heldout:String(value),visible,tier:tier.id,objective:kind,level:id,
      limits,selected:selected.policy,eligible:selected.eligiblePolicies.length,trainingN:train.length,testN:test.length,
      trainingEnvelope:selected.metrics.envelope,heldout:local,foldKey});
   }
  }
 }
 for(const v of Object.values(aggregate)){check(v.n===bank.length,"Inconsistent holdout denominator");checks++;}
 return {summary:{contexts:bank.length,levels:LEVELS,objectives:OBJECTIVES,selectionCount,evaluations,checks,aggregate},rows};
}
function sensitivityCsv(rows){
 const h=["family","heldout_value","visible","tier","objective","level","selected","eligible","training_n","test_n",
 "nonworse","reference","rule_breaches","envelope_breaches","ordinary_count_loss","ordinary_area_loss",
 "inherited_count_loss","inherited_area_loss","inherited_area_delta_total","inherited_count_delta_total","area_regret_total",
 "max_ordinary_count_loss","max_ordinary_area_loss","max_inherited_count_loss","max_inherited_area_loss"];
 return [h.join(","),...rows.map(r=>[r.family,r.foldKey.split("|").at(-1),r.visible,r.tier,r.objective,r.level,r.selected,r.eligible,r.trainingN,r.testN,
 r.heldout.nonworse,r.heldout.reference,r.heldout.ruleBreaches,r.heldout.envelopeBreaches,r.heldout.ordinaryCountLoss,r.heldout.ordinaryAreaLoss,
 r.heldout.inheritedCountLoss,r.heldout.inheritedAreaLoss,r.heldout.areaDelta,r.heldout.countDelta,r.heldout.areaRegret,
 r.heldout.maxOrdinaryCountLoss,r.heldout.maxOrdinaryAreaLoss,r.heldout.maxInheritedCountLoss,r.heldout.maxInheritedAreaLoss].join(","))].join("\n")+"\n";
}
export {LEVELS,OBJECTIVES,sensitivity,sensitivityCsv};
