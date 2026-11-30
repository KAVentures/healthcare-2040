import {readFileSync} from "node:fs";
import {simulate,summarize,grid,csv,verify} from "./model.mjs";
const c=JSON.parse(readFileSync(new URL("./inputs.json",import.meta.url),"utf8"));
const mode=process.argv[2]||"summary";
if(mode==="verify")console.log(JSON.stringify({checks:verify(c)}));
else if(mode==="sensitivity")process.stdout.write(csv(grid(c)));
else if(mode==="weekly"||mode==="summary"){
  const runs=c.scenarios.map(s=>simulate(c,s));
  process.stdout.write(csv(mode==="weekly"?runs.flat():runs.map(summarize)));
}else throw Error("Unknown mode");
