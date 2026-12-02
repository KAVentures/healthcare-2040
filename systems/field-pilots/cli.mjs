import {fixture} from "./fixture.mjs";
import {readiness,outcomeSnapshot,aggregate,comparison} from "./model.mjs";
const f=fixture(),mode=process.argv[2]??"snapshot";
const raw=process.argv[3]??"20";
if(!/^\d+$/.test(raw)||!Number.isSafeInteger(Number(raw)))throw Error("nonnegative integer cutoff required");
const cutoff=Number(raw);
function report(t){
 const outcomes=outcomeSnapshot(f.studies,f.roster,f.events,t);
 return {synthetic:true,cutoff:t,readiness:readiness(f.studies,f.evidence,t),outcomes,summary:aggregate(outcomes.rows)};
}
if(mode==="snapshot")console.log(JSON.stringify(report(cutoff),null,2));
else if(mode==="compare"){
 const rows=report(cutoff).outcomes.rows,comparisons=[];
 for(const a of f.studies)for(const b of f.studies)if(a.id!==b.id)comparisons.push({source:a.id,target:b.id,...comparison(f.studies,rows,a.id,b.id,"candidate")});
 console.log(JSON.stringify({synthetic:true,cutoff,comparisons},null,2));
}else if(mode==="timeline"){
 console.log(JSON.stringify({synthetic:true,rows:Array.from({length:41},(_,t)=>{const x=report(t);return {cutoff:t,readiness:x.readiness,summary:x.summary}})},null,2));
}else throw Error("usage: cli.mjs [snapshot|compare|timeline] [cutoff]");
