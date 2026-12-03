// Lexical bibliographic candidate checks, not external verification.
// Only exact DOI / PubMed / PMC identifiers, with identity-line versus
// note-only matches kept separate. Never infers equivalence of studies.
import {need} from "./model.mjs";
const unique=xs=>[...new Set(xs)].sort();
const cleanDoi=s=>{
 let x=s.toLowerCase().replace(/[.,;:]+$/,"");
 while(x.endsWith(")")&&(x.match(/\)/g)||[]).length>(x.match(/\(/g)||[]).length)x=x.slice(0,-1).replace(/[.,;:]+$/,"");
 return x;
};
export function identifiers(s){
 need(typeof s==="string","text required");
 const ids=[];
 for(const m of s.matchAll(/(?:https?:\/\/(?:dx\.)?doi\.org\/|\bdoi:\s*)(10\.\d{4,9}\/[^\s<>\[\]"`']+)/gi))ids.push("doi:"+cleanDoi(m[1]));
 for(const m of s.matchAll(/https?:\/\/(?:www\.)?pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)\b/gi))ids.push("pmid:"+m[1]);
 for(const m of s.matchAll(/https?:\/\/(?:pmc\.ncbi\.nlm\.nih\.gov\/articles|(?:www\.)?ncbi\.nlm\.nih\.gov\/pmc\/articles)\/(PMC\d+)\b/gi))ids.push("pmc:"+m[1].toUpperCase());
 return unique(ids);
}
export function identityIndex(sourceText){
 const map=new Map(),notes=new Map(),records=new Map(),parts=sourceText.split(/^## (E\d{3,})[ \t]*\r?$/m);
 const add=(target,k,id)=>{if(!target.has(k))target.set(k,new Set());target.get(k).add(id)};
 for(let i=1;i<parts.length;i+=2){
  const id=parts[i],record=parts[i+1].split(/^## /m)[0].trim();
  need(record&&!records.has(id),"invalid source record "+id);
  const [first,...rest]=record.split(/\r?\n/),keys=identifiers(first),noteKeys=identifiers(rest.join("\n"));
  records.set(id,{identity:first,keys,noteKeys});
  for(const key of keys)add(map,key,id);
  for(const key of noteKeys)add(notes,key,id);
 }
 need(records.size>0,"empty source register");
 return {map,notes,records};
}
export function inspectDefinition(payload,index){
 const assigned=unique([...payload.matchAll(/evidence\/SOURCES\.md#(e\d{3,})\b/gi)].map(x=>x[1].toUpperCase())),keys=identifiers(payload);
 const rows=keys.map(key=>{
  const identities=unique([...(index.map.get(key)??[])]),noteMentions=unique([...(index.notes.get(key)??[])]);
  const matchingAssigned=assigned.filter(id=>identities.includes(id));
  const otherIdentity=identities.filter(id=>!assigned.includes(id));
  let state="not-in-identity-lines";
  if(!assigned.length)state="unlinked-definition";
  else if(matchingAssigned.length)state=otherIdentity.length?"assigned-and-shared":"assigned-identity";
  else if(otherIdentity.length)state="other-identity-candidate";
  else if(assigned.some(id=>noteMentions.includes(id)))state="assigned-note-only";
  return {key,identities,noteMentions,state};
 });
 return {assigned,keys,rows,scientificSupportAssessed:false};
}
// Deliberately only one-line definitions in selected files. Footnotes inside
// fences and comments are skipped. A mismatch candidate is never proof
// of incorrect citation: related sources, alternative reports, aliases,
// and source metadata errors can all produce it.
export function scanIdentityDefinitions(path,body,index){
 const rows=[];let fence=null,comment=false;
 for(const [i,raw] of body.split(/\r?\n/).entries()){
  let line=raw;
  if(comment){const k=line.indexOf("-->");if(k<0)continue;line=line.slice(k+3);comment=false}
  const k=line.indexOf("<!--");if(k>=0){const j=line.indexOf("-->",k+4);if(j<0){comment=true;line=line.slice(0,k)}else line=line.slice(0,k)+line.slice(j+3)}
  const f=line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
  if(f){if(!fence){fence={character:f[1][0],size:f[1].length};continue}if(f[1][0]===fence.character&&f[1].length>=fence.size&&!f[2].trim()){fence=null;continue}}
  if(fence)continue;
  const d=line.match(/^ {0,3}\[\^([^\]\s]+)\]:\s*(.*)$/);
  if(d)rows.push({path,line:i+1,key:d[1],...inspectDefinition(d[2],index)});
 }
 return rows;
}
export function summarizeIdentities(rows){
 const counts={};
 for(const row of rows)for(const x of row.rows)counts[x.state]=(counts[x.state]??0)+1;
 const candidates=rows.flatMap(row=>row.rows.filter(x=>["other-identity-candidate","not-in-identity-lines","unlinked-definition","assigned-note-only","assigned-and-shared"].includes(x.state)).map(x=>({path:row.path,line:row.line,key:row.key,assigned:row.assigned,...x})));
 return {definitions:rows.length,definitionsWithIdentifiers:rows.filter(r=>r.keys.length).length,identifierOccurrences:Object.values(counts).reduce((a,b)=>a+b,0),counts,candidates,scientificSupportAssessed:false};
}
