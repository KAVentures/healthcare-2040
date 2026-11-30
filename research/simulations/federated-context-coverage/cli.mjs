import {readFileSync} from "node:fs";
import {audit,grid,csv,verify} from "./model.mjs";
const examples=JSON.parse(readFileSync(new URL("./examples.json",import.meta.url),"utf8"));
const mode=process.argv[2]||"summary";
if(mode==="verify")console.log(verify());
else if(mode==="summary")process.stdout.write(csv(examples.map(x=>{const {details,...z}=audit(x.sources);return {id:x.id,...z}})));
else if(mode==="example-details")process.stdout.write(csv(examples.flatMap(x=>audit(x.sources).details.map(y=>({id:x.id,...y})))));
else if(mode==="grid"||mode==="details"){const g=grid(process.argv[3]);process.stdout.write(csv(mode==="grid"?g.rows:g.details))}
else throw Error("unknown mode");
