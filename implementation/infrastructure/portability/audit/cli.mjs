import {readFileSync} from "node:fs";
import {audit,verify} from "./model.mjs";
const [mode,source,target]=process.argv.slice(2);
if(mode==="verify"){console.log(JSON.stringify(verify(),null,2));}else if(mode==="compare"&&source&&target){const r=audit(JSON.parse(readFileSync(source,"utf8")),JSON.parse(readFileSync(target,"utf8")));console.log(JSON.stringify(r,null,2));if(!r.passed)process.exitCode=1;}else{console.error("Expected verify or compare source.json target.json");process.exitCode=2;}
