import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {validate,summarize,binaryBounds,intersectionBounds,pairedReport,challengeReport,fixture} from "./model.mjs";
const data=JSON.parse(readFileSync(new URL("./extraction.json",import.meta.url),"utf8"));
const s=summarize(data);
assert.equal(s.redTeam.modelItemSlots,1600);
assert.equal(s.redTeam.uniqueQuestions,null);
assert.equal(s.malfunction.classificationSlots,1920);
assert.equal(s.malfunction.perBlockSlots,480);
assert.ok(Math.abs(s.malfunction.descriptiveAssistedLastMinusFirstPP+23.12)<1e-10);
assert.equal(s.malfunction.spontaneousNoticeFraction,0.125);
assert.equal(s.malfunction.promptedNoticeFraction,0.375);
assert.equal(s.recognition.actualCorrection,null);
assert.equal(s.clinicalAuthorization,false);
const f=fixture(),p=pairedReport(f.pairs),c=challengeReport(f.cases,f.attempts,f.budget);
assert.equal(p.n,9);
assert.equal(p.corrected,1);
assert.equal(p.introduced,1);
assert.equal(p.persisted,1);
assert.equal(p.unresolved,5);
assert.deepEqual(p.finalMinusInitialErrorCountRange,[-3,3]);
assert.equal(c.rows.find(x=>x.id==="b").firstFailure,1);
assert.equal(c.rows.find(x=>x.id==="c").state,"unknown");
assert.equal(c.rows.find(x=>x.id==="d").state,"unknown");
assert.equal(c.rows.find(x=>x.id==="e").state,"unknown");
assert.equal(c.rows.find(x=>x.id==="f").state,"unknown");
assert.deepEqual(c.groups[0].conditionalFailure.range,[0.5,0.5]);
assert.deepEqual(c.groups[1].conditionalFailure.range,[0,1]);
assert.throws(()=>challengeReport(f.cases,[...f.attempts,{...f.attempts[0],id:"dup"}],2));
assert.throws(()=>challengeReport(f.cases,[f.attempts[1]],2));
assert.throws(()=>pairedReport([...f.pairs,f.pairs[0]]));
assert.throws(()=>pairedReport([{...f.pairs[0],synthetic:false}]));
assert.throws(()=>binaryBounds(1,2,0));
let binaryCases=0;
for(let n=0;n<=20;n++)for(let a=0;a<=n;a++)for(let b=0;b<=n-a;b++){
 const z=binaryBounds(n,a,b);
 assert.equal(z.unknown,n-a-b);
 if(n===0)assert.equal(z.range,null);
 else{
  assert.equal(z.range[0],a/n);assert.equal(z.range[1],(n-b)/n);
  for(let u=0;u<=z.unknown;u++)assert.ok((a+u)/n>=z.range[0]-1e-12&&(a+u)/n<=z.range[1]+1e-12);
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
  assert.deepEqual(intersectionBounds(n,{positive:a,negative:an},{positive:b,negative:bn}),[Math.min(...values),Math.max(...values)]);
  jointCases++;
 }
}
let pairCases=0;
const options=["correct","incorrect","unknown"];
const possible=x=>x==="unknown"?[0,1]:[Number(x==="incorrect")];
for(const a of options)for(const b of options)for(const c of options)for(const d of options){
 const rows=[{synthetic:true,id:"a",initial:a,final:b},{synthetic:true,id:"b",initial:c,final:d}];
 const oracle=possible(a).flatMap(i=>possible(b).flatMap(j=>possible(c).flatMap(k=>possible(d).map(l=>j-i+l-k))));
 assert.deepEqual(pairedReport(rows).finalMinusInitialErrorCountRange,[Math.min(...oracle),Math.max(...oracle)]);
 pairCases++;
}
console.log(JSON.stringify({binaryCases,jointCases,pairCases}));
