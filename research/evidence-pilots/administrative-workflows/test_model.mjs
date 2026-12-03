import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {validate,countContrast,codingArithmetic,authorizationArithmetic,draftQualityArithmetic,binaryBounds,denialSensitivity,resourceBridge,summarize} from "./model.mjs";
import {validateEpisode,episodeAt,cohortAt,fixtureEpisodes} from "./paired-audit.mjs";
import {validateTimeRoster,accountShift,timeReport,reconcileCash,timeFixture} from "./accounting.mjs";
const data=JSON.parse(readFileSync(new URL("./extraction.json",import.meta.url),"utf8"));
const committed=JSON.parse(readFileSync(new URL("./derived.json",import.meta.url),"utf8"));
const clone=x=>JSON.parse(JSON.stringify(x));
const near=(a,b)=>assert.ok(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-10);
const c=codingArithmetic(data),a=authorizationArithmetic(data),q=draftQualityArithmetic(data);
assert.equal(c.participants,15);
assert.equal(c.notes,300);
near(c.periods[0].accuracy.difference,40/60-56/90);
near(c.periods[1].accuracy.difference,63/90-36/60);
assert.equal(c.periods[0].rawDifferenceOfMedians,148.5);
assert.equal(c.periods[0].reportedTimeContrast,123);
assert.equal(c.periods[1].rawDifferenceOfMedians,-17.5);
assert.equal(c.periods[1].reportedTimeContrast,-11);
assert.equal(c.actualCashSaved,null);
assert.equal(a.cases,6551);
near(a.raw.difference,63/2403-314/4148);
near(a.relativeReduction,1-(63/2403)/(314/4148));
near(a.differenceOfMedians,2.8-4.2);
assert.equal(a.baselineMedianOutsideReportedIqr,true);
near(a.abstractP90Difference,7.2);
assert.equal(a.bodyP90Reduction,3.9);
assert.equal(a.actualTreatmentCompletion,null);
for(const s of [a.payerStrata,a.locationStrata]){
 assert.equal(s.rows.reduce((n,x)=>n+x.control.n,0),4148);
 assert.equal(s.rows.reduce((n,x)=>n+x.intervention.n,0),2403);
 assert.equal(s.rows.reduce((n,x)=>n+x.control.denied,0),314);
 assert.equal(s.rows.reduce((n,x)=>n+x.intervention.denied,0),63);
 near(s.controlWeightContrast,s.rows.reduce((n,x)=>n+x.control.n/4148*x.contrast.difference,0));
 near(s.interventionWeightContrast,s.rows.reduce((n,x)=>n+x.intervention.n/2403*x.contrast.difference,0));
 assert.equal(s.causalAdjustment,false);
}
assert.equal(q.totalDrafts,7545);
assert.equal(q.ratedDrafts,356);
assert.equal(q.anyConcern,114);
assert.equal(q.categoryConcerns,142);
assert.equal(q.categorySevere,23);
assert.equal(q.severeDrafts,19);
near(q.conditionalWholePilotSevere[0],19/7545);
near(q.conditionalWholePilotSevere[1],(19+7545-356)/7545);
assert.equal(q.ratingEditSampleOverlap,null);
assert.equal(q.actualPatientHarm,null);
assert.equal(q.verifiedPostReviewErrors,null);
for(const mutate of [
 x=>{x.schema="wrong"},
 x=>{x.coding.notes++},
 x=>{x.coding.periods[0].control.correct=91},
 x=>{x.authorization.intervention.denied=3000},
 x=>{x.authorization.actualTreatmentCompletion=1},
 x=>{x.draftQuality.categoryCountsBySeverity.bias[0]--},
 x=>{x.draftQuality.ratedDrafts=8000}
]){const x=clone(data);mutate(x);assert.throws(()=>validate(x))}
let binaryCases=0;
for(let n=0;n<=25;n++)for(let p=0;p<=n;p++)for(let k=0;k<=n-p;k++){
 const v=binaryBounds({eligible:n,positive:p,negative:k});
 assert.equal(v.unknown,n-p-k);
 if(n===0)assert.equal(v.range,null);
 else{
  near(v.range[0],p/n);near(v.range[1],(n-k)/n);
  for(let u=0;u<=v.unknown;u++)assert.ok((p+u)/n>=v.range[0]-1e-12&&(p+u)/n<=v.range[1]+1e-12);
 }
 binaryCases++;
}
const sensitivity=denialSensitivity(data);
assert.equal(sensitivity.length,36);
near(sensitivity[0].difference[0],a.raw.difference);
near(sensitivity[0].difference[1],a.raw.difference);
for(const s of sensitivity){
 assert.ok(s.difference[0]<=s.difference[1]);
 assert.equal(s.assumptionsNotMeasured,true);
 assert.equal(s.causalInference,false);
}
let resourceCases=0;
for(const episodes of [10,100])
for(const grossMinutesAvoided of [0,2,10])
for(const reviewMinutes of [0,2,5])
for(const correctionMinutes of [0,1,6])
for(const receivingMinutes of [0,3])
for(const realizableFraction of [0,0.5,1])
for(const cashFraction of [0,0.5,1]){
 const z=resourceBridge({episodes,grossMinutesAvoided,reviewMinutes,correctionMinutes,receivingMinutes,realizableFraction,cashFraction,staffHourCost:60,receivingHourCost:120,incrementalFixedCost:10});
 near(z.net,z.gross-z.review-z.correction);
 near(z.usable,Math.max(0,z.net)*realizableFraction);
 near(z.releasedCash,z.usable*cashFraction*60);
 near(z.netIncrementalCash,10+z.additionalSourceCash+z.additionalReceivingCash-z.releasedCash);
 assert.equal(z.empiricalEstimate,false);
 assert.equal(z.clinicalAuthorization,false);
 resourceCases++;
}
const episodes=fixtureEpisodes(),find=id=>episodes.find(x=>x.id===id);
const f=cohortAt(episodes,10),g=f.groups[0];
assert.equal(g.eligible,20);assert.equal(g.mature,19);assert.equal(g.pending,1);
assert.equal(g.pairedComplete,6);assert.equal(g.corrected,2);assert.equal(g.persisting,2);assert.equal(g.introduced,3);
assert.deepEqual(g.finalConcern,{positive:6,negative:3,unknown:10});
assert.deepEqual(g.finalSerious,{positive:3,negative:4,unknown:12});
assert.equal(episodeAt(find("corrected"),10).pair.corrected.length,1);
assert.equal(episodeAt(find("persisting"),10).finalSerious,true);
assert.equal(episodeAt(find("new"),10).pair.introduced.length,1);
assert.equal(episodeAt(find("partial"),10).finalConcern,null);
assert.equal(episodeAt(find("partial-positive"),10).finalConcern,true);
assert.equal(episodeAt(find("partial-positive"),10).finalSerious,null);
assert.equal(episodeAt(find("unknown-severity"),10).finalSerious,null);
assert.equal(episodeAt(find("stale-final"),10).finalConcern,null);
assert.equal(episodeAt(find("not-independent"),10).pair,null);
assert.equal(episodeAt(find("late-reference"),10).finalConcern,null);
assert.equal(episodeAt(find("late-reference"),15).finalConcern,false);
assert.equal(episodeAt(find("no-review"),10).reviewComplete,false);
assert.equal(episodeAt(find("no-review"),10).pairState,"complete");
assert.equal(episodeAt(find("ordinary"),10).pair,null);
assert.equal(episodeAt(find("ordinary"),10).finalConcern,true);
assert.equal(episodeAt(find("pending"),7),null);
for(const mutate of [
 x=>{x.synthetic=false},x=>{x.final.predecessor="different"},x=>{x.reference.draft.issues.push(x.reference.draft.issues[0])},x=>{x.reference.draft.recorded=0},x=>{x.exposure="ordinary"}
]){const x=clone(find("corrected"));mutate(x);assert.throws(()=>validateEpisode(x))}
let historicalChecks=0;
for(let cutoff=0;cutoff<=24;cutoff++){
 const report=cohortAt(episodes,cutoff);
 for(const row of report.rows){
  assert.ok(row.opened<=cutoff);assert.equal(row.actualHarm,null);
  assert.equal(row.clinicalAuthorization,false);
  const x=find(row.id);
  if(x.reference===null||x.reference.recorded>cutoff)assert.equal(row.pair,null);
 }
 for(const v of report.groups){
  assert.equal(v.eligible,v.mature+v.pending);
  for(const key of ["finalConcern","finalSerious"])assert.equal(v.mature,Object.values(v[key]).reduce((a,b)=>a+b,0));
  assert.ok(v.pairedComplete<=v.mature);
 }
 historicalChecks++;
}
const tf=timeFixture(),tr=timeReport(tf.shifts,tf.events,60),cash=reconcileCash(tf.actors,tf.transactions,60);
assert.deepEqual(tr.rows.map(x=>x.active),[40,35,30]);
assert.deepEqual(tr.rows.map(x=>x.ambiguous),[5,5,0]);
assert.deepEqual(tr.rows.map(x=>x.unknown),[10,15,0]);
assert.equal(tr.rows[0].observedOverlap,10);
assert.equal(tr.rows[1].explicitUnobservedConflict,5);
assert.equal(tr.rows[2].passiveOnly,30);
assert.equal(cash.internalTransfers,130);assert.equal(cash.net,-15);
assert.equal(cash.ledger.provider.net,55);
assert.equal(cash.ledger.payer.net,-70);
assert.equal(reconcileCash(tf.actors,tf.transactions,70).net,-20);
assert.throws(()=>validateTimeRoster([...tf.shifts,{...tf.shifts[0],id:"duplicate-window"}],tf.events));
assert.throws(()=>validateTimeRoster(tf.shifts,[...tf.events,{...tf.events[0],id:"too-late",end:61,recorded:61}]));
assert.throws(()=>reconcileCash(tf.actors,[...tf.transactions,tf.transactions[0]],60));
let intervalChecks=0;
for(let cutoff=0;cutoff<=75;cutoff++){
 const t=timeReport(tf.shifts,tf.events,cutoff);
 assert.deepEqual(t,timeReport(tf.shifts,tf.events.filter(x=>x.recorded<=cutoff),cutoff));
 for(const row of t.rows){
  assert.equal(row.elapsed,row.active+row.ambiguous+row.passiveOnly+row.unobserved+row.unknown);
  assert.equal(row.active,Object.values(row.byCategory).reduce((a,b)=>a+b,0));
  assert.equal(row.elapsed,row.segments.reduce((a,b)=>a+b.minutes,0));
  assert.deepEqual(row.activeRange,[row.active,row.elapsed]);
 }
 const x=reconcileCash(tf.actors,tf.transactions,cutoff);
 assert.equal(x.net,x.externalInflow-x.externalOutflow);
 assert.deepEqual(x,reconcileCash(tf.actors,tf.transactions.filter(t=>t.recorded<=cutoff),cutoff));
 intervalChecks++;
}
// Independent minute-by-minute oracle for synthetic interval overlaps.
let overlapCases=0;
const shift={synthetic:true,id:"s",actor:"actor",role:"clinician",configuration:"fictional",start:0,end:5,recorded:0};
for(let start1=0;start1<5;start1++)for(let end1=start1+1;end1<=5;end1++)
for(let start2=0;start2<5;start2++)for(let end2=start2+1;end2<=5;end2++)
for(const kind of ["active","passive","unobserved"])
for(const category of ["drafting","review"]){
 const es=[{synthetic:true,id:"a",shift:"s",category:"drafting",start:start1,end:end1,recorded:end1,kind:"active"},
 {synthetic:true,id:"b",shift:"s",category,start:start2,end:end2,recorded:end2,kind}];
 const observed=accountShift(shift,es,5),expected={active:0,ambiguous:0,passiveOnly:0,unobserved:0,unknown:0};
 for(let minute=0;minute<5;minute++){
  const first=start1<=minute&&minute<end1,second=start2<=minute&&minute<end2;
  if(first&&second&&(kind==="unobserved"||kind==="active"&&category!=="drafting"))expected.ambiguous++;
  else if(first||second&&kind==="active")expected.active++;
  else if(second&&kind==="unobserved")expected.unobserved++;
  else if(second&&kind==="passive")expected.passiveOnly++;
  else expected.unknown++;
 }
 for(const [key,value] of Object.entries(expected))assert.equal(observed[key],value);
 overlapCases++;
}
assert.deepEqual({evidence:summarize(data),fixture:f,time:tr,cash},committed);
console.log(JSON.stringify({binaryCases,resourceCases,historicalChecks,intervalChecks,overlapCases}));
