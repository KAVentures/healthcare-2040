import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {validateMatrix,validatePlan,validateRecords,classify,summarize} from "./model.mjs";
import {fixture} from "./fixture.mjs";
const matrix=JSON.parse(readFileSync(new URL("./matrix.json",import.meta.url),"utf8"));
const {plan,records}=fixture(matrix);
const copy=x=>JSON.parse(JSON.stringify(x));
assert.equal(validateMatrix(matrix).size,24);
assert.equal(plan.cohort.length,32);
const late=summarize(matrix,plan,records,50);
assert.equal(late.rosterSize,32);
assert.equal(late.overall.length,4);
assert(late.overall.every(x=>x.planned===192&&x.mature===192&&x.notDue===0));
assert(late.overall.some(x=>x.missing>0));
assert(late.overall.some(x=>x.disputed>0));
assert(late.overall.some(x=>x.criticalConcerns>0));
assert.equal(late.byRoleArm.length,32);
assert.equal(late.byItem.length,96);
assert.equal(late.paired.length,8);
const early=summarize(matrix,plan,records,12);
assert.equal(early.overall.find(x=>x.dimension==="retained").mature,0);
assert.equal(early.overall.find(x=>x.dimension==="retained").descriptiveDemonstrationBounds,null);
assert(early.paired.every(x=>x.bothMature===0));
for(let t=0;t<=50;t++){
 const v=summarize(matrix,plan,records,t);
 for(const a of v.overall){
  assert.equal(a.planned,a.mature+a.notDue);
  assert.equal(a.mature,a.missing+a.notAssessed+a.disputed+a.demonstrated+a.partial+a.notDemonstrated);
  assert.equal(a.recorded,a.criticalPresent+a.criticalDisputed+a.criticalAbsentOnly+a.criticalNotAssessed);
  assert.equal(a.recorded,a.singleCoder+a.multiCoder);
  if(a.descriptiveDemonstrationBounds){
   assert(a.descriptiveDemonstrationBounds.lower>=0);
   assert(a.descriptiveDemonstrationBounds.upper<=1);
   assert(a.descriptiveDemonstrationBounds.lower<=a.descriptiveDemonstrationBounds.upper);
  }else assert.equal(a.mature,0);
 }
 for(const q of v.paired){
  assert.equal(q.bothMature,q.bothResolved+q.unresolved);
  assert.equal(q.bothResolved,q.bothDemonstrated+q.assistedOnlyDemonstrated+q.retainedOnlyDemonstrated+q.neitherDemonstrated);
 }
 const past=copy(records);past.observations=past.observations.filter(o=>o.recordedAt<=t);
 assert.deepEqual(v,summarize(matrix,plan,past,t));
}
const reverse=copy(records);reverse.observations.reverse();
assert.deepEqual(summarize(matrix,plan,reverse,50),late);
const none=copy(records);none.observations=[];
const absent=summarize(matrix,plan,none,50);
assert(absent.overall.every(a=>a.missing===192&&a.descriptiveDemonstrationBounds.lower===0&&a.descriptiveDemonstrationBounds.upper===1));
assert(absent.paired.every(q=>q.bothResolved===0));
const rejectM=f=>{const x=copy(matrix);f(x);assert.throws(()=>validateMatrix(x))};
const rejectP=f=>{const x=copy(plan);f(x);assert.throws(()=>validatePlan(matrix,x))};
const rejectR=f=>{const x=copy(records);f(x);assert.throws(()=>validateRecords(matrix,plan,x))};
rejectM(x=>x.items.push(x.items[0]));
rejectM(x=>x.items[0].dimensions.recovery="");
rejectM(x=>x.items[0].role="unknown");
rejectM(x=>x.dimensions.pop());
rejectP(x=>x.cohort.push(x.cohort[0]));
rejectP(x=>x.cohort[0].items.push("RN01"));
rejectP(x=>x.cohort[0].arm="unknown");
rejectP(x=>x.matrixVersion="stale");
rejectP(x=>x.windows.retained.earliest=2);
rejectR(x=>x.observations.push(x.observations[0]));
rejectR(x=>x.observations[0].learner="unknown");
rejectR(x=>x.observations[0].item="RN01");
rejectR(x=>x.observations[0].observedAt=0);
rejectR(x=>x.observations[0].recordedAt=0);
rejectR(x=>x.observations.find(o=>o.dimension==="assisted").configuration=null);
rejectR(x=>x.observations.find(o=>o.dimension==="retained").configuration="unexpected");
rejectR(x=>x.observations[0].rating="certified");
rejectR(x=>{x.observations[0].rating="demonstrated";x.observations[0].critical="present"});
rejectR(x=>x.observations[0].learnerName="unexpected");
rejectR(x=>{const o=x.observations[0];x.observations.push({...o,id:"unique-id"});});
rejectR(x=>{const o=x.observations.find(o=>o.assessor==="coder-b");o.caseVersion="different-case";});
rejectR(x=>{const a=x.observations.find(o=>o.dimension==="assisted"&&x.observations.some(z=>z.learner===o.learner&&z.item===o.item&&z.dimension==="retained"));for(const z of x.observations.filter(z=>z.learner===a.learner&&z.item===a.item&&z.dimension==="retained"))z.caseVersion=a.caseVersion});
assert.throws(()=>summarize(matrix,plan,records,-1));
console.log("Role-specific competency accounting fixtures passed.");
