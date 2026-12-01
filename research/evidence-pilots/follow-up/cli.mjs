import {readFileSync,writeFileSync} from "node:fs";
import {validate,render} from "./model.mjs";
const url=n=>new URL(n,import.meta.url);
const data=JSON.parse(readFileSync(url("./extraction.json"),"utf8"));
const sourceText=readFileSync(url("../../../evidence/SOURCES.md"),"utf8");
const sources=new Set([...sourceText.matchAll(/^## (E\d{3})\s*$/gm)].map(m=>m[1]));
const result=validate(data,sources),content=render(data,sources);
const mode=process.argv[2]||"check";
if(mode==="generate")writeFileSync(url("./EXTRACTION.md"),content);
else if(mode==="check"){
 if(readFileSync(url("./EXTRACTION.md"),"utf8")!==content)throw Error("Stale extraction report");
}else if(mode==="json")console.log(JSON.stringify(result,null,2));
else throw Error("Expected check, generate or json");
if(mode!=="json")console.log("Extraction structure and report match; independent appraisal remains pending.");
