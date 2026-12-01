import {readFileSync} from "node:fs";
import {evaluate} from "./model.mjs";
import {fixture} from "./fixture.mjs";
const args=process.argv.slice(2),mode=args.shift()||"example";
const {plan,records}=fixture();
const read=p=>JSON.parse(readFileSync(p,"utf8"));
function compact(report){
 return {split:report.split,finalCutoff:report.finalCutoff,trainingEpisodes:report.trainingEpisodes,holdoutEpisodes:report.holdoutEpisodes,
 results:report.results.map(x=>({pair:x.pair,threshold:x.threshold,training:x.training.overall,holdout:x.holdout.overall,pooled:x.pooled,byDay:x.byDay})),
 trainingCapacity:report.trainingCapacity,finalCapacity:report.finalCapacity};
}
if(mode==="example")console.log(JSON.stringify(evaluate(plan,records),null,2));
else if(mode==="verify"){
 if(JSON.stringify(compact(evaluate(plan,records)))!==JSON.stringify(read(new URL("./example-summary.json",import.meta.url))))throw Error("Stale summary");
 console.log("Exact fictional calibration summary reproduced.");
}else if(mode==="report"){
 if(args.length!==2)throw Error("Usage: report PLAN.json RECORDS.json");
 console.log(JSON.stringify(evaluate(read(args[0]),read(args[1])),null,2));
}else throw Error("Expected example, verify or report");
