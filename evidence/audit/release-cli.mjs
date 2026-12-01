import {readFileSync,writeFileSync,mkdirSync,renameSync} from "node:fs";
import {resolve,dirname} from "node:path";
import {compile,outputs,verify} from "./release-model.mjs";
const root=resolve(process.argv[3]||".");
const read=p=>readFileSync(resolve(root,p),"utf8");
const json=p=>JSON.parse(read(p));
const input={sourceText:read("evidence/SOURCES.md"),claims:json("evidence/claims.json").claims,recommendations:json("evidence/living/recommendations.json").recommendations,themes:json("blueprint/editorial/chapter-registry.json").themes,assignments:json("evidence/audit/REVIEW_ASSIGNMENTS.json"),sourceAliases:json("evidence/audit/SOURCE_ALIASES.json")};
const mode=process.argv[2]||"check";
if(!["check","generate","verify"].includes(mode))throw Error("Expected check, generate or verify");
const r=compile(input);
if(r.errors.length){console.error(r.errors.join("\n"));process.exitCode=1;}else if(mode==="verify"){console.log(verify(compile,outputs,input)+" structural assertions passed");}else{
 const files=outputs(r),stale=[];
 for(const [p,content] of Object.entries(files)){
  const target=resolve(root,p);
  if(mode==="generate"){mkdirSync(dirname(target),{recursive:true});const temp=target+".tmp";writeFileSync(temp,content,"utf8");renameSync(temp,target);}
  else{try{if(read(p)!==content)stale.push(p);}catch{stale.push(p);}}
 }
 for(const w of r.warnings)console.warn(w);
 if(stale.length){console.error("Stale generated files:\n"+stale.join("\n"));process.exitCode=1;}
 else console.log(mode==="generate"?"Generated structural snapshots; no scientific approval.":"Generated outputs match; no scientific approval.");
}
