import {readFileSync} from "node:fs";
import {summary,grid,csv,verify} from "./model.mjs";
const c=JSON.parse(readFileSync(new URL("./inputs.json",import.meta.url),"utf8"));
const mode=process.argv[2]||"summary";
if(mode==="verify")console.log(verify(c));
else if(mode==="summary")process.stdout.write(csv(c.scenarios.map(s=>summary(c,s))));
else if(mode==="sensitivity")process.stdout.write(csv(grid(c)));
else throw Error("unknown mode");
