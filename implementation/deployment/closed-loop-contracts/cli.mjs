import {contracts} from "./contracts.mjs";
import {fixture} from "./fixture.mjs";
import {snapshot} from "./model.mjs";
import {summarize,transitionBreakdown,compareArms} from "./metrics.mjs";
import {ascertain,syntheticGrid} from "./ascertainment.mjs";

const mode=process.argv[2]??"example";
function report(cutoff){
 const f=fixture(),cases=snapshot(contracts,f.roster,f.events,cutoff);
 return {synthetic:true,cutoff,cases,summary:summarize(cases,[]),byGroup:summarize(cases),stages:transitionBreakdown(cases),comparison:compareArms(cases,"usual-plus","candidate")};
}
function cutoffValue(raw){
 if(raw===undefined)return 40;
 if(!/^\d+$/.test(raw))throw new Error("nonnegative integer cutoff required");
 const value=Number(raw);
 if(!Number.isSafeInteger(value))throw new Error("invalid cutoff");
 return value;
}
if(mode==="example"){
 console.log(JSON.stringify(report(cutoffValue(process.argv[3])),null,2));
}else if(mode==="timeline"){
 const rows=[];
 for(let cutoff=0;cutoff<=42;cutoff++){
  const p=report(cutoff);
  rows.push({cutoff,summary:p.summary[0]});
 }
 console.log(JSON.stringify({synthetic:true,rows},null,2));
}else if(mode==="bounds"){
 const grid=syntheticGrid();
 const example=ascertain([
  {id:"flagged",flag:"flagged",population:30,reviewed:20,eligible:12,ineligible:6,completed:5,notCompleted:3,outcomeUnknown:4},
  {id:"unflagged",flag:"unflagged",population:60,reviewed:10,eligible:3,ineligible:7,completed:1,notCompleted:1,outcomeUnknown:1},
  {id:"unknown",flag:"flag-unknown",population:10,reviewed:2,eligible:1,ineligible:0,completed:0,notCompleted:0,outcomeUnknown:1}
 ]);
 console.log(JSON.stringify({synthetic:true,configurations:grid.length,example},null,2));
}else{
 throw new Error("usage: cli.mjs example [cutoff] | timeline | bounds");
}
