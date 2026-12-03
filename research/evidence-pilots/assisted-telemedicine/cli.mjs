import {readFileSync} from "node:fs";
import {summarize} from "./model.mjs";
const data=JSON.parse(readFileSync(new URL("./extraction.json",import.meta.url),"utf8"));
const mode=process.argv[2]??"summary";
const out=summarize(data);
if(mode==="summary")console.log(JSON.stringify(out,null,2));
else if(mode==="check"){
 const saved=JSON.parse(readFileSync(new URL("./derived.json",import.meta.url),"utf8"));
 if(JSON.stringify(saved)!==JSON.stringify(out))throw Error("derived record stale; review changes before regeneration");
 console.log("Derived historical aggregate record matches.");
}else throw Error("usage: cli.mjs [summary|check]");
