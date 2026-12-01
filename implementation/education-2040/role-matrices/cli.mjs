import {readFileSync} from "node:fs";
import {summarize} from "./model.mjs";
import {fixture} from "./fixture.mjs";
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),"utf8"));
const matrix=read("./matrix.json");
const mode=process.argv[2]||"example";
const {plan,records}=fixture(matrix);
function cutoff(v){if(v===undefined)return 50;const n=Number(v);if(!Number.isSafeInteger(n)||n<0)throw Error("Invalid cutoff");return n}
if(mode==="example")console.log(JSON.stringify(summarize(matrix,plan,records,cutoff(process.argv[3])),null,2));
else if(mode==="verify"){
 const snapshot=Object.fromEntries([12,25,50].map(t=>[String(t),compact(summarize(matrix,plan,records,t))]));
 if(JSON.stringify(snapshot)!==JSON.stringify(read("./example-summary.json")))throw Error("Stale summary");
 console.log("Exact fictional summary reproduced.");
}else if(mode==="report"){
 if(process.argv.length!==6)throw Error("Usage: report PLAN.json RECORDS.json CUTOFF");
 console.log(JSON.stringify(summarize(matrix,JSON.parse(readFileSync(process.argv[3],"utf8")),JSON.parse(readFileSync(process.argv[4],"utf8")),cutoff(process.argv[5])),null,2));
}else throw Error("Expected example, verify or report");
function compact(x){return {cutoff:x.cutoff,rosterSize:x.rosterSize,overall:x.overall,paired:x.paired,criticalConcernCells:x.criticalConcernQueue.length}}
