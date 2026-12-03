import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {bounds,riskDifference,jointBounds,marginReadout,evidenceSummary,reportEpisodes,fixture,baseContext,simulate,serviceReport,contextGrid,compareGrid,gridSummary} from "./model.mjs";
const data=JSON.parse(readFileSync(new URL("./extraction.json",import.meta.url),"utf8"));
const committed=JSON.parse(readFileSync(new URL("./derived.json",import.meta.url),"utf8"));
const saved=readFileSync(new URL("./contexts.jsonl",import.meta.url),"utf8").trim().split("\n").map(x=>JSON.parse(x));
const near=(a,b)=>assert.ok(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-10);
const ev=evidenceSummary(data);
assert.equal(ev.cambodia.enrolled,4752);
near(ev.cambodia.crudeDifferencePP,-4.4);
assert.equal(ev.cambodia.armRecovery,null);
assert.equal(ev.rwanda.excludedFromPPDay0,14246);
near(ev.rwanda.ppDay0Fraction,33576/47822);
assert.equal(ev.rwanda.comparisons.filter(x=>x.failure.upperBelowMargin).length,4);
assert.equal(ev.rwanda.comparisons.filter(x=>x.failure.intervalExcludesOneOnHigherSide).length,2);
assert.deepEqual(ev.rwanda.lowerBoundDiscrepancy,[-52.5,-52.2]);
assert.equal(ev.rwanda.severeOutcome.value,1.88);
assert.equal(ev.tanzania.included,44306);
assert.equal(ev.tanzania.ppPrescribing,33586);
assert.equal(ev.tanzania.ittPrescribing,40469);
near(ev.tanzania.crudeDifferencePP,-46.9);
assert.equal(ev.resistanceOutcome,null);
assert.equal(ev.clinicalAuthorization,false);
assert.throws(()=>marginReadout({scale:"OR",value:1,ci:[0.8,1.2]},1.3));
assert.equal(marginReadout({scale:"RR",value:1.1,ci:[1.01,1.3]},1.3).upperBelowMargin,false);
assert.equal(marginReadout({scale:"RR",value:1.1,ci:[1.01,1.29]},1.3).intervalExcludesOneOnHigherSide,true);
const f=fixture(),report=reportEpisodes(f);
assert.deepEqual(report.jointAppropriateAndRecovered.range,[0.25,0.625]);
assert.deepEqual(report.marginalJointCountBounds,[0,6]);
assert.deepEqual(report.completedAmongKnownReferrals.range,[0.5,0.75]);
assert.throws(()=>reportEpisodes([...f,f[0]]));
assert.throws(()=>reportEpisodes([{...f[0],prescribed:"no"}]));
assert.throws(()=>reportEpisodes([{...f[0],receivingCompleted:"yes"}]));
assert.throws(()=>reportEpisodes([{...f[0],synthetic:false}]));
let binaryCases=0;
for(let n=0;n<=20;n++)for(let p=0;p<=n;p++)for(let q=0;q<=n-p;q++){
 const x=bounds(n,p,q);
 assert.equal(x.unknown,n-p-q);
 if(n===0)assert.equal(x.range,null);
 else{
  near(x.range[0],p/n);near(x.range[1],(n-q)/n);
  for(let u=0;u<=x.unknown;u++)assert.ok((p+u)/n>=x.range[0]-1e-12&&(p+u)/n<=x.range[1]+1e-12);
 }
 binaryCases++;
}
const pop=x=>{let n=0;while(x){n+=x&1;x>>=1}return n};
let jointCases=0;
for(let n=0;n<=5;n++){
 const masks=Array.from({length:1<<n},(_,i)=>i);
 for(let a=0;a<=n;a++)for(let an=0;an<=n-a;an++)for(let b=0;b<=n;b++)for(let bn=0;bn<=n-b;bn++){
  const xs=masks.filter(x=>pop(x)>=a&&pop(x)<=n-an),ys=masks.filter(x=>pop(x)>=b&&pop(x)<=n-bn);
  const values=xs.flatMap(x=>ys.map(y=>pop(x&y)));
  assert.deepEqual(jointBounds(n,bounds(n,a,an),bounds(n,b,bn)),[Math.min(...values),Math.max(...values)]);
  jointCases++;
 }
}
assert.deepEqual(riskDifference(bounds(4,1,1),bounds(4,2,1)),[-0.25,0.5]);
assert.throws(()=>bounds(1,1,1));
assert.throws(()=>jointBounds(2,bounds(2,1,0),bounds(3,1,0)));
assert.throws(()=>simulate({...baseContext(),synthetic:false},"ordinary"));
assert.throws(()=>simulate({...baseContext(),needReferral:100},"ordinary"));
assert.throws(()=>simulate(baseContext(),"invalid"));
let runs=0,periods=0,readouts=0;
const plans=["ordinary","assessment-only","diagnostic-package","full-pathway"];
for(const c of contextGrid())for(const plan of plans){
 const run=simulate(c,plan);
 assert.equal(run.episodes.length,c.periods*c.arrivals);
 assert.equal(new Set(run.episodes.map(x=>x.id)).size,run.episodes.length);
 for(const p of run.periods){
  assert.equal(p.eligible,(p.period+1)*c.arrivals);
  assert.equal(Object.values(p.stages).reduce((a,b)=>a+b,0),p.eligible);
  for(const k of Object.keys(p.cap)){
   assert.equal(p.cap[k],p.reserved[k]+p.used[k]+p.idle[k]);
   assert.equal(p.reserved[k]+p.unmet[k],c.ordinary);
   assert.ok(p.idle[k]>=0);
  }
  periods++;
 }
 for(const x of run.episodes){
  if(x.assessment!==null)assert.ok(x.assessment>=x.opened);
  if(x.diagnostic!==null)assert.ok(x.assessment!==null&&x.diagnostic>x.assessment&&x.path!=="assessment-only");
  if(x.service!==null)assert.ok(x.diagnostic!==null&&x.service>x.diagnostic&&x.path!=="assessment-only");
  if(x.followup!==null){
   assert.ok(x.assessment!==null&&x.followup>x.assessment);
   if(x.path!=="assessment-only")assert.ok(x.service!==null&&x.followup>x.service);
   assert.equal(x.recorded,x.followup+c.recordLag);
  }else assert.equal(x.recorded,null);
 }
 for(let t=0;t<c.periods;t++){
  const z=serviceReport(run,t,4);
  const eligible=run.episodes.filter(x=>x.opened<=t),mature=eligible.filter(x=>x.opened+4<=t);
  const timely=mature.filter(x=>x.followup!==null&&x.followup<=x.opened+4);
  assert.equal(z.eligible,eligible.length);
  assert.equal(z.mature,mature.length);
  assert.equal(z.modeledTimely,timely.length);
  assert.equal(z.recordedTimely,timely.filter(x=>x.recorded<=t).length);
  assert.equal(z.groups.reduce((n,x)=>n+x.eligible,0),z.eligible);
  assert.equal(z.actualClinicalOutcome,null);
  assert.equal(z.clinicalAuthorization,false);
  readouts++;
 }
 runs++;
}
const grid=compareGrid();
assert.equal(grid.length,512);
assert.equal(runs,2048);
assert.equal(periods,24576);
assert.equal(readouts,24576);
assert.deepEqual(grid,saved);
assert.deepEqual({evidence:ev,fictionalEpisodes:report,grid:gridSummary(grid)},committed);
console.log(JSON.stringify({binaryCases,jointCases,runs,periods,readouts}));
