import {readFileSync} from "node:fs";
import {grid,csv,summary,fixture,solve,verify} from "./model.mjs";
const examples=JSON.parse(readFileSync(new URL("./examples.json",import.meta.url),"utf8"));
const mode=process.argv[2]||"summary";
if(mode==="verify")console.log(verify());
else if(mode==="summary")process.stdout.write(csv(examples.map(summary)));
else if(mode==="sensitivity")process.stdout.write(csv(grid()));
else if(mode==="certificates")console.log(JSON.stringify(examples.map(s=>({id:s.id,...solve(fixture(s))})),null,2));
else throw Error("unknown mode");
