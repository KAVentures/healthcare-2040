import {readFileSync} from "node:fs";
import {experiments,csv,verify} from "./model.mjs";
const c=JSON.parse(readFileSync(new URL("./inputs.json",import.meta.url),"utf8"));
const mode=process.argv[2]||"summaries";
if(mode==="verify")console.log(verify(c));
else if(["summaries","details","plans","planDetails"].includes(mode))process.stdout.write(csv(experiments(c)[mode]));
else throw Error("Unknown mode");
