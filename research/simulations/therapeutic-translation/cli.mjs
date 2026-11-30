import {readFileSync} from "node:fs";
import {run,summarize,ceiling,sensitivity,csv,verify} from "./model.mjs";
const c=JSON.parse(readFileSync(new URL("./inputs.json",import.meta.url),"utf8"));
const mode=process.argv[2]||"summary";
if(mode==="verify")console.log(JSON.stringify({assertions:verify(c)}));
else if(mode==="sensitivity")process.stdout.write(csv(sensitivity(c).rows));
else if(mode==="bounds")process.stdout.write(csv(c.scenarios.flatMap(s=>{const x=ceiling(c,s);return x.stage_bounds.map(d=>({scenario:s.id,...d,intake_ceiling:x.intake_ceiling,overall_ceiling:x.output_ceiling}))})));
else if(mode==="summary"||mode==="trajectories"){
 const r=c.scenarios.map(s=>run(c,s).rows);
 process.stdout.write(csv(mode==="summary"?r.map(summarize):r.flat()));
}else throw Error("Unknown mode");
