import {readFileSync} from "node:fs";
import {summarize,grid,csv,verify} from "./model.mjs";
const examples=JSON.parse(readFileSync(new URL("./examples.json",import.meta.url),"utf8"));
const profiles=["balanced","capital_limited","review_limited","installation_limited","recurrent_limited"];
const mode=process.argv[2]||"summary";
if(mode==="verify")console.log(verify());
else if(mode==="summary")process.stdout.write(csv(examples.map(s=>{const {floor,...r}=summarize(s).summary;return r})));
else if(mode==="named-trajectories")process.stdout.write(csv(examples.map(summarize).flatMap(x=>[x.exact,x.myopic,x.dependency].flatMap(r=>r.rows.map(y=>({scenario:x.config.id,method:r.mode,...y}))))));
else if(mode==="grid"||mode==="annual"){const profile=process.argv[3];if(!profiles.includes(profile))throw Error("profile required");const r=grid(profile);process.stdout.write(csv(mode==="grid"?r.map(x=>x.summary):r.flatMap(x=>x.exact.rows.map(y=>({scenario:x.config.id,...y})))))}
else throw Error("unknown mode");
