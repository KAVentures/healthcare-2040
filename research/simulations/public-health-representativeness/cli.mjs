import {readFileSync} from "node:fs";
import {aggregate,grid,csv,verify} from "./model.mjs";
const mode=process.argv[2]||"summary";
if(mode==="verify")console.log(verify());
else if(mode==="sensitivity")process.stdout.write(csv(grid()));
else if(mode==="summary"){const examples=JSON.parse(readFileSync(new URL("./examples.json",import.meta.url),"utf8"));process.stdout.write(csv(examples.map(e=>{const {groups,...z}=aggregate(e.groups);return {scenario:e.id,...z}})))}
else throw Error("unknown mode");
