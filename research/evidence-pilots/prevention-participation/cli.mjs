import {readFileSync} from "node:fs";
import {summarize} from "./model.mjs";
import {makeContext,simulate,report,gridSummary} from "./choice-capacity.mjs";
const load=name=>JSON.parse(readFileSync(new URL(name,import.meta.url),"utf8"));
const result={evidence:summarize(load("./extraction.json")),example:report(simulate(makeContext()),11,4),grid:gridSummary()};
const mode=process.argv[2]??"summary";
if(mode==="summary")console.log(JSON.stringify(result,null,2));
else if(mode==="check"){
 if(JSON.stringify(result)!==JSON.stringify(load("./derived.json")))throw Error("derived output stale");
 console.log("Derived trial and fictional access exercise outputs match.");
}else throw Error("usage: cli.mjs [summary|check]");
