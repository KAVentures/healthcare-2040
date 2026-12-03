// Native read-only CLI for use in a Git checkout. Does not publish or edit.
import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import {execFileSync} from "node:child_process";
import {createHash} from "node:crypto";
import {sourceRegistry,freezeDocument,freezeClaims,aggregate,changedDocuments,sourceRecordChanges} from "./model.mjs";
import {validateFreeze,compareFrozenClaim} from "./handoff.mjs";
const dir=new URL("./",import.meta.url);
const load=name=>JSON.parse(readFileSync(new URL(name,dir),"utf8"));
const names=["MANUSCRIPTS.json","EMPIRICAL_PILOTS.json","CAPABILITY_PILOTS.json","SYSTEMS_PILOTS.json"];
const claims=validateFreeze(load("CLAIMS.json")),batches=names.map(load);
const documents=batches.flatMap(b=>b.documents),base=claims.base;
if(!batches.every(b=>b.base===base))throw Error("inconsistent frozen revisions");
const root=resolve(process.argv[3]??".");
const git=(args)=>execFileSync("git",["-C",root,...args],{maxBuffer:32*1024*1024,stdio:["ignore","pipe","pipe"]});
const pathOk=p=>typeof p==="string"&&p.length>0&&p.length<512&&!p.startsWith("/")&&!p.includes("\\")&&p.split("/").every(x=>x&&x!=="."&&x!=="..");
const refOk=r=>typeof r==="string"&&/^[a-f0-9]{40}$/.test(r);
const read=(ref,path)=>{
 if(!refOk(ref)||!pathOk(path))throw Error("invalid path or commit");
 const bytes=git(["show",ref+":"+path]);
 const body=bytes.toString("utf8");
 if(!Buffer.from(body,"utf8").equals(bytes))throw Error("non-UTF8 input "+path);
 const blob=createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
 return {path,body,blob};
};
const currentRef=()=>git(["rev-parse","HEAD"]).toString("utf8").trim();
const sourcePath="evidence/SOURCES.md",claimPath="evidence/claims.json",assignmentPath="evidence/audit/REVIEW_ASSIGNMENTS.json";
function check(){
 const errors=[];
 const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 for(const x of claims.inputs){
  try{if(read(base,x.path).blob!==x.blob)errors.push("input blob mismatch "+x.path)}
  catch(e){errors.push("input unavailable "+x.path)}
 }
 const registry=sourceRegistry(read(base,sourcePath).body);
 for(const batch of batches){
  const reconstructed=[];
  for(const x of batch.documents){
   try{
    const row=freezeDocument(read(base,x.path),registry);
    if(!equal(row,x))errors.push("frozen document mismatch "+x.path);
    reconstructed.push(row);
   }catch(e){errors.push("document unavailable or invalid "+x.path)}
  }
  if(reconstructed.length===batch.documents.length&&!equal(aggregate(reconstructed),batch.summary))errors.push("batch summary mismatch "+batch.scope);
 }
 const currentClaims=JSON.parse(read(base,claimPath).body).claims;
 const assignments=JSON.parse(read(base,assignmentPath).body);
 const reconstructed=freezeClaims(currentClaims,assignments,registry).map(({sourceIdentities,...c})=>c);
 if(!equal(reconstructed,claims.claims))errors.push("frozen claim manifest mismatch");
 return {base,documents:documents.length,claims:claims.claims.length,errors,scientificSupportAssessed:false,publicationAuthorized:false};
}
function drift(){
 const head=currentRef();
 const current=[],unavailable=[];
 for(const x of documents){try{const {path,blob}=read(head,x.path);current.push({path,blob})}catch{unavailable.push(x.path)}}
 const inputChanges=[];
 for(const x of claims.inputs){
  try{const y=read(head,x.path);if(y.blob!==x.blob)inputChanges.push({path:x.path,status:"changed",before:x.blob,after:y.blob})}
  catch{inputChanges.push({path:x.path,status:"missing-or-unavailable",before:x.blob,after:null})}
 }
 const sourceChanges=sourceRecordChanges(read(base,sourcePath).body,read(head,sourcePath).body);
 const newClaims=JSON.parse(read(head,claimPath).body).claims;
 const oldIds=new Set(claims.claims.map(x=>x.claim)),newMap=new Map(newClaims.map(x=>[x.id,x]));
 const changes=claims.claims.map(x=>compareFrozenClaim(claims,x.claim,newMap.get(x.claim),[...sourceChanges.changed,...sourceChanges.removed])).filter(x=>x.changed);
 return {base,head,documents:changedDocuments(documents,current),unavailable,inputChanges,sourceChanges,claimChanges:changes,addedClaims:newClaims.filter(x=>!oldIds.has(x.id)).map(x=>x.id),scientificSupportAssessed:false,publicationAuthorized:false};
}
function linkCheck(){
 const targets=[...new Set(documents.flatMap(d=>d.relativeLinks.map(x=>x.resolved).filter(Boolean)))].sort();
 const rows=[];
 for(const path of targets){
  if(!pathOk(path)){rows.push({path,state:"invalid"});continue}
  try{
   const type=git(["cat-file","-t",base+":"+path]).toString("utf8").trim();
   rows.push({path,state:type==="blob"||type==="tree"?"exists":"unexpected-type",type});
  }catch{rows.push({path,state:"missing-or-unavailable"})}
 }
 return {base,targets:rows.length,rows,fragmentAnchorsChecked:false,externalLinksChecked:false,scientificSupportAssessed:false};
}
function packet(packageId){
 if(!claims.packages.some(p=>p.id===packageId))throw Error("unknown package");
 const registry=sourceRegistry(read(base,sourcePath).body);
 const rows=claims.claims.filter(c=>c.package===packageId).map(c=>({
  ...c,
  sourceIdentities:c.sources.map(id=>registry.get(id)),
  explicitClaimMentions:documents.flatMap(d=>d.claimAnchors.filter(a=>a.id===c.claim).map(a=>({path:d.path,blob:d.blob,line:a.line,heading:a.heading}))),
  citedSourceMentions:documents.flatMap(d=>d.footnotes.filter(f=>f.ids.some(id=>c.sources.includes(id))).flatMap(f=>f.uses.map(u=>({path:d.path,blob:d.blob,line:u.line,heading:u.heading,key:f.key,sourceIds:f.ids}))))
 }));
 return {base,package:packageId,rows,notice:"Lexical mentions only; assess full source and actual claim support independently.",publicationAuthorized:false};
}
const mode=process.argv[2]??"check";
let out;
if(mode==="check")out=check();
else if(mode==="drift")out=drift();
else if(mode==="links")out=linkCheck();
else if(mode==="packet")out=packet(process.argv[4]);
else throw Error("usage: cli.mjs [check|drift|links|packet] [checkout-root] [package-id]");
console.log(JSON.stringify(out,null,2));
if(mode==="check"&&out.errors.length)process.exitCode=1;
if(mode==="links"&&out.rows.some(r=>r.state!=="exists"))process.exitCode=1;
