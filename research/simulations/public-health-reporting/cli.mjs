import {readFileSync} from "node:fs";
import {run,summarize,grid,csv,verify} from "./model.mjs";
const c=JSON.parse(readFileSync(new URL("./inputs.json",import.meta.url),"utf8"));
const mode=process.argv[2]||"summary";
if(mode==="verify")console.log(verify(c.baseline));
else if(mode==="sensitivity")process.stdout.write(csv(grid(c.baseline).rows));
else if(["summary","vintages"].includes(mode)){const runs=c.scenarios.map(run);process.stdout.write(csv(mode==="summary"?runs.flatMap(x=>summarize(x.rows)):runs.flatMap(x=>x.rows)))}
else throw Error("Unknown mode");
