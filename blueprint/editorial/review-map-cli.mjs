import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import {compileReview,checkMap,mapRows,EDITIONS} from "./review-map-model.mjs";
import {verifyReview} from "./test-review-map.mjs";
const mode=process.argv[2]??"check";
if(!["check","verify","rows"].includes(mode))throw Error("Expected check, verify or rows");
const root=resolve(process.argv[3]??".");
const read=p=>readFileSync(resolve(root,p),"utf8");
const input={sourceText:read("evidence/SOURCES.md"),claims:JSON.parse(read("evidence/claims.json")).claims,registry:JSON.parse(read("blueprint/editorial/chapter-registry.json")),books:Object.fromEntries(EDITIONS.map(k=>[k,read("blueprint/"+k+"/BOOK.md")]))};
const map=read("blueprint/editorial/READING_AND_REVIEW_MAP.md");
const result=compileReview(input);
if(mode==="verify"){console.log(verifyReview(input,map)+" review-map assertions passed");}
else if(mode==="rows"){if(result.errors.length)throw Error(JSON.stringify(result.errors));console.log(mapRows(result).join("\n"));console.log(JSON.stringify(result.summary,null,2));}
else{const errors=checkMap(result,map);console.log(JSON.stringify({summary:result.summary,errors},null,2));if(errors.length)process.exitCode=1;}
