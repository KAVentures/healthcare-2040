import {readFileSync,writeFileSync} from "node:fs";
const read=name=>JSON.parse(readFileSync(new URL(name,import.meta.url),"utf8"));
const ref=read("reference.json"),counter=read("counterexample.json"),byDelay={},totals={},byFamily=Array.from({length:4},()=>({}));
for(const d of [1,3,7,14]){
 const r=read("summary-delay-"+d+".json");byDelay[d]=r.counts;
 for(const [k,v] of Object.entries(r.counts))totals[k]=k.startsWith("max")?Math.max(totals[k]||0,v):(totals[k]||0)+v;
 r.by.forEach((v,i)=>{for(const [k,n] of Object.entries(v))byFamily[i][k]=(byFamily[i][k]||0)+n;});
}
if(totals.onlineDecisions!==37748736||totals.disruptionSettings!==9437184||!counter.clairvoyant||counter.online)throw Error("aggregate mismatch");
writeFileSync(new URL("./summary.json",import.meta.url),JSON.stringify({ref,counter,totals,byFamily,byDelay},null,2)+"\n");
console.log(JSON.stringify({totals,byFamily},null,2));
