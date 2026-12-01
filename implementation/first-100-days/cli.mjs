import {readFileSync} from "node:fs";
import {plan,compare} from "./model.mjs";
const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),"utf8"));
const catalogue=read("./catalogue.json"),contexts=read("./contexts.json").contexts;
const mode=process.argv[2]||"summary";
if(mode==="summary")console.log(JSON.stringify(compare(catalogue,contexts),null,2));
else if(mode==="verify"){
 if(JSON.stringify(compare(catalogue,contexts))!==JSON.stringify(read("./example-summary.json")))throw Error("Stale summary");
 console.log("Exact fictional comparison reproduced.");
}else if(mode==="context"){
 const x=contexts.find(c=>c.id===process.argv[3]);
 if(!x)throw Error("Unknown fictional context");
 console.log(JSON.stringify(plan(catalogue,x),null,2));
}else throw Error("Expected summary, verify or context ID");
