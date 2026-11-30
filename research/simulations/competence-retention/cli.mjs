import {readFileSync} from "node:fs";
import {run,summarize,grid,inverse,csv,verify} from "./model.mjs";
const c=JSON.parse(readFileSync(new URL("./inputs.json",import.meta.url),"utf8"));
const mode=process.argv[2]||"summary";
if(mode==="verify")console.log(JSON.stringify({assertions:verify(c)}));
else if(mode==="sensitivity")process.stdout.write(csv(grid(c)));
else if(mode==="inverse")process.stdout.write(csv(inverse(c)));
else if(mode==="summary"||mode==="trajectories"){
 const rows=c.scenarios.map(s=>run(c,s));
 process.stdout.write(csv(mode==="summary"?rows.map(summarize):rows.flat()));
}else throw Error("Unknown mode");
