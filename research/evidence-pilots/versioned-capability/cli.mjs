import {readFileSync} from "node:fs";
import {summarizeE001,screeningArithmetic} from "./model.mjs";
const load=name=>JSON.parse(readFileSync(new URL(name,import.meta.url),"utf8"));
const out={rcq:summarizeE001(load("./E001.json")),screening:screeningArithmetic()};
const mode=process.argv[2]??"summary";
if(mode==="summary")console.log(JSON.stringify(out,null,2));
else if(mode==="check"){
 if(JSON.stringify(out)!==JSON.stringify(load("./derived.json")))throw Error("derived record stale; review changes before regeneration");
 console.log("Derived record matches.");
}else throw Error("usage: cli.mjs [summary|check]");
