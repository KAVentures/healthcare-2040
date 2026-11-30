import {readFileSync} from "node:fs";
import {compare,makeScenario,grid,csv,verify} from "./model.mjs";
const mode=process.argv[2]||"fixture";
if(mode==="verify")console.log(verify());
else if(mode==="sensitivity")process.stdout.write(csv(grid()));
else if(mode==="example")process.stdout.write(csv(compare(makeScenario({encounters:24,observations:12,delay:6,correction_delay:8,correct_every:3}))));
else if(mode==="fixture")process.stdout.write(csv(compare(JSON.parse(readFileSync(new URL("./fixture.json",import.meta.url),"utf8")))));
else throw Error("unknown mode");
