// Conservative structural migration; does not certify external source identity or scientific support.
function extractUrls(s){
 const urls=[];
 for(const m of s.matchAll(/https?:\/\/[^\s<>\[\]`"']+/g)){
  let u=m[0].replace(/[.,;:]+$/,"");
  // Strip surrounding Markdown punctuation, not balanced DOI parentheses.
  let opens=0,closes=0;for(const c of u){if(c==="(")opens++;if(c===")")closes++;}
  while(u.endsWith(")")&&closes>opens){u=u.slice(0,-1).replace(/[.,;:]+$/,"");closes--;}
  if(u.length>8)urls.push(u);
 }
 return urls;
}
function buildRegistry(sourceText,claimsJson){
 const sourceRecords=new Map();for(const block of sourceText.split(/(?=^## E\d{3}[ \t]*\r?$)/m)){const m=block.match(/^## (E\d{3})[ \t]*\r?\n([\s\S]*)/);if(!m)continue;const record=m[2].split(/^#{1,3} /m)[0].trim();sourceRecords.set(m[1],{identity:record.split(/\r?\n/)[0],record})}
 const claims=new Map(JSON.parse(claimsJson).claims.map(c=>[c.id,c.sources])),identityIndex=new Map(),recordIndex=new Map();function insert(index,loc,id){if(!index.has(loc))index.set(loc,new Set());index.get(loc).add(id)}for(const [id,rec] of sourceRecords){for(const loc of extractUrls(rec.identity))insert(identityIndex,loc,id);for(const loc of extractUrls(rec.record))insert(recordIndex,loc,id)}return {sourceRecords,claims,identityIndex,recordIndex}
}
function explicitIds(s){const out=new Set();for(const m of s.matchAll(/\b([CE])(\d{3})(?:[–—-]\s*\1(\d{3}))?\b/g)){const start=Number(m[2]),end=m[3]?Number(m[3]):start;if(end<start||end-start>100){out.add(m[0]);continue}for(let k=start;k<=end;k++)out.add(m[1]+String(k).padStart(3,"0"))}return [...out]}
function migrate(path,body,registry){
 if(/^#{1,6}\s+References\s*$/mi.test(body)||/\[\^hc-/.test(body))return {path,status:"existing"};
 const used=new Set(),provisional=new Map(),unknown=new Set();let fence=false,passages=0,occurrences=0;
 const lines=body.split("\n").map(line=>{
 if(/^\s*(```|~~~)/.test(line)){fence=!fence;return line}if(fence||/^\s{4}/.test(line))return line;const es=new Set();
 for(const id of explicitIds(line)){const mapped=id[0]==="C"?registry.claims.get(id):[id];if(!mapped){unknown.add(id);continue}for(const e of mapped){if(registry.sourceRecords.has(e))es.add(e);else unknown.add(e)}}
 for(const url of extractUrls(line)){if(/^https?:\/\/github\.com\/KAVentures\/healthcare-2040(?:\/|$)/i.test(url)||/^https?:\/\/(?:localhost|example\.(?:org|com|net))(?:[:/]|$)/i.test(url))continue;const match=registry.identityIndex.get(url);if(match?.size===1){for(const id of match)es.add(id);continue}if(match&&[...match].some(id=>es.has(id)))continue;if(!provisional.has(url)){const candidates=[...(registry.recordIndex.get(url)||[])].sort();provisional.set(url,{id:"local-"+String(provisional.size+1).padStart(3,"0"),candidates})}es.add(provisional.get(url).id)}
 if(!es.size)return line;const ids=[...es].sort();ids.forEach(e=>used.add(e));passages++;occurrences+=ids.length;const foot=ids.map(e=>`[^hc-${e.toLowerCase()}]`).join("");return /^#{1,6}\s/.test(line)?line+"\n\nSource: "+foot:line.trimEnd().endsWith("|")?line.replace(/\|\s*$/," "+foot+" |"):line.trimEnd()+" "+foot});
 if(unknown.size)return {path,status:"unresolved-id",ids:[...unknown]};if(!used.size)return {path,status:"no-explicit-external-anchor",note:"No new reference attribution inferred. Review factual prose manually."};const prefix="../".repeat(path.split("/").length-1);
 const defs=[...used].filter(e=>registry.sourceRecords.has(e)).sort().map(e=>`[^hc-${e.toLowerCase()}]: ${registry.sourceRecords.get(e).identity} [Source record ${e}](${prefix}evidence/SOURCES.md#${e.toLowerCase()}).`);
 for(const [url,v] of provisional)if(used.has(v.id))defs.push(`[^hc-${v.id}]: Existing supplemental source locator: <${url}>.${v.candidates.length?" Canonical record candidate(s): "+v.candidates.join(", ")+"; identity not yet established.":""} Bibliographic identity and claim support require review; not a new independent study.`);
 if(defs.length!==used.size||defs.some(d=>!extractUrls(d).length))return {path,status:"definition-review"};const content=lines.join("\n").trimEnd()+"\n\n## References\n\nRegistered source identities and existing supplemental locators are reproduced from the project records. No new independent appraisal or complete uncited-prose audit is implied. Local references are provisional remediation items; exact identity and claim support must be checked before release.\n\n"+defs.join("\n\n")+"\n";
 const definitions=[...content.matchAll(/^\[\^(hc-(?:e\d{3}|local-\d{3}))\]:/gm)].map(m=>m[1]);const inline=[...content.matchAll(/\[\^(hc-(?:e\d{3}|local-\d{3}))\](?!:)/g)].map(m=>m[1]);if(new Set(definitions).size!==defs.length||inline.some(k=>!definitions.includes(k))||definitions.some(k=>!inline.includes(k)))return {path,status:"structural-failure"};return {path,status:"changed",content,passages,occurrences,definitions:defs.length,supplemental:provisional.size}
}
export { buildRegistry, migrate, extractUrls, explicitIds };
