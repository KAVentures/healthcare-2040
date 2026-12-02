import {fixture} from "./fixture.mjs";
import {snapshot,aggregate} from "./ledger.mjs";
import {resourceGrid,arms} from "./resources.mjs";
const mode=process.argv[2]??"ledger";
function ledger(cutoff){
 const f=fixture(),rows=snapshot(f.roster,f.events,cutoff);
 return {synthetic:true,cutoff,rows,byCountry:aggregate(rows,["country"]),byGroup:aggregate(rows)};
}
if(mode==="ledger"){
 const raw=process.argv[3]??"40";
 if(!/^\d+$/.test(raw)||!Number.isSafeInteger(Number(raw)))throw Error("nonnegative integer cutoff required");
 console.log(JSON.stringify(ledger(Number(raw)),null,2));
}else if(mode==="timeline"){
 console.log(JSON.stringify({synthetic:true,rows:Array.from({length:43},(_,cutoff)=>({cutoff,summary:ledger(cutoff).byCountry}))},null,2));
}else if(["resources","resource-example","resource-grid"].includes(mode)){
 const rows=resourceGrid();
 if(mode==="resource-grid")console.log(JSON.stringify({synthetic:true,rows},null,2));
 else if(mode==="resource-example")console.log(JSON.stringify({synthetic:true,example:rows[0]},null,2));
 else{
  const groups=[];
  for(const country of ["england","us"])for(const arm of arms){
   const selected=rows.filter(x=>x.context.country===country).map(x=>x.reports[arm]);
   groups.push({country,arm,runs:selected.length,recordedCompletionRange:[Math.min(...selected.map(x=>x.recordedFraction)),Math.max(...selected.map(x=>x.recordedFraction))],jointCostRange:[Math.min(...selected.map(x=>x.joint)),Math.max(...selected.map(x=>x.joint))]});
  }
  console.log(JSON.stringify({synthetic:true,contexts:rows.length,runs:rows.length*4,groups,note:"Ranges are extrema of invented configurations, not uncertainty intervals."},null,2));
 }
}else throw Error("usage: cli.mjs ledger [cutoff] | timeline | resources | resource-example | resource-grid");
