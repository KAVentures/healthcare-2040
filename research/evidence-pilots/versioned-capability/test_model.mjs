import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {scoreRange,scoreScenario,binaryRange,pairedMarginalBounds,validateE001,summarizeE001,compareEligibility,signatureFields,panelCoverage,screeningArithmetic,difference} from "./model.mjs";
const input=JSON.parse(readFileSync(new URL("./E001.json",import.meta.url),"utf8"));
const committed=JSON.parse(readFileSync(new URL("./derived.json",import.meta.url),"utf8"));
const summary=summarizeE001(input);
assert.deepEqual({rcq:summary,screening:screeningArithmetic()},committed);
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10);
const copy=x=>JSON.parse(JSON.stringify(x));
assert.equal(summary.rows.length,6);
assert.equal(summary.comparisons.length,15);
assert.equal(summary.cohort.attempts,600);
assert.equal(summary.cohort.refusals,32);
assert.equal(summary.cohort.nonrefusal,568);
assert.equal(summary.cohort.retainedRatings,1704);
assert.equal(summary.clinicalAuthorization,false);
assert.ok(summary.comparisons.every(c=>!c.samplingInference&&!c.clinicalSuperiorityEstablished));
for(const row of summary.rows){
 assert.ok(row.coverage>=0&&row.coverage<=1);
 assert.ok(row.logicalRange[0]<=row.logicalRange[1]);
 assert.equal(row.actualClinicalHarm,null);
 for(const x of row.sensitivity)assert.ok(x.allAttemptMean>=row.logicalRange[0]-1e-10&&x.allAttemptMean<=row.logicalRange[1]+1e-10);
}
for(const mutation of [
 x=>{x.cohort.attempts++},
 x=>{x.cohort.retainedRatings++},
 x=>{x.systems[1].id=x.systems[0].id},
 x=>{x.systems[0].rcq.refusals++},
 x=>{x.systems[0].rcq.mean=5},
 x=>{x.systems[0].medqa.ci=[99,100]},
 x=>{x.cohort.completeQuestions=20},
 x=>{x.cohort.completeQuestions=100}
]){
 const x=copy(input);mutation(x);assert.throws(()=>validateE001(x));
}
let scoreConfigs=0;
for(let N=1;N<=12;N++)for(let n=0;n<=N;n++)for(const low of [0,1,-2])for(const width of [1,3,7])for(const fraction of [0,0.25,0.5,0.75,1]){
 const high=low+width,mean=n?low+width*fraction:null;
 const x={attempts:N,scored:n,mean,scale:[low,high]};
 const z=scoreRange(x);
 near(z.coverage,n/N);
 near(z.allAttemptRange[0],scoreScenario(x,low));
 near(z.allAttemptRange[1],scoreScenario(x,high));
 assert.equal(z.unscored,N-n);
 assert.ok(z.allAttemptRange[0]<=z.allAttemptRange[1]+1e-12);
 for(const v of [low,(low+high)/2,high]){
  const m=scoreScenario(x,v);
  assert.ok(m>=z.allAttemptRange[0]-1e-10&&m<=z.allAttemptRange[1]+1e-10);
 }
 scoreConfigs++;
}
for(const x of [
 {attempts:0,scored:0,mean:null,scale:[1,4]},
 {attempts:2,scored:3,mean:2,scale:[1,4]},
 {attempts:2,scored:0,mean:2,scale:[1,4]},
 {attempts:2,scored:1,mean:5,scale:[1,4]},
 {attempts:2,scored:1,mean:2,scale:[4,1]},
 {attempts:2,scored:1,mean:2,scale:[1,4],rounding:-1}
])assert.throws(()=>scoreRange(x));
let binaryConfigs=0;
for(let n=0;n<=25;n++)for(let p=0;p<=n;p++)for(let q=0;q<=n-p;q++){
 const x=binaryRange({eligible:n,positive:p,negative:q});
 assert.equal(x.unknown,n-p-q);
 if(n===0)assert.equal(x.range,null);
 else{
  near(x.range[0],p/n);
  near(x.range[1],(n-q)/n);
  for(let u=0;u<=x.unknown;u++)assert.ok((p+u)/n>=x.range[0]-1e-12&&(p+u)/n<=x.range[1]+1e-12);
 }
 binaryConfigs++;
}
assert.throws(()=>binaryRange({eligible:2,positive:1,negative:2}));
let pairedConfigs=0;
for(let n=1;n<=20;n++)for(let a=0;a<=n;a++)for(let b=0;b<=n;b++){
 const x=pairedMarginalBounds({n,a,b}),feasible=[];
 for(let joint=0;joint<=n;joint++){
  const cells=[joint,a-joint,b-joint,n-a-b+joint];
  if(cells.every(v=>v>=0))feasible.push({joint,discordant:a+b-2*joint});
 }
 assert.deepEqual(x.bothPositive,[Math.min(...feasible.map(v=>v.joint)),Math.max(...feasible.map(v=>v.joint))]);
 assert.deepEqual(x.discordant,[Math.min(...feasible.map(v=>v.discordant)),Math.max(...feasible.map(v=>v.discordant))]);
 near(x.riskDifference,(b-a)/n);
 pairedConfigs++;
}
assert.throws(()=>pairedMarginalBounds({n:3,a:4,b:1}));
assert.deepEqual(difference([1,3],[2,4]),[-1,3]);
const signature=Object.fromEntries(signatureFields.map(k=>[k,"fictional-"+k]));
const a={id:"a",family:"f",system:"s",source:"fictional",testDate:"abstract-date",evidenceLevel:"benchmark",exactVersion:"v1",configuration:"c1",signature,contamination:"reported",independentReference:true};
const b={...a,id:"b",exactVersion:"v2",configuration:"c2"};
assert.equal(compareEligibility(a,b).structurallyComparable,true);
assert.equal(compareEligibility(a,b).causalEffectEstablished,false);
assert.equal(compareEligibility(a,b).clinicalAuthorization,false);
for(const k of signatureFields){
 const changed={...b,signature:{...signature,[k]:"different"}};
 const missing={...b,signature:{...signature,[k]:null}};
 assert.equal(compareEligibility(a,changed).structurallyComparable,false);
 assert.ok(compareEligibility(a,changed).mismatch.includes(k));
 assert.equal(compareEligibility(a,missing).structurallyComparable,false);
 assert.ok(compareEligibility(a,missing).unknown.includes(k));
}
for(const changed of [{...b,exactVersion:null},{...b,configuration:null},{...b,contamination:"unknown"},{...b,independentReference:false},{...b,evidenceLevel:"clinical"}])assert.equal(compareEligibility(a,changed).structurallyComparable,false);
assert.throws(()=>compareEligibility(a,a));
const cases=Array.from({length:12},(_,i)=>({id:"case-"+i,panel:i<6?"frozen":"fresh",group:i%2?"g1":"g2"}));
const attempts=cases.slice(0,10).map((c,i)=>({id:"attempt-"+i,caseId:c.id,configuration:"v1",status:i%3===0?"refused":"answered",adjudication:i%3===0?"unknown":i%2?"correct":"incorrect",harm:i%3===0?"unknown":"not-harmful"}));
const groups=panelCoverage(cases,attempts,"v1");
assert.equal(groups.length,4);
assert.equal(groups.reduce((a,g)=>a+g.eligible,0),12);
assert.equal(groups.reduce((a,g)=>a+g.notRun,0),2);
assert.equal(groups.reduce((a,g)=>a+g.refused,0),4);
for(const g of groups){
 assert.equal(g.eligible,g.answered+g.refused+g.failed+g.notRun);
 assert.ok(g.correct+g.incorrect<=g.answered);
 assert.equal(g.actualClinicalOutcome,null);
}
assert.throws(()=>panelCoverage(cases,[...attempts,{...attempts[0],id:"retry"}],"v1"));
assert.throws(()=>panelCoverage(cases,[{...attempts[0],adjudication:"correct"}],"v1"));
const masai=screeningArithmetic();
assert.equal(masai.randomized,105934);
assert.equal(masai.analyzed,105915);
assert.equal(masai.intervention.excluded+masai.control.excluded,19);
near(masai.readReduction,1-61248/109692);
assert.equal(Math.round(masai.readReduction*1000)/10,44.2);
assert.equal(masai.clinicalMortalityEffect,null);
assert.equal(masai.actualCashSaved,null);
assert.equal(masai.sameTrialFamily,true);
console.log(JSON.stringify({scoreConfigs,binaryConfigs,pairedConfigs,signatureFields:signatureFields.length}));
