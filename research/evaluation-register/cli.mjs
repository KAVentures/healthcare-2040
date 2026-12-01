import fs from "node:fs";
import {validate,summarize,withinPanel} from "./model.mjs";
const data=JSON.parse(fs.readFileSync(new URL("./records.json",import.meta.url),"utf8"));
const issues=validate(data);
if(issues.length){console.error(issues.join("\n"));process.exitCode=1;}
else if(process.argv[2]==="compare"){
 const [, , , id,panel,metric,left,right]=process.argv;
 console.log(JSON.stringify(withinPanel(data,id,panel,metric,left,right),null,2));
}else console.log(JSON.stringify(summarize(data),null,2));
