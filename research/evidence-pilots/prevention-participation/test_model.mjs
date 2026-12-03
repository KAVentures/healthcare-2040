import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {roundedCounts,binaryBounds,reconstructArm,missingAllocationBounds,preferenceBounds,validate,summarize} from "./model.mjs";
import {validateContext,makeContext,simulate,report,contexts,policies,gridSummary} from "./choice-capacity.mjs";
const load=name=>JSON.parse(readFileSync(new URL(name,import.meta.url),"utf8"));
const data=load("./extraction.json"),saved=load("./derived.json");
const clone=x=>JSON.parse(JSON.stringify(x));
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10);
const evidence=summarize(data);
assert.equal(evidence.randomized,368);
assert.equal(evidence.missingAllocation.allocations.length,56);
assert.deepEqual(evidence.arms.map(x=>x.reconstruction.solutions),[[{stageN:[12,54,117],stageAchieved:[3,12,43]}],[{stageN:[32,60,93],stageAchieved:[9,17,33]}]]);
near(evidence.initiationDifference,171/183-153/185);
near(evidence.compositeDifference,58/183-59/185);
near(evidence.missingAllocation.range[0],58/183-114/185);
near(evidence.missingAllocation.range[1],113/183-59/185);
assert.deepEqual(evidence.preference.map(x=>x.possibleOtherPreferredCounts),[[66],[41]]);
assert.equal(evidence.engagement.displayedHistogramTotal,151);
assert.equal(evidence.actualDiabetesIncidenceEffect,null);
assert.equal(evidence.clinicalAuthorization,false);
assert.throws(()=>validate({...data,family:{trial:"other"}}));
assert.throws(()=>validate({...data,primary:{...data.primary,randomized:1}}));
assert.throws(()=>validate({...data,primary:{...data.primary,actualCashSaved:0}}));
assert.throws(()=>roundedCounts(0,20));
assert.throws(()=>binaryBounds(1,1,1));
assert.throws(()=>missingAllocationBounds({n:1,achieved:1},{n:1,achieved:1},1));
let binaryCases=0,allocationCases=0;
for(let n=0;n<=20;n++)for(let a=0;a<=n;a++)for(let b=0;b<=n-a;b++){
 const z=binaryBounds(n,a,b);
 assert.equal(z.unknown,n-a-b);
 if(n===0)assert.equal(z.range,null);
 else{
  near(z.range[0],a/n);near(z.range[1],(n-b)/n);
  for(let u=0;u<=z.unknown;u++)assert.ok((a+u)/n>=z.range[0]-1e-12&&(a+u)/n<=z.range[1]+1e-12);
 }
 binaryCases++;
}
for(let n=1;n<=6;n++)for(let m=1;m<=6;m++)for(let a=0;a<=n;a++)for(let b=0;b<=m;b++)for(let missing=0;missing<=n+m-a-b;missing++){
 const z=missingAllocationBounds({n,achieved:a},{n:m,achieved:b},missing),oracle=[];
 for(let ma=0;ma<=n-a;ma++)for(let mb=0;mb<=m-b;mb++)if(ma+mb===missing)
 for(let xa=0;xa<=ma;xa++)for(let xb=0;xb<=mb;xb++)oracle.push((a+xa)/n-(b+xb)/m);
 near(z.range[0],Math.min(...oracle));near(z.range[1],Math.max(...oracle));allocationCases++;
}
const base=makeContext();
assert.throws(()=>validateContext({...base,synthetic:false}));
assert.throws(()=>validateContext({...base,cohort:[...base.cohort,base.cohort[0]]}));
assert.throws(()=>validateContext({...base,capacity:{...base.capacity,human:-1}}));
assert.throws(()=>validateContext({...base,cohort:[{...base.cohort[0],acceptedRoutes:["unsupported"]}]}));
let runs=0,periods=0,cutoffs=0;
for(const c of contexts()){
 const outcomes=[];
 for(const policy of policies){
  const cfg={...c,policy},run=simulate(cfg);
  for(const period of run.periods){
   periods++;
   assert.equal(Object.values(period.counts).reduce((a,b)=>a+b,0),period.eligible);
   for(const [k,q] of Object.entries(period.resource)){
    assert.equal(q.capacity,q.ordinary+q.used+q.remaining);
    assert.equal(cfg.ordinaryDemand[k],q.ordinary+q.unmetOrdinary);
    assert.ok(q.remaining>=0);
   }
  }
  for(const x of run.rows){
   if(x.started!==null){
    assert.ok(x.entry.acceptedRoutes.includes(x.route));
    assert.ok(x.entry.reachable);
    assert.ok(x.offeredAt<x.started);
    if(x.route==="digital")assert.ok(x.entry.digitalAccess||x.navigationReceived);
    if(policy==="human-only")assert.equal(x.route,"human");
    if(policy==="digital-only")assert.equal(x.route,"digital");
   }
   if(x.finished!==null)assert.equal(x.work,x.entry.workRequired);
   if(x.navigationReceived)assert.equal(policy,"parallel-with-navigation");
   if(x.referenceAt!==null)assert.equal(x.referenceRecorded,x.referenceAt+cfg.recordLag);
   if(x.state==="declined")assert.equal(x.entry.acceptedRoutes.length,0);
  }
  for(const cutoff of [0,4,8,11]){
   const z=report(run,cutoff,4);
   for(const g of z.groups){
    assert.equal(g.eligible,g.mature+g.pending);
    assert.equal(g.mature,g.knownPositive+g.knownNegative+g.unknown);
    assert.ok(g.finished<=g.started&&g.started<=g.offered&&g.offered<=g.eligible);
    assert.ok(g.timelyFinished<=g.timelyStarted&&g.timelyStarted<=g.mature);
    assert.equal(g.routeStarts.human+g.routeStarts.digital,g.started);
    if(g.independentEndpointRange)assert.ok(g.independentEndpointRange[0]<=g.independentEndpointRange[1]);
   }
   cutoffs++;
  }
  outcomes.push(report(run,11,4).groups[0]);runs++;
 }
 for(const x of outcomes)assert.deepEqual([x.knownPositive,x.knownNegative,x.unknown],[outcomes[0].knownPositive,outcomes[0].knownNegative,outcomes[0].unknown]);
}
assert.equal(runs,1024);assert.equal(periods,12288);
const grid=gridSummary();
assert.equal(grid.navigationComparedWithParallel.better+grid.navigationComparedWithParallel.equal+grid.navigationComparedWithParallel.worse,256);
assert.deepEqual({evidence,example:report(simulate(base),11,4),grid},saved);
console.log(JSON.stringify({binaryCases,allocationCases,runs,periods,cutoffs}));
