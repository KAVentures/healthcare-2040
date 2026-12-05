import {readFileSync,writeFileSync} from "node:fs";
const read=name=>JSON.parse(readFileSync(new URL(name,import.meta.url),"utf8"));
const ref=read("reference.json"),byDelay={},totals={},by=Array.from({length:4},()=>Array.from({length:4},()=>({})));
for(const d of [1,3,7,14]){
 const r=read("summary-delay-"+d+".json");byDelay[d]=r.counts;
 for(const [k,v] of Object.entries(r.counts))totals[k]=k.startsWith("max")?Math.max(totals[k]||0,v):(totals[k]||0)+v;
 r.by.forEach((a,i)=>a.forEach((v,j)=>{for(const [k,n] of Object.entries(v))by[i][j][k]=k.startsWith("max")?Math.max(by[i][j][k]||0,n):(by[i][j][k]||0)+n;}));
}
if(totals.decisions!==9437184||totals.calendarSettings!==2359296||totals.aggregateWitnessInvalid!==totals.strictPenalty+totals.tiedButInvalid)throw Error("aggregate mismatch");
writeFileSync(new URL("./summary.json",import.meta.url),JSON.stringify({ref,totals,by,byDelay},null,2)+"\n");
console.log(JSON.stringify({ref,totals},null,2));
