import {readFileSync} from "node:fs";
import {trialArithmetic,economicArithmetic,sensitivityGrid,bridgeGrid} from "./arithmetic.mjs";
import {baseContext,evaluatePlans,gridSummary} from "./sequencing.mjs";
const data=JSON.parse(readFileSync(new URL("./extraction.json",import.meta.url),"utf8"));
const mode=process.argv[2]??"summary";
if(mode==="sensitivity")console.log(JSON.stringify(sensitivityGrid(data),null,2));
else if(mode==="bridge")console.log(JSON.stringify(bridgeGrid(data),null,2));
else if(mode==="plans")console.log(JSON.stringify(evaluatePlans(baseContext()),null,2));
else if(mode==="check"||mode==="summary"){
 const out={trial:trialArithmetic(data),economic:economicArithmetic(data),sensitivity:sensitivityGrid(data).length,bridge:bridgeGrid(data).length,basePlans:evaluatePlans(baseContext()),grid:gridSummary()};
 if(mode==="summary")console.log(JSON.stringify(out,null,2));
 else{
  const committed=JSON.parse(readFileSync(new URL("./derived.json",import.meta.url),"utf8"));
  if(JSON.stringify(committed)!==JSON.stringify(out))throw Error("derived output stale");
  console.log("Derived evidence and fictional queue output match.");
 }
}else throw Error("usage: cli.mjs [summary|check|sensitivity|bridge|plans]");
