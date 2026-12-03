import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {validate,nationalArithmetic,ruralArithmetic,roundedCountRange,coverageBounds,contrastBounds,sensitivity,endpointFields,validateLadder,ladderReport,jointPositiveBounds,summarize} from "./model.mjs";
const data=JSON.parse(readFileSync(new URL("./extraction.json",import.meta.url),"utf8"));
const committed=JSON.parse(readFileSync(new URL("./derived.json",import.meta.url),"utf8"));
const clone=x=>JSON.parse(JSON.stringify(x));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10);
const n=nationalArithmetic(data),r=ruralArithmetic(data);
assert.equal(n.rows.length,36);
assert.equal(n.registered,139389);
assert.equal(n.operational,108840);
assert.equal(n.notOperational,30549);
assert.equal(n.nationalCountsMatch,true);
assert.deepEqual(n.regionalRoundingDiscrepancies,[]);
assert.deepEqual(n.zeroDenominatorRegions,["Delhi"]);
assert.equal(n.rows.find(x=>x.region==="Delhi").calculatedPercent,null);
assert.equal(n.table3.topTotalCount,114922227);
assert.deepEqual(n.table3.tableOnly,["West Bengal"]);
assert.deepEqual(n.table3.proseOnly,["Madhya Pradesh"]);
assert.equal(n.table3.exactNationalDenominator,null);
assert.equal(n.table3.exactConcentrationShare,null);
near(n.weightedPercent,100*108840/139389);
assert.ok(n.unweightedRegionalPercent!==n.weightedPercent);
assert.equal(n.actualCoverageOfNeed,null);
assert.equal(r.totalRecords,8374);
assert.equal(r.comparisonNoFormalVisitRecords,2445);
near(r.descriptiveRecordFractionDifference,1-1528/3973);
near(r.firstVisitFraction+r.repeatVisitFraction,1);
near(r.selectedEcgAbnormalFraction,16/74);
assert.deepEqual(r.noReferralCountPossibleRange,[4338,4341]);
assert.deepEqual(r.referralOrCombinedCountPossibleRange,[60,63]);
assert.equal(r.isolatedAIEffect,null);
assert.equal(r.actualReferralCompletion,null);
assert.equal(r.clinicalSafety,null);
for(const mutate of [
 x=>{x.schema="wrong"},
 x=>{x.national.table2.regions.pop()},
 x=>{x.national.table2.regions[1].region=x.national.table2.regions[0].region},
 x=>{x.national.table2.regions[0].operational=200},
 x=>{x.national.table2.regions.find(x=>x.region==="Delhi").reportedPercent=0},
 x=>{x.rural.intervention.firstVisits++},
 x=>{x.rural.comparison.formalVisits=4000},
 x=>{x.rural.clinicalOutcome=0}
]){
 const x=clone(data);mutate(x);assert.throws(()=>validate(x));
}
let roundingConfigs=0;
for(let n=1;n<=40;n++)for(let tick=0;tick<=1000;tick++){
 const p=tick/10,expected=[];
 for(let a=0;a<=n;a++)if(Math.abs(100*a/n-p)<=0.0500000001)expected.push(a);
 assert.deepEqual(roundedCountRange(n,p),expected.length?[expected[0],expected.at(-1)]:null);
 roundingConfigs++;
}
assert.throws(()=>roundedCountRange(0,98.6));
let coverageConfigs=0;
for(let n=0;n<=20;n++)for(let a=0;a<=n;a++)for(let u=0;u<=20;u++){
 const x=coverageBounds({observedEligible:n,observedAccess:a,unobservedEligible:u});
 if(n+u===0)assert.equal(x.range,null);
 else{
  near(x.range[0],a/(n+u));near(x.range[1],(a+u)/(n+u));
  for(let k=0;k<=u;k++)assert.ok((a+k)/(n+u)>=x.range[0]-1e-12&&(a+k)/(n+u)<=x.range[1]+1e-12);
 }
 coverageConfigs++;
}
assert.throws(()=>coverageBounds({observedEligible:2,observedAccess:3,unobservedEligible:1}));
assert.throws(()=>coverageBounds({observedEligible:2,observedAccess:1,unobservedEligible:-1}));
assert.deepEqual(contrastBounds({range:[0.5,1]},{range:[0,0.5]}),[0,1]);
const s=sensitivity(data);
assert.equal(s.length,42);
assert.equal(s.filter(x=>x.signIdentifiedUnderAssumptions).length,29);
assert.ok(s.every(x=>x.assumptionsNotEstimated&&!x.causalInference));
const popcount=x=>{let k=0;while(x){k+=x&1;x>>=1}return k};
let jointConfigs=0;
// Exhaustive small sets, including uncertain membership on each marginal.
for(let size=0;size<=5;size++){
 const masks=Array.from({length:1<<size},(_,i)=>i),byCount=Array.from({length:size+1},(_,k)=>masks.filter(x=>popcount(x)===k));
 for(let ap=0;ap<=size;ap++)for(let an=0;an<=size-ap;an++)for(let bp=0;bp<=size;bp++)for(let bn=0;bn<=size-bp;bn++){
  let min=Infinity,max=-Infinity;
  for(let a=ap;a<=size-an;a++)for(let b=bp;b<=size-bn;b++)for(const x of byCount[a])for(const y of byCount[b]){
   const j=popcount(x&y);min=Math.min(min,j);max=Math.max(max,j);
  }
  assert.deepEqual(jointPositiveBounds(size,{positive:ap,negative:an},{positive:bp,negative:bn}),[min,max]);
  jointConfigs++;
 }
}
const ladder={synthetic:true,id:"fictional",group:"example",roster:12,mature:10,endpoints:Object.fromEntries(endpointFields.map(k=>[k,{positive:4,negative:3,unknown:3}]))};
const lr=ladderReport(ladder);
assert.equal(lr.rows.length,endpointFields.length);
assert.equal(lr.pending,2);
assert.equal(lr.jointStageCompletion,null);
assert.equal(lr.clinicalAuthorization,false);
assert.ok(lr.rows.every(x=>x.logicalRange[0]===0.4&&x.logicalRange[1]===0.7));
assert.throws(()=>validateLadder({...ladder,synthetic:false}));
assert.throws(()=>validateLadder({...ladder,mature:13}));
assert.throws(()=>validateLadder({...ladder,endpoints:{...ladder.endpoints,completedCare:{positive:4,negative:4,unknown:3}}}));
assert.deepEqual(summarize(data),committed);
console.log(JSON.stringify({roundingConfigs,coverageConfigs,jointConfigs,sensitivityRows:s.length}));
