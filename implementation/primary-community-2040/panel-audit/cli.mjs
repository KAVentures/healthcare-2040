import {readFileSync} from "node:fs";
import {audit} from "./model.mjs";
const path=process.argv[2]||new URL("./fixture.json",import.meta.url);
try{console.log(JSON.stringify(audit(JSON.parse(readFileSync(path,"utf8"))),null,2))}
catch(e){console.error(e.message);process.exitCode=1}
