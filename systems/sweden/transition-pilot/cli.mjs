import {grid} from "./model.mjs";
const mode=process.argv[2]??"summary";
const rows=grid();
if(mode==="grid"){
 console.log(JSON.stringify({synthetic:true,rows},null,2));
}else if(mode==="example"){
 console.log(JSON.stringify({synthetic:true,example:rows[0]},null,2));
}else if(mode==="summary"){
 const arms=["ordinary","strengthened","candidate","combined"];
 const summaries=Object.fromEntries(arms.map(a=>[a,{runs:rows.length,recordedCompletionMin:Math.min(...rows.map(x=>x.reports[a].recordedFraction)),recordedCompletionMax:Math.max(...rows.map(x=>x.reports[a].recordedFraction)),jointCostMin:Math.min(...rows.map(x=>x.reports[a].joint)),jointCostMax:Math.max(...rows.map(x=>x.reports[a].joint))}]));
 console.log(JSON.stringify({synthetic:true,contexts:rows.length,runs:rows.length*4,summaries,note:"Extrema of invented scenarios, not empirical uncertainty intervals."},null,2));
}else throw Error("usage: cli.mjs [summary|example|grid]");
