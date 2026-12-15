import {execFileSync} from "node:child_process";
import {readFileSync,writeFileSync,mkdirSync} from "node:fs";
import {resolve} from "node:path";
import {compileCore,renderReport} from "./core-review-model.mjs";
import {verifyCore} from "./test-core-review-model.mjs";
const root=resolve(process.argv[4]??"."),mode=process.argv[2]??"check",dir=resolve(root,"blueprint/editorial/core-review"),scope=process.argv[5]??"BOOK";
if(!["BOOK","CORE"].includes(scope))throw Error("Expected manuscript scope BOOK or CORE");
const queue=resolve(dir,scope==="CORE"?"CORE_QUEUE.json":"QUEUE.json"),report=resolve(dir,scope==="CORE"?"CORE_REPORT.md":"REPORT.md");
const git=args=>execFileSync("git",args,{cwd:root,encoding:"utf8",maxBuffer:32*1024*1024});
if(!["check","generate","verify"].includes(mode))throw Error("Expected check, generate or verify");
const revision=process.argv[3]??JSON.parse(readFileSync(queue,"utf8")).revision;
if(!/^[a-f0-9]{40}$/.test(revision)||git(["rev-parse","--verify",revision+"^{commit}"]).trim()!==revision)throw Error("Supply exact commit SHA");
const read=path=>git(["show",revision+":"+path]),editions=["policymakers","healthcare-professionals","public"];
const input={revision,scope,books:Object.fromEntries(editions.map(e=>[e,read("blueprint/"+e+"/"+scope+".md")])),blobs:Object.fromEntries(editions.map(e=>[e,git(["rev-parse",revision+":blueprint/"+e+"/"+scope+".md"]).trim()])),sourceText:read("evidence/SOURCES.md"),claims:JSON.parse(read("evidence/claims.json")).claims,assignments:JSON.parse(read("evidence/audit/REVIEW_ASSIGNMENTS.json"))};
const docket=compileCore(input),expected=JSON.stringify(docket,null,2)+"\n",md=renderReport(docket);
if(mode==="generate"){mkdirSync(dir,{recursive:true});writeFileSync(queue,expected);writeFileSync(report,md);console.log("Generated pinned lexical review queue; no scientific sign-off.");}
else{if(readFileSync(queue,"utf8")!==expected||readFileSync(report,"utf8")!==md)throw Error("Pinned docket differs from regenerated output");if(mode==="verify")console.log(verifyCore()+" fixture assertions passed");console.log("Pinned lexical review queue reproduced; not independent appraisal.");}
