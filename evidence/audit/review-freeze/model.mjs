// Read-only lexical review inventory. No evidence appraisal, identity
// authentication, scientific certification, or automated publication.
export const schema="hc2040-review-freeze/0.1";
export const need=(v,m)=>{if(!v)throw Error(m)};
const unique=xs=>[...new Set(xs)].sort();
const pathOk=p=>typeof p==="string"&&p.length>0&&p.length<512&&!p.startsWith("/")&&!p.includes("\\")&&p.split("/").every(x=>x&&x!=="."&&x!=="..");
const sourceId=x=>typeof x==="string"&&/^E\d{3,}$/.test(x);
const claimId=x=>typeof x==="string"&&/^C\d{3,}$/.test(x);
const sha=x=>typeof x==="string"&&/^[a-f0-9]{40}$/.test(x);
export function sourceRegistry(body){
 need(typeof body==="string","source text required");
 const rows=new Map();
 for(const m of body.matchAll(/^## (E\d{3,})[ \t]*\r?\n([^\r\n]+)/gm)){
  need(!rows.has(m[1]),"duplicate source "+m[1]);
  rows.set(m[1],{id:m[1],identity:m[2].trim()});
 }
 need(rows.size>0,"empty source register");
 return rows;
}
function stripCode(s){
 let out="",i=0;
 while(i<s.length){
  if(s[i]!=="`"){out+=s[i++];continue}
  let j=i;while(s[j]==="`")j++;
  let p=j,close=-1;
  while(p<s.length){
   if(s[p]!=="`"){p++;continue}
   let q=p;while(s[q]==="`")q++;
   if(q-p===j-i){close=q;break}
   p=q;
  }
  if(close<0){out+=s.slice(i,j);i=j}
  else{out+=" ".repeat(close-i);i=close}
 }
 return out;
}
function linesOf(body){
 let fence=null,comment=false;const lines=[];
 for(const raw of body.split(/\r?\n/)){
  let out="",i=0;
  while(i<raw.length){
   if(comment){const j=raw.indexOf("-->",i);if(j<0){i=raw.length;break}comment=false;i=j+3;continue}
   const j=raw.indexOf("<!--",i);
   if(j<0){out+=raw.slice(i);break}
   out+=raw.slice(i,j);comment=true;i=j+4;
  }
  const f=out.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
  if(f){
   if(!fence){fence={character:f[1][0],size:f[1].length};lines.push("");continue}
   if(f[1][0]===fence.character&&f[1].length>=fence.size&&!f[2].trim()){fence=null;lines.push("");continue}
  }
  if(fence||/^ {4}|^\t/.test(out)){lines.push("");continue}
  lines.push(stripCode(out));
 }
 return lines;
}
function resolveRelative(path,target){
 const base=path.split("/").slice(0,-1);
 const clean=target.split("#")[0].split("?")[0];
 if(!clean)return path;
 let decoded;
 try{decoded=decodeURIComponent(clean)}catch{return null}
 if(decoded.startsWith("/")||decoded.includes("\\")||decoded.includes("\0"))return null;
 for(const part of decoded.split("/")){
  if(!part||part===".")continue;
  if(part===".."){if(!base.length)return null;base.pop()}
  else base.push(part);
 }
 const result=base.join("/");
 return pathOk(result)?result:null;
}
export function scanDocument(path,body,registry){
 need(pathOk(path)&&path.endsWith(".md")&&typeof body==="string"&&registry instanceof Map,"invalid document");
 const lines=linesOf(body),defs=new Map(),uses=new Map(),linkRows=[],explicitSources=[],explicitClaims=[],claimAnchors=[],sourceAnchors=[],issues=[];
 let heading=null;
 for(let j=0;j<lines.length;j++){
  const line=lines[j],lineNo=j+1;
  const h=line.match(/^ {0,3}#{1,6}\s+(.+)$/);
  if(h)heading=h[1].trim();
  const d=line.match(/^ {0,3}\[\^([^\]\s]+)\]:\s*(.*)$/);
  if(d){
   const key=d[1],payload=d[2];
   if(defs.has(key))issues.push({kind:"duplicate-definition",key,line:lineNo});
   const ids=unique([...payload.matchAll(/evidence\/SOURCES\.md#(e\d{3,})\b/gi)].map(m=>m[1].toUpperCase()));
   const direct=key.match(/^hc-(e\d{3,})$/i)?.[1]?.toUpperCase();
   if(direct&&!ids.includes(direct))issues.push({kind:"canonical-key-link-mismatch",key,line:lineNo});
   if(ids.some(id=>!registry.has(id)))issues.push({kind:"unknown-source-id",key,line:lineNo,ids:ids.filter(id=>!registry.has(id))});
   if(!ids.length)issues.push({kind:"unlinked-footnote",key,line:lineNo});
   for(const m of payload.matchAll(/\]\(([^\s()]+)\)/g)){
    const target=m[1];
    if(/^https?:\/\//i.test(target)||target.startsWith("#"))continue;
    const resolved=resolveRelative(path,target);
    if(!resolved)issues.push({kind:"invalid-relative-link",line:lineNo,target});
    else if(/evidence\/SOURCES\.md#/i.test(target)&&resolved!=="evidence/SOURCES.md")issues.push({kind:"wrong-source-register-path",line:lineNo,target,resolved});
    linkRows.push({line:lineNo,target,resolved});
   }
   if(!defs.has(key))defs.set(key,{key,line:lineNo,ids});
   continue;
  }
  for(const m of line.matchAll(/\[\^([^\]\s]+)\](?!:)/g)){
   const key=m[1];if(!uses.has(key))uses.set(key,[]);
   uses.get(key).push({line:lineNo,heading});
  }
  for(const id of unique([...line.matchAll(/\bE\d{3,}\b/g)].map(m=>m[0]))){explicitSources.push(id);sourceAnchors.push({id,line:lineNo,heading})}
  for(const id of unique([...line.matchAll(/\bC\d{3,}\b/g)].map(m=>m[0]))){explicitClaims.push(id);claimAnchors.push({id,line:lineNo,heading})}
  for(const m of line.matchAll(/\]\(([^\s()]+)\)/g)){
   const target=m[1];
   if(/^https?:\/\//i.test(target)||target.startsWith("#")||/^[a-z][a-z0-9+.-]*:/i.test(target))continue;
   const resolved=resolveRelative(path,target);
   if(!resolved)issues.push({kind:"invalid-relative-link",line:lineNo,target});
   linkRows.push({line:lineNo,target,resolved});
  }
 }
 for(const [key,rows] of uses)if(!defs.has(key))issues.push({kind:"missing-definition",key,line:rows[0].line});
 for(const [key,d] of defs)if(!uses.has(key))issues.push({kind:"unused-definition",key,line:d.line});
 const cited=unique([...defs.values()].filter(d=>uses.has(d.key)).flatMap(d=>d.ids));
 const sourceMentions=unique(explicitSources),claimMentions=unique(explicitClaims);
 return {path,lineCount:lines.length,definitions:defs.size,anchors:[...uses.values()].reduce((a,b)=>a+b.length,0),
  linkedDefinitions:[...defs.values()].filter(d=>d.ids.length&&d.ids.every(id=>registry.has(id))).length,
  citedSources:cited,explicitSources:sourceMentions,explicitClaims:claimMentions,claimAnchors,sourceAnchors,
  unknownExplicitSources:sourceMentions.filter(id=>!registry.has(id)),
  footnotes:[...defs.values()].map(d=>({...d,uses:uses.get(d.key)??[]})),
  relativeLinks:linkRows,issues,
  scientificSupportAssessed:false};
}
export function freezeDocument({path,body,blob},registry){
 need(sha(blob),"missing actual Git blob identity");
 return {blob,...scanDocument(path,body,registry)};
}
export function freezeClaims(claims,assignments,registry){
 need(Array.isArray(claims)&&Array.isArray(assignments.claims)&&Array.isArray(assignments.packages),"invalid registers");
 const claimSet=new Set(),packageIds=new Set(assignments.packages.map(x=>x.id)),byClaim=new Map();
 need(packageIds.size===assignments.packages.length,"duplicate package");
 for(const a of assignments.claims){need(claimId(a.claim)&&packageIds.has(a.package)&&!byClaim.has(a.claim),"invalid claim assignment");byClaim.set(a.claim,a)}
 const rows=claims.map(c=>{
  need(claimId(c.id)&&!claimSet.has(c.id)&&typeof c.text==="string"&&c.text.trim()&&Array.isArray(c.sources)&&c.sources.length>0,"invalid claim");
  claimSet.add(c.id);const a=byClaim.get(c.id);
  need(a&&JSON.stringify(unique(c.sources))===JSON.stringify(unique(a.sources)),"assignment mismatch "+c.id);
  need(c.sources.every(id=>sourceId(id)&&registry.has(id)),"unknown claim source");
  return {claim:c.id,package:a.package,priority:a.priority,wording:c.text,sources:c.sources.slice().sort(),sourceIdentities:c.sources.slice().sort().map(id=>registry.get(id)),
   status:c.status,certainty:c.certainty,limitations:c.limitations,type:c.type,design:c.design,setting:c.setting,comparator:c.comparator,outcome:c.outcome,locator:c.locator,review:"pending",scientificSupportAssessed:false};
 });
 need(rows.length===byClaim.size,"orphan claim assignment");
 return rows.sort((a,b)=>a.claim.localeCompare(b.claim));
}
export function aggregate(documents){
 need(Array.isArray(documents)&&unique(documents.map(x=>x.path)).length===documents.length,"duplicate document path");
 return {documents:documents.length,lines:documents.reduce((n,x)=>n+x.lineCount,0),
  definitions:documents.reduce((n,x)=>n+x.definitions,0),linkedDefinitions:documents.reduce((n,x)=>n+x.linkedDefinitions,0),anchors:documents.reduce((n,x)=>n+x.anchors,0),
  citedSources:unique(documents.flatMap(x=>x.citedSources)),explicitSources:unique(documents.flatMap(x=>x.explicitSources)),explicitClaims:unique(documents.flatMap(x=>x.explicitClaims)),
  issues:documents.flatMap(x=>x.issues.map(i=>({path:x.path,...i}))),
  unknownSourceMentions:documents.flatMap(x=>x.unknownExplicitSources.map(id=>({path:x.path,id}))),
  scientificSupportAssessed:false};
}
export function changedDocuments(frozen,current){
 need(Array.isArray(frozen)&&Array.isArray(current)&&unique(frozen.map(x=>x.path)).length===frozen.length&&unique(current.map(x=>x.path)).length===current.length,"duplicate path");
 const a=new Map(frozen.map(x=>[x.path,x.blob])),b=new Map(current.map(x=>[x.path,x.blob]));
 need([...a.values(),...b.values()].every(sha),"missing blob");
 return {changed:[...a].filter(([p,v])=>b.has(p)&&b.get(p)!==v).map(([p])=>p).sort(),
  missing:[...a.keys()].filter(p=>!b.has(p)).sort(),added:[...b.keys()].filter(p=>!a.has(p)).sort(),
  unchanged:[...a].filter(([p,v])=>b.get(p)===v).map(([p])=>p).sort(),scientificSupportAssessed:false};
}

export function sourceRecordChanges(previous,current){
 function records(body){
  need(typeof body==="string","source register required");
  const map=new Map(),parts=body.split(/^## (E\d{3,})[ \t]*\r?$/m);
  for(let i=1;i<parts.length;i+=2){
   const id=parts[i],record=parts[i+1].split(/^## /m)[0].trim();
   need(!map.has(id)&&record.length>0,"invalid source record "+id);map.set(id,record);
  }
  need(map.size>0,"empty source register");
  return map;
 }
 const a=records(previous),b=records(current);
 return {changed:[...a].filter(([id,body])=>b.has(id)&&b.get(id)!==body).map(([id])=>id).sort(),removed:[...a.keys()].filter(id=>!b.has(id)).sort(),added:[...b.keys()].filter(id=>!a.has(id)).sort(),scientificSupportAssessed:false};
}
