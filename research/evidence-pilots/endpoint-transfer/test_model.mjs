import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {bounds,contrast,summarize,sensitivity} from "./model.mjs";
const data=JSON.parse(readFileSync(new URL("./extraction.json",import.meta.url),"utf8"));
const saved=JSON.parse(readFileSync(new URL("./derived.json",import.meta.url),"utf8"));
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10);
const ev=summarize(data);
near(ev.prescreen.abstractDifferencePP,5.4);
near(ev.prescreen.resultsDifferencePP,4.6);
assert.equal(ev.prescreen.abstractResultsDisagree,true);
near(ev.prescreen.reportedTimeDifferenceMinutes,-0.4);
assert.equal(ev.prescreen.actualEnrollment,null);
assert.equal(ev.linkHF.randomized,176);
assert.equal(ev.linkHF.analyzed,171);
near(ev.linkHF.rawHospitalizationDifference,13/80-17/91);
near(ev.linkHF.conditionalAssignedHospitalizationDifference[0],13/85-17/91);
near(ev.linkHF.conditionalAssignedHospitalizationDifference[1],18/85-17/91);
near(ev.linkHF.communicatedFraction,108/206);
near(ev.linkHF.contactedFractionOfCommunicated,92/108);
near(ev.linkHF.contactedFractionOfGenerated,92/206);
near(ev.linkHF.withinOneDayFractionOfCommunicated,70/108);
assert.equal(ev.linkHF.actualAppropriateAction,null);
assert.equal(ev.linkHF.clinicalSuperiorityEstablished,false);
assert.equal(ev.timHF.extensionEntrants,1344);
assert.equal(ev.timHF.extensionNotEntered,194);
near(ev.timHF.extensionDifferencePP,-0.69);
near(ev.timHF.combinedDifferencePP,-2.5);
near(ev.outreach.month3DifferencePP,8.4);
near(ev.outreach.month6DifferencePP,9.2);
assert.equal(ev.outreach.exactOutcomeDenominators,null);
assert.equal(ev.pooledEffect,null);
assert.throws(()=>bounds(1,1,1));
assert.throws(()=>contrast(bounds(0,0,0),bounds(1,1,0)));
assert.throws(()=>summarize({...data,pooledEffect:1}));
assert.throws(()=>summarize({...data,linkHF:{...data.linkHF,notifications:{...data.linkHF.notifications,suppressed:0}}}));
let cases=0;
for(let n=0;n<=20;n++)for(let y=0;y<=n;y++)for(let q=0;q<=n-y;q++){
 const a=bounds(n,y,q);
 assert.equal(a.unknown,n-y-q);
 if(!n)assert.equal(a.range,null);
 else{
  near(a.range[0],y/n);near(a.range[1],(n-q)/n);
  for(let u=0;u<=a.unknown;u++)assert.ok((y+u)/n>=a.range[0]-1e-12&&(y+u)/n<=a.range[1]+1e-12);
 }
 cases++;
}
const rows=sensitivity();
assert.equal(rows.length,243);
for(const x of rows){
 assert.equal(x.synthetic,true);
 assert.ok(x.range[0]<=x.range[1]);
 assert.ok(x.range[0]>=-1&&x.range[1]<=1);
 if(x.missingA===0&&x.missingB===0){near(x.range[0],x.observedDifference);near(x.range[1],x.observedDifference);}
 const reverse=rows.find(y=>y.n===x.n&&y.a===x.b&&y.b===x.a&&y.missingA===x.missingB&&y.missingB===x.missingA);
 near(reverse.range[0],-x.range[1]);near(reverse.range[1],-x.range[0]);
}
const signCounts=Object.fromEntries(["positive","negative","unresolved"].map(k=>[k,rows.filter(x=>x.sign===k).length]));
assert.deepEqual({evidence:ev,sensitivity:{contexts:rows.length,signCounts,rows}},saved);
console.log(JSON.stringify({cases,contexts:rows.length,signCounts}));
