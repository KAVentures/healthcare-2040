// Read-only Markdown citation impact inventory; candidate relationships, not scientific support.
const SOURCE=/^E\d{3,}$/;
const CLAIM=/^C\d{3,}$/;
const REC=/^R\d{3,}$/;
const THEME=/^T\d{2,}$/;
const FOOT=/\[\^(hc-(?:e\d{3,}|local-\d{3,}))\]/gi;
const DEF=/^\[\^(hc-(?:e\d{3,}|local-\d{3,}))\]:\s*(.*)$/i;
const sorted=x=>[...new Set(x)].sort();
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
function locators(text){
 const urls=[];
 for(const m of text.matchAll(/https?:\/\/[^\s<>\[\]`"']+/g)){
  let u=m[0].replace(/[.,;:]+$/,"");
  let open=0,close=0;
  for(const c of u){if(c==="(")open++;else if(c===")")close++}
  while(u.endsWith(")")&&close>open){u=u.slice(0,-1).replace(/[.,;:]+$/,"");close--}
  if(u.length>8)urls.push(u);
 }
 return sorted(urls);
}
function explicit(text){
 const out=new Set();
 for(const m of text.matchAll(/\b([CE])(\d{3,})(?:[–—-]\s*\1(\d{3,}))?\b/g)){
  const start=Number(m[2]),end=m[3]?Number(m[3]):start;
  if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||end<start||end-start>100){out.add(m[0]);continue}
  for(let n=start;n<=end;n++)out.add(m[1]+String(n).padStart(m[2].length,"0"));
 }
 for(const m of text.matchAll(/\b(?:R\d{3,}|T\d{2,})\b/g))out.add(m[0]);
 return sorted(out);
}
function registry(sourceText,claims,recommendations,themes,aliasData){
 const sourceMap=new Map(),nodes=new Map(),reverse=new Map(),urlIndex=new Map();
 function add(id,kind,deps,metadata){
  check(!nodes.has(id),"Duplicate graph record "+id);
  nodes.set(id,{id,kind,deps:sorted(deps),metadata});
  reverse.set(id,new Set());
 }
 for(const m of sourceText.matchAll(/^## (E\d{3,})[ \t]*\r?\n([^\r\n]+)/gm)){
  const id=m[1],identity=m[2].trim();
  check(identity,"Missing source identity "+id);
  const links=locators(identity);
  check(links.length>0,"Missing identity locator "+id);
  const record={id,identity,locators:links};
  sourceMap.set(id,record);add(id,"source",[],record);
  for(const u of links){if(!urlIndex.has(u))urlIndex.set(u,new Set());urlIndex.get(u).add(id)}
 }
 check(sourceMap.size>0,"Empty source map");
 for(const c of claims){
  check(CLAIM.test(c.id)&&Array.isArray(c.sources)&&c.sources.length,"Invalid claim");
  add(c.id,"claim",c.sources,c);
 }
 for(const r of recommendations){
  check(REC.test(r.id)&&Array.isArray(r.sources)&&Array.isArray(r.claims),"Invalid recommendation");
  add(r.id,"recommendation",[...r.sources,...r.claims],r);
 }
 for(const t of themes){
  check(THEME.test(t.id)&&Array.isArray(t.claims),"Invalid theme");
  add(t.id,"theme",t.claims,t);
 }
 for(const n of nodes.values())for(const dep of n.deps){
  check(nodes.has(dep),"Dangling graph dependency "+n.id+" -> "+dep);
  const expected=n.kind==="claim"?["source"]:n.kind==="recommendation"?["source","claim"]:n.kind==="theme"?["claim"]:[];
  check(expected.includes(nodes.get(dep).kind),"Unexpected graph edge "+n.id+" -> "+dep);
  reverse.get(dep).add(n.id);
 }
 const membership=new Map();
 for(const g of aliasData?.groups||[]){
  check(SOURCE.test(g.canonical)&&Array.isArray(g.aliases)&&g.aliases.length&&typeof g.reason==="string"&&g.reason.trim(),"Invalid alias group");
  const ids=[g.canonical,...g.aliases];
  check(ids.length===new Set(ids).size&&ids.every(id=>sourceMap.has(id)&&!membership.has(id)),"Alias group overlap or unknown source");
  // A declared common identity must share a literal identity-line locator.
  const common=sourceMap.get(g.canonical).locators.filter(u=>ids.every(id=>sourceMap.get(id).locators.includes(u)));
  check(common.length>0,"Alias group lacks shared identity locator "+g.canonical);
  for(const id of ids)membership.set(id,{canonical:g.canonical,members:sorted(ids)});
 }
 function group(id){return membership.get(id)||{canonical:id,members:[id]}}
 return {sourceMap,nodes,reverse,urlIndex,group};
}
function stripInlineCode(s){
 // Match backtick runs to a closing run of the same length; unmatched runs stay visible.
 let out="",i=0;
 while(i<s.length){
  if(s[i]!=="`"){out+=s[i++];continue}
  let j=i;while(s[j]==="`")j++;
  const length=j-i;let p=j,close=-1;
  while(p<s.length){
   if(s[p]!=="`"){p++;continue}
   let q=p;while(s[q]==="`")q++;
   if(q-p===length){close=p;break}
   p=q;
  }
  if(close<0){out+=s.slice(i,j);i=j;continue}
  out+=" ".repeat(close+length-i);i=close+length;
 }
 return out;
}
function scanDocument(path,body,reg){
 check(typeof path==="string"&&path.endsWith(".md")&&typeof body==="string","Invalid Markdown input");
 const rows=body.split(/\r?\n/),defs=new Map(),uses=new Map(),passages=[],issues=[];
 const headings=[];let fence=null,comment=false,inReferences=false,lastHeading=null;
 function issue(line,kind,detail){issues.push({line,kind,detail})}
 function visible(raw){
  let out="",i=0;
  while(i<raw.length){
   if(comment){
    const j=raw.indexOf("-->",i);
    if(j<0)return out+" ".repeat(raw.length-i);
    out+=" ".repeat(j+3-i);i=j+3;comment=false;
   }else{
    const j=raw.indexOf("<!--",i);
    if(j<0)return out+raw.slice(i);
    out+=raw.slice(i,j)+"    ";i=j+4;comment=true;
   }
  }
  return out;
 }
 function addUse(k,n){if(!uses.has(k))uses.set(k,[]);uses.get(k).push(n)}
 for(let i=0;i<rows.length;i++){
  const n=i+1,raw=rows[i];
  const fm=raw.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
  if(fence){if(fm&&fm[1][0]===fence.char&&fm[1].length>=fence.length&&!fm[2].trim())fence=null;continue}
  if(!comment&&fm){fence={char:fm[1][0],length:fm[1].length};continue}
  if(/^ {4}|^\t/.test(raw))continue;
  const line=stripInlineCode(visible(raw));
  const hm=line.match(/^ {0,3}(#{1,6})\s+(.+?)\s*#*\s*$/);
  if(hm){
   const level=hm[1].length,title=hm[2].trim();
   while(headings.length&&headings[headings.length-1].level>=level)headings.pop();
   headings.push({level,title,line:n});
   inReferences=headings.some(h=>/^(references|bibliography|works cited)$/i.test(h.title));
   lastHeading={line:n,title,level};
  }
  const dm=line.match(DEF);
  if(dm){
   const key=dm[1].toLowerCase(),source=key.startsWith("hc-e")?key.slice(3).toUpperCase():null;
   if(defs.has(key))issue(n,"duplicate-footnote-definition",key);
   else defs.set(key,{line:n,source,locators:locators(dm[2])});
   if(source&&!reg.sourceMap.has(source))issue(n,"unknown-footnote-source",source);
   if(!source)issue(n,"provisional-footnote-definition",key);
   if(!inReferences)issue(n,"definition-outside-reference-section",key);
   continue;
  }
  const keys=[...line.matchAll(FOOT)].map(m=>m[1].toLowerCase());
  for(const k of keys)addUse(k,n);
  if(inReferences||!line.trim())continue;
  const evidence=[],unresolved=[];
  const attach=(id,kind,token)=>evidence.push({id,kind,token});
  for(const k of sorted(keys)){
   if(k.startsWith("hc-e")){
    const id=k.slice(3).toUpperCase();
    if(reg.sourceMap.has(id))attach(id,"canonical-footnote",k);
    else unresolved.push({kind:"unknown-footnote",token:k});
   }else unresolved.push({kind:"provisional-footnote",token:k});
  }
  const clean=line.replace(FOOT,"").replace(/https?:\/\/[^\s<>\[\]`"']+/g," ");
  for(const id of explicit(clean)){
   if(reg.nodes.has(id))attach(id,"explicit-id",id);
   else unresolved.push({kind:"unresolved-id",token:id});
  }
  for(const u of locators(line)){
   if(/^https?:\/\/github\.com\/KAVentures\/healthcare-2040(?:\/|$)/i.test(u))continue;
   if(/^https?:\/\/(?:localhost|example\.(?:com|org|net))(?:[:/]|$)/i.test(u))continue;
   const match=[...(reg.urlIndex.get(u)||[])].sort();
   if(match.length===1)attach(match[0],"exact-identity-locator",u);
   else if(match.length>1){
    const groups=sorted(match.map(id=>reg.group(id).canonical));
    if(groups.length===1)attach(groups[0],"declared-alias-locator",u);
    else unresolved.push({kind:"ambiguous-identity-locator",token:u,candidates:match});
   }else unresolved.push({kind:"unregistered-exact-locator",token:u});
  }
  // Heading source markers are standalone links with exact heading context, not attribution of the entire section.
  const sourceMarker=/^\s*Source:\s*\[\^hc-/i.test(line)&&lastHeading&&rows.slice(lastHeading.line,i).every(x=>!x.trim());
  if(evidence.length||unresolved.length)passages.push({
   line:n,heading:headings.map(h=>h.title),headingLine:sourceMarker?lastHeading.line:null,
   kind:sourceMarker?"heading-source-marker":hm?"heading":"line",
   evidence:dedupEvidence(evidence),unresolved,
   excerpt:raw.trim().slice(0,320)
  });
 }
 for(const [k,lines] of uses)if(!defs.has(k))issue(lines[0],"missing-footnote-definition",k);
 for(const [k,d] of defs)if(!uses.has(k))issue(d.line,"unused-footnote-definition",k);
 if(fence)issue(rows.length,"unclosed-code-fence",fence.char);
 if(comment)issue(rows.length,"unclosed-html-comment","<!--");
 for(const p of passages)for(const e of p.evidence)if(e.kind==="canonical-footnote"&&!defs.has(e.token))e.kind="canonical-footnote-without-definition";
 for(const p of passages)for(const u of p.unresolved)if(u.kind==="provisional-footnote"){
  const d=defs.get(u.token);
  if(d){u.locators=d.locators;u.candidateSourceIds=sorted(d.locators.flatMap(l=>[...(reg.urlIndex.get(l)||[])]))}
 }
 return {path,lines:rows.length,passages,definitions:defs.size,issues};
}
function dedupEvidence(list){
 const m=new Map();for(const e of list)m.set(e.id+"|"+e.kind+"|"+e.token,e);
 return [...m.values()].sort((a,b)=>a.id.localeCompare(b.id)||a.kind.localeCompare(b.kind)||a.token.localeCompare(b.token));
}
function indexDocuments(documents,reg){
 const paths=new Set(),results=[];
 for(const d of documents){
  check(!paths.has(d.path),"Duplicate document "+d.path);paths.add(d.path);
  results.push(scanDocument(d.path,d.content,reg));
 }
 return results.sort((a,b)=>a.path.localeCompare(b.path));
}
function closure(reg,triggers){
 check(Array.isArray(triggers)&&triggers.length>0,"At least one trigger required");
 const roots=sorted(triggers);for(const id of roots)check(reg.nodes.has(id),"Unknown trigger "+id);
 const paths=new Map();
 for(const id of roots){
  const starts=reg.nodes.get(id).kind==="source"?reg.group(id).members:[id];
  const seen=new Map(),queue=[];
  for(const a of starts){const p=a===id?[id]:[id,a];seen.set(a,p);queue.push(a)}
  for(let i=0;i<queue.length;i++)for(const child of sorted(reg.reverse.get(queue[i])||[])){
   if(!seen.has(child)){seen.set(child,[...seen.get(queue[i]),child]);queue.push(child)}
  }
  for(const [target,path] of seen){if(!paths.has(target))paths.set(target,[]);paths.get(target).push({trigger:id,path})}
 }
 return paths;
}
function impact(index,reg,triggers){
 const paths=closure(reg,triggers),matches=[];
 for(const doc of index)for(const p of doc.passages){
  const reasons=[];
  for(const e of p.evidence){
   const records=paths.get(e.id);
   if(!records)continue;
   for(const a of records)reasons.push({record:e.id,kind:e.kind,token:e.token,trigger:a.trigger,path:a.path});
  }
  // Provisional exact-locator candidates are NOT promoted into established source identities.
  for(const u of p.unresolved)for(const id of (u.candidateSourceIds||u.candidates||[])){
   const records=paths.get(id);
   if(records)for(const a of records)reasons.push({record:id,kind:"unresolved-locator-candidate",token:u.token,trigger:a.trigger,path:a.path});
  }
  if(reasons.length){
   const keys=new Map();for(const x of reasons)keys.set(JSON.stringify(x),x);
   matches.push({path:doc.path,line:p.line,heading:p.heading,headingLine:p.headingLine,kind:p.kind,
    excerpt:p.excerpt,reasons:[...keys.values()]});
  }
 }
 return {triggers:sorted(triggers),registeredAffected:[...paths.entries()].sort(([a],[b])=>a.localeCompare(b)).map(([id,paths])=>({id,paths})),
  documents:sorted(matches.map(x=>x.path)).length,passages:matches,
  notice:"Candidate dependency paths and direct textual anchors; no inference of claim support, materiality, clinical impact or required correction."};
}
function inventory(index,reg){
 const direct=new Set(),claimMentions=new Set(),issues={},unresolved={},docs=[];
 for(const d of index){
  const sources=new Set(),claims=new Set();let anchorCount=0,unresolvedCount=0;
  for(const p of d.passages){
   for(const e of p.evidence){
    anchorCount++;
    if(reg.sourceMap.has(e.id)){sources.add(e.id);direct.add(e.id)}
    if(CLAIM.test(e.id)){claims.add(e.id);claimMentions.add(e.id)}
   }
   for(const u of p.unresolved){unresolved[u.kind]=(unresolved[u.kind]||0)+1;unresolvedCount++}
  }
  for(const i of d.issues)issues[i.kind]=(issues[i.kind]||0)+1;
  docs.push({path:d.path,lines:d.lines,passages:d.passages.length,anchors:anchorCount,
    directSources:sources.size,explicitClaims:claims.size,unresolvedAnchors:unresolvedCount,footnoteDefinitions:d.definitions,issues:d.issues.length});
 }
 return {documents:index.length,lines:docs.reduce((s,d)=>s+d.lines,0),passages:docs.reduce((s,d)=>s+d.passages,0),
  explicitAnchors:docs.reduce((s,d)=>s+d.anchors,0),directSourceIds:sorted(direct),explicitClaimIds:sorted(claimMentions),
  sourceIdsWithoutDirectAnchor:sorted([...reg.sourceMap.keys()].filter(x=>!direct.has(x))),
  issues,unresolved,byDocument:docs,
  notice:"Scope-limited lexical inventory; unlinked sources may occur in omitted documents, related sources or unmarked prose. Counts are not scientific citation completeness."};
}
export {locators,explicit,registry,stripInlineCode,scanDocument,indexDocuments,closure,impact,inventory};
