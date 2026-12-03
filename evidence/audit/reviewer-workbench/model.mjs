// Read-only editorial preparation. No evidence appraisal or reviewer authentication.
import {sourceRegistry,scanDocument} from "../review-freeze/model.mjs";
const need=(v,m)=>{if(!v)throw Error(m)};
const unique=xs=>[...new Set(xs)].sort();
const sha=x=>typeof x==="string"&&/^[a-f0-9]{40}$/.test(x);
export function inventory(path,blob,body,sourceText,claims){
 need(sha(blob),"missing actual Git blob identity");
 const registry=sourceRegistry(sourceText),s=scanDocument(path,body,registry),lines=body.split(/\r?\n/);
 const claimBySource=new Map();
 for(const c of claims)for(const id of c.sources){
  if(!claimBySource.has(id))claimBySource.set(id,[]);
  claimBySource.get(id).push(c.id);
 }
 const passages=new Map();
 const ensure=(line,heading)=>{
  if(!passages.has(line))passages.set(line,{line,heading,text:lines[line-1],sourceIds:[],claimMentions:[],footnotes:[]});
  return passages.get(line);
 };
 for(const f of s.footnotes)for(const u of f.uses){
  const row=ensure(u.line,u.heading);
  row.sourceIds.push(...f.ids);row.footnotes.push(f.key);
 }
 for(const a of s.claimAnchors)ensure(a.line,a.heading).claimMentions.push(a.id);
 for(const a of s.sourceAnchors)ensure(a.line,a.heading).sourceIds.push(a.id);
 const rows=[...passages.values()].sort((a,b)=>a.line-b.line).map(p=>({
  ...p,sourceIds:unique(p.sourceIds),footnotes:unique(p.footnotes),claimMentions:unique(p.claimMentions),
  relatedClaimCandidates:unique(p.sourceIds.flatMap(id=>claimBySource.get(id)??[])),
  scientificSupportAssessed:false
 }));
 return {path,blob,lineCount:s.lineCount,definitions:s.definitions,linkedDefinitions:s.linkedDefinitions,anchors:s.anchors,
  issues:s.issues,unknownExplicitSources:s.unknownExplicitSources,passages:rows,scientificSupportAssessed:false};
}
export function consolidate(docs,claims,sourceText){
 need(Array.isArray(docs)&&unique(docs.map(x=>x.path)).length===docs.length,"duplicate document");
 const registry=sourceRegistry(sourceText);
 const rows=docs.flatMap(d=>d.passages.map(p=>({path:d.path,blob:d.blob,line:p.line,...p})));
 const claimIds=new Set(claims.map(x=>x.id)),direct=new Set(claims.flatMap(x=>x.sources));
 const cited=new Set(rows.flatMap(x=>x.sourceIds).filter(id=>registry.has(id)));
 const sourceQueue=[...registry.keys()].filter(id=>!direct.has(id)).map(id=>{
  const hits=rows.filter(x=>x.sourceIds.includes(id));
  return {id,selectedPassageCount:hits.length,selectedDocuments:unique(hits.map(x=>x.path)),
   disposition:hits.length?"review prose use and possible graph linkage":"review relevance; no selected lexical hit",
   independentReview:"pending"};
 });
 const claimQueue=claims.map(c=>({
  id:c.id,explicit:rows.filter(x=>x.claimMentions.includes(c.id)).map(x=>({path:x.path,blob:x.blob,line:x.line})),
  sourceCandidates:rows.filter(x=>x.relatedClaimCandidates.includes(c.id)).map(x=>({path:x.path,blob:x.blob,line:x.line})),
  independentReview:"pending"
 }));
 return {documents:docs.length,lines:docs.reduce((n,x)=>n+x.lineCount,0),definitions:docs.reduce((n,x)=>n+x.definitions,0),linkedDefinitions:docs.reduce((n,x)=>n+x.linkedDefinitions,0),anchors:docs.reduce((n,x)=>n+x.anchors,0),
  passages:rows.length,distinctLexicalSources:cited.size,unknownClaims:unique(rows.flatMap(x=>x.claimMentions).filter(id=>!claimIds.has(id))),
  issues:docs.flatMap(d=>d.issues.map(x=>({path:d.path,...x}))),unknownSources:docs.flatMap(d=>d.unknownExplicitSources.map(id=>({path:d.path,id}))),
  sourceQueue,claimQueue,independentReviewCompleted:0,publicationAuthorized:false,scientificSupportAssessed:false};
}
