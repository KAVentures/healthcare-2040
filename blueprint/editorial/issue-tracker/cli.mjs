import {readFileSync,writeFileSync,lstatSync,realpathSync} from "node:fs";
import {resolve,sep} from "node:path";
import {validate,render} from "./model.mjs";
const args=process.argv.slice(2);
const mode=args.shift()||"check";
const root=realpathSync(resolve(args.shift()||"."));
if(args.length||!["check","generate","inventory"].includes(mode))throw Error("Usage: node blueprint/editorial/issue-tracker/cli.mjs check|generate|inventory [repo-root]");
const dir=resolve(root,"blueprint/editorial/issue-tracker");
const data=JSON.parse(readFileSync(resolve(dir,"roadmap.json"),"utf8"));
const v=validate(data);
const missing=[];
for(const p of v.artifactPaths){
 const full=resolve(root,p);
 try{
  if(!full.startsWith(root+sep)||realpathSync(full)!==full||!lstatSync(full).isFile())missing.push(p);
 }catch{missing.push(p)}
}
const report=render(data);
const output=resolve(dir,"ISSUE_DELIVERABLES.md");
if(mode==="generate"&&missing.length===0)writeFileSync(output,report,"utf8");
let current=false;
try{current=readFileSync(output,"utf8")===report}catch{}
console.log(JSON.stringify({mode,issues:v.issues,priorities:v.priorities,primaryArtifacts:v.primaryArtifacts,identifiedArtifactPaths:v.artifactPaths.length,missing,generatedMarkdownCurrent:current,notice:"Presence checks only; refresh live issue state separately."},null,2));
if(missing.length||!current)process.exitCode=1;
