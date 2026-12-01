import {demands,policies,contexts,config,run,partition,selfTest,summaryFields,traceFields,comparisonFields} from "./model.mjs";
import {readFileSync} from "node:fs";
const cmd=process.argv[2]??"verify";
if(cmd==="verify"){
 let checks=selfTest(),runs=0,periods=0,comparisons=0;
 const read=p=>readFileSync(new URL(p,import.meta.url),"utf8");
 for(const d of demands){const p=partition(d);checks+=p.checks;runs+=p.runs;periods+=p.periods;comparisons+=p.ncomparisons;
 for(let i=0;i<3;i++)if(read("./data/"+d+"-comparison-"+(i+1)+".csv")!==p.sampleCsvs[i])throw Error("comparison mismatch "+d+"/"+i);
 for(const [k,v] of [["aggregate",p.aggregateCsv],["selected",p.selectedCsv]])if(read("./data/"+d+"-"+k+".csv")!==v)throw Error("dataset mismatch "+d+"/"+k);
 }
 if(runs!==209952||periods!==26873856||comparisons!==183708)throw Error("grid cardinality");
 console.log(JSON.stringify({checks,runs,periods,comparisons,csvFiles:20}));
}else if(["summary","trace","comparison","selected","aggregate"].includes(cmd)){
 const d=process.argv[3];if(!demands.includes(d))throw Error("provide demand "+demands.join(", "));
 if(["selected","aggregate"].includes(cmd)){const p=partition(d);process.stdout.write(p[cmd+"Csv"]);}
 else{
 const header=cmd==="summary"?["config",...summaryFields]:cmd==="trace"?traceFields:comparisonFields;
 process.stdout.write(header.join(",")+"\n");
 const lines=[];const emit=r=>{lines.push(r.join(","));if(lines.length>=512){process.stdout.write(lines.join("\n")+"\n");lines.length=0;}};
 const opt=cmd==="summary"?{onSummary:emit}:cmd==="trace"?{onTrace:emit}:{onComparison:emit};
 partition(d,opt);if(lines.length)process.stdout.write(lines.join("\n")+"\n");
 }
}else if(cmd==="case"){
 const c=[...contexts()].find(x=>x.id===process.argv[3]),p=process.argv[4];if(!c||!policies.includes(p))throw Error("provide context and policy");
 const rows=[],x=run(config(c,p),r=>rows.push(r));console.log(JSON.stringify({summary:x,traceFields,rows},null,2));
}else throw Error("commands: verify, summary DEMAND, trace DEMAND, comparison DEMAND, selected DEMAND, aggregate DEMAND, case CONTEXT POLICY");
