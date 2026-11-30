import {readFileSync} from "node:fs";
import {run,grid,csv,verify} from "./model.mjs";
const c=JSON.parse(readFileSync(new URL("./inputs.json",import.meta.url),"utf8"));
const mode=process.argv[2]||"summary";
if(mode==="verify")console.log(verify(c));
else if(mode==="sensitivity")process.stdout.write(csv(grid(c).rows));
else if(["summary","trajectories","cohorts"].includes(mode)){const runs=c.scenarios.map(s=>run(c,s));process.stdout.write(csv(mode==="summary"?runs.map(x=>x.summary):runs.flatMap(x=>x[mode==="cohorts"?"cohorts":"rows"])))}
else throw Error("unknown mode");
