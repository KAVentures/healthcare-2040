import {readFileSync} from "node:fs";
import {run,summary,grid,csv,verify} from "./model.mjs";
const c=JSON.parse(readFileSync(new URL("./inputs.json",import.meta.url),"utf8"));
const mode=process.argv[2]||"summary";
if(mode==="verify")console.log(verify(c));
else if(mode==="sensitivity")process.stdout.write(csv(grid(c).rows));
else if(mode==="summary"||mode==="trajectories"){const r=c.scenarios.map(s=>run(c,s));process.stdout.write(csv(mode==="summary"?r.map(summary):r.flatMap(x=>x.rows)))}
else throw Error("unknown mode");
