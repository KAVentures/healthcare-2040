import {readFileSync,writeFileSync} from "node:fs";
const read=name=>JSON.parse(readFileSync(new URL(name,import.meta.url),"utf8"));
const ref=read("reference.json"),byDelay={},totals={},byRole=Array.from({length:4},()=>({}));
for(const d of [1,3,7,14]){
 const r=read("summary-delay-"+d+".json");byDelay[d]=r.counts;
 for(const [k,v] of Object.entries(r.counts))totals[k]=k.startsWith("max")?Math.max(totals[k]||0,v):(totals[k]||0)+v;
 r.by.forEach((v,i)=>{for(const [k,n] of Object.entries(v))byRole[i][k]=k.startsWith("max")?Math.max(byRole[i][k]||0,n):(byRole[i][k]||0)+n;});
}
if(totals.decisions!==2359296||totals.financialInformation!==132||totals.financialTwoRetains!==147456||totals.pooledGap!==2704)throw Error("aggregate mismatch");
writeFileSync(new URL("./summary.json",import.meta.url),JSON.stringify({ref,totals,byRole,byDelay},null,2)+"\n");
console.log(JSON.stringify({ref,totals,byRole},null,2));
