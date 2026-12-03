// Read-only review navigation and checkout verification.
import {readFileSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {createHash} from "node:crypto";
import {resolve} from "node:path";
import {inventory,consolidate} from "./model.mjs";
const dir=new URL("./",import.meta.url),load=p=>JSON.parse(readFileSync(new URL(p,dir),"utf8"));
const lines=p=>readFileSync(new URL(p,dir),"utf8").trim().split("\n").map(JSON.parse);
const scope=load("SCOPE.json"),base=scope.base,root=resolve(process.argv[3]??".");
const files=["documents/books-pilots-1.jsonl","documents/books-pilots-2.jsonl",...Array.from({length:7},(_,i)=>"documents/reviews-"+(i+1)+".jsonl")];
const docs=files.flatMap(lines),claimQueue=lines("CLAIM_QUEUE.jsonl"),sourceQueue=load("SOURCE_QUEUE.json"),drift=load("DRIFT.json");
const validPath=p=>typeof p==="string"&&p.length>0&&p.length<512&&!p.startsWith("/")&&!p.includes("\\")&&!p.includes("\0")&&p.split("/").every(x=>x&&x!==".."&&x!==".");
function read(ref,path){
 if(!/^[a-f0-9]{40}$/.test(ref)||!validPath(path))throw Error("Invalid commit or path");
 const bytes=execFileSync("git",["-C",root,"show",ref+":"+path],{maxBuffer:32*1024*1024});
 const body=bytes.toString("utf8");
 if(!Buffer.from(body,"utf8").equals(bytes))throw Error("Invalid UTF-8 "+path);
 return {body,blob:createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex")};
}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function check(){
 const errors=[];
 for(const x of scope.inputs)if(read(base,x.path).blob!==x.blob)errors.push("input blob mismatch "+x.path);
 const paths=Object.values(scope.groups).flat();
 if(new Set(paths).size!==paths.length||!same([...paths].sort(),docs.map(x=>x.path).sort()))errors.push("scope mismatch");
 const source=read(base,"evidence/SOURCES.md").body,claims=JSON.parse(read(base,"evidence/claims.json").body).claims;
 const reconstructed=docs.map(d=>{const x=read(base,d.path);return inventory(d.path,x.blob,x.body,source,claims)});
 for(let i=0;i<docs.length;i++)if(!same(reconstructed[i],docs[i]))errors.push("document inventory mismatch "+docs[i].path);
 const combined=consolidate(reconstructed,claims,source);
 if(!same(combined.claimQueue,claimQueue))errors.push("claim queue mismatch");
 if(!same(combined.sourceQueue,sourceQueue.rows))errors.push("source queue mismatch");
 const metrics=load("INVENTORY.json").metrics;
 for(const k of ["documents","lines","definitions","linkedDefinitions","anchors","passages","distinctLexicalSources"])if(metrics[k]!==combined[k])errors.push("metric mismatch "+k);
 if(combined.unknownClaims.length||combined.issues.length||combined.unknownSources.length)errors.push("unresolved structural issues");
 const packets=["A","B","C","D","E"].map(id=>load("packets/"+id+".json"));
 const packetRows=packets.flatMap(p=>p.claims);
 if(packetRows.length!==claims.length||new Set(packetRows.map(x=>x.id)).size!==claims.length)errors.push("packet coverage mismatch");
 for(const c of claims){
  const row=packetRows.find(x=>x.id===c.id);
  if(!row||row.wording!==c.text||!same(row.sources.map(x=>x.id),c.sources))errors.push("packet wording or source list mismatch "+c.id);
 }
 return {base,documents:docs.length,claims:claims.length,errors,scientificSupportAssessed:false,publicationAuthorized:false};
}
function claim(id){
 if(!/^C\d{3,}$/.test(id??""))throw Error("Invalid claim ID");
 const row=claimQueue.find(x=>x.id===id);
 if(!row)throw Error("Unknown claim");
 const packet=["A","B","C","D","E"].map(p=>load("packets/"+p+".json")).flatMap(x=>x.claims).find(x=>x.id===id);
 const hits=docs.flatMap(d=>d.passages.filter(p=>p.claimMentions.includes(id)||p.relatedClaimCandidates.includes(id)).map(p=>({path:d.path,blob:d.blob,...p})));
 return {base,packet,explicitCount:row.explicit.length,sourceCandidateCount:row.sourceCandidates.length,hits,scientificSupportAssessed:false};
}
function source(id){
 if(!/^E\d{3,}$/.test(id??""))throw Error("Invalid source ID");
 const row=sourceQueue.rows.find(x=>x.id===id)??null;
 return {base,id,directClaimUnlinked:row!==null,queue:row,hits:docs.flatMap(d=>d.passages.filter(p=>p.sourceIds.includes(id)).map(p=>({path:d.path,blob:d.blob,...p}))),scientificSupportAssessed:false};
}
const mode=process.argv[2]??"summary";
let out;
if(mode==="summary")out={metrics:load("INVENTORY.json").metrics,drift:{changes:drift.changes,claimsWithChangedSource:drift.claimsWithChangedSource,claimsWithChangedWording:drift.claimsWithChangedWording},unlinked:{total:sourceQueue.sourceCount,withHits:sourceQueue.withSelectedLexicalHits,withoutHits:sourceQueue.withoutSelectedLexicalHits},unmatchedClaims:claimQueue.filter(x=>!x.explicit.length&&!x.sourceCandidates.length).map(x=>x.id)};
else if(mode==="check")out=check();
else if(mode==="claim")out=claim(process.argv[4]);
else if(mode==="source")out=source(process.argv[4]);
else throw Error("usage: cli.mjs [summary|check|claim|source] [checkout-root] [id]");
console.log(JSON.stringify(out,null,2));
if(mode==="check"&&out.errors.length)process.exitCode=1;
