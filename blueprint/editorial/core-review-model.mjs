// Pinned lexical review coverage. Never interprets a citation or assigns scientific approval.
import {inspectBook, EDITIONS} from "./review-map-model.mjs";
const unique=xs=>[...new Set(xs)].sort();
const insist=(ok,message)=>{if(!ok)throw Error(message);};
const words=s=>s.trim()?s.trim().split(/\s+/).length:0;
const canonical=/\[\^hc-(e\d+)\](?!:)/gi;
const allNotes=/\[\^([^\]]+)\](?!:)/g;
const cueNumber=/\d+(?:[.,]\d+)?\s*(?:%|percentage points?|million|billion|days?|weeks?|months?|years?|hours?|minutes?|seconds?|patients?|participants?|studies|trials?|clinicians?|hospitals?|FTEs?|SEK|USD|EUR)\b|\d+\s*%|\b(?:95|99)\s*%?\s*CI\b|\b\d+\/\d+\b/i;
const cueDomain=/\b(?:trials?|studies|study|review|randomi[sz]ed|observational|evidence|mortality|morbidity|adverse|harm|accuracy|sensitivity|specificity|costs?|expenditure|regulation|law|legal|authori[sz]ation|prevalence|risk|estimate|rates?|statistics|reported|found|demonstrated)\b/i;
const link=(ref,e,start,end,scope="BOOK")=>"https://github.com/KAVentures/healthcare-2040/blob/"+ref+"/blueprint/"+e+"/"+scope+".md#L"+start+(start===end?"":"-L"+end);
function explicitClaims(text){
 const out=[];for(const m of text.matchAll(/\bC(\d{3,})(?:[–—-]\s*C(\d{3,}))?\b/g)){
  const start=Number(m[1]),end=Number(m[2]??m[1]);if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||end<start||end-start>100){out.push("C"+m[1]);if(m[2])out.push("C"+m[2]);continue;}
  for(let n=start;n<=end;n++)out.push("C"+String(n).padStart(m[1].length,"0"));
 }return unique(out);
}
// Every line in scope is either in a review unit or an explicitly counted exclusion.
function classify(body,edition,scope){
 const raw=body.split(/\r?\n/),rows=[],headings=[];let fence=null,comment=false;
 for(let i=0;i<raw.length;i++){
  const n=i+1,s=raw[i],marker=s.match(/^ {0,3}(\x60{3,}|~{3,})(.*)$/);
  if(fence){rows.push({n,text:"",kind:"fenced-code"});if(marker&&marker[1][0]===fence[0]&&marker[1].length>=fence.length&&!marker[2].trim())fence=null;continue;}
  if(!comment&&marker){fence=marker[1];rows.push({n,text:"",kind:"fenced-code"});continue;}
  let visible="",p=0;while(p<s.length){if(comment){let j=s.indexOf("-->",p);if(j<0)break;comment=false;p=j+3;}else{let j=s.indexOf("<!--",p);if(j<0){visible+=s.slice(p);break;}visible+=s.slice(p,j);comment=true;p=j+4;}}
  const text=visible.trim();let kind="prose";
  if(!text)kind=s.trim()?"comment":"blank";
  else{const h=text.match(/^(#{1,6})[ \t]+(.+?)\s*$/);
   if(h){kind="heading";headings.push({n,level:h[1].length,title:h[2].replace(/[ \t]+#+[ \t]*$/,"")});}
   else if(/^\[\^[^\]]+\]:/.test(text))kind="definition";
   else if(/^\|.*\|$/.test(text))kind=text.split("|").slice(1,-1).every(x=>/^:?-{3,}:?$/.test(x.trim()))?"table-separator":"table";
   else if(/^(?:[-*+]|\d+[.)])\s+/.test(text))kind="list";
   else if(/^(?:---+|\*\*\*+|___+)$/.test(text))kind="divider";
  }rows.push({n,text,kind});
 }
 insist(!fence&&!comment,"Unterminated fence or comment: "+edition);
 const h2=headings.filter(h=>h.level===2),core=h2.filter(h=>/^(?:[1-9]|10)\.\s/.test(h.title));
 insist(core.length===10&&core.every((h,i)=>h.title.startsWith((i+1)+". ")),"Core headings missing, duplicated or out of order: "+edition);
 if(scope==="CORE"&&edition==="policymakers"){const extra=h2.filter(h=>/^4A\.\s/.test(h.title));insist(extra.length===1&&extra[0].n>core[3].n&&extra[0].n<core[4].n,"Core policy chapter 4A missing or misplaced");core.splice(4,0,extra[0]);}
 if(edition==="policymakers"){const exec=h2.filter(h=>h.title==="Executive synthesis");insist(exec.length===1&&exec[0].n<core[0].n,"Executive synthesis missing or misplaced");core.unshift(exec[0]);}
 for(let i=0;i<core.length-1;i++)insist(h2[h2.indexOf(core[i])+1]===core[i+1],"Unexpected level-two boundary inside core: "+edition);
 const sections=core.map(h=>({title:h.title,start:h.n,end:(h2[h2.indexOf(h)+1]?.n??(raw.length+1))-1}));
 return {raw,rows,sections};
}
export function compileCore({revision,books,blobs,sourceText,claims,assignments,scope="BOOK"}){
 insist(["BOOK","CORE"].includes(scope),"Unknown manuscript scope");
 insist(typeof revision==="string"&&/^[a-f0-9]{40}$/.test(revision),"Exact commit SHA required");
 const sourceList=[...sourceText.matchAll(/^## (E\d+)[ \t]*\r?$/gm)].map(x=>x[1]),sourceSet=new Set(sourceList);
 insist(sourceList.length&&sourceList.length===sourceSet.size,"Empty or duplicate source register");
 const claimMap=new Map(),bySource=new Map();
 for(const c of claims){insist(/^C\d+$/.test(c.id)&&!claimMap.has(c.id)&&Array.isArray(c.sources)&&c.sources.length&&c.sources.every(s=>sourceSet.has(s)),"Invalid claim "+c.id);claimMap.set(c.id,c);for(const s of c.sources){if(!bySource.has(s))bySource.set(s,[]);bySource.get(s).push(c.id);}}
 const packages=new Set(assignments.packages.map(p=>p.id)),assignmentMap=new Map();
 for(const a of assignments.claims){insist(!assignmentMap.has(a.claim)&&claimMap.has(a.claim)&&packages.has(a.package),"Invalid assignment "+a.claim);assignmentMap.set(a.claim,a.package);}insist(assignmentMap.size===claimMap.size,"Incomplete assignment coverage");
 const units=[],summary={};let counter=0;
 for(const e of EDITIONS){
  const body=books[e];insist(typeof body==="string"&&/^[a-f0-9]{40}$/.test(blobs[e]??""),"Missing book or blob "+e);
  const check=inspectBook(body,sourceSet);insist(!check.errors.length,"Manuscript footnote gate "+e+": "+JSON.stringify(check.errors));
  const {raw,rows,sections}=classify(body,e,scope),local=[],chapters=[];
  for(const s of sections){
   const chapter={...s,words:words(raw.slice(s.start-1,s.end).join("\n")),units:0,cited:0,uncited:0,cueUncited:0,occurrences:0,excludedLines:{heading:0,blank:0,comment:0,"fenced-code":0,"table-separator":0,divider:0,definition:0},sourceIds:[]};
   let active=null,subheading="";
   const flush=()=>{if(!active)return;const text=active.rows.map(x=>x.text).join("\n"),refs=[...text.matchAll(canonical)].map(x=>x[1].toUpperCase()),ids=unique(refs),other=unique([...text.matchAll(allNotes)].map(x=>x[1].toLowerCase()).filter(x=>!/^hc-e\d+$/.test(x))),explicit=explicitClaims(text),related=unique(ids.flatMap(x=>bySource.get(x)??[])),linked=unique([...explicit.filter(x=>claimMap.has(x)),...related]),clean=text.replace(/https?:\/\/[^\s)\]>]+/g," ").replace(/\b[CE]\d{3,}\b/g," ").replace(allNotes," "),cues=[];
    if(cueNumber.test(clean))cues.push("numerical-expression");if(cueDomain.test(clean))cues.push("research-or-decision-language");
    const start=active.rows[0].n,end=active.rows.at(-1).n,u={id:"U"+String(++counter).padStart(4,"0"),edition:e,chapter:s.title,subheading:active.subheading,kind:active.kind,start,end,link:link(revision,e,start,end,scope),excerpt:text.replace(/\s+/g," ").slice(0,240),canonicalSourceIds:ids,canonicalOccurrences:refs.length,otherFootnotes:other,explicitClaimIds:explicit,unregisteredExplicitIds:explicit.filter(x=>!claimMap.has(x)),sourceRelatedClaimCandidates:related,proposedPackages:unique(linked.map(x=>assignmentMap.get(x))),lexicalCues:cues,reviewStatus:"unreviewed"};
    units.push(u);local.push(u);chapter.units++;chapter.occurrences+=refs.length;chapter.sourceIds.push(...ids);if(ids.length)chapter.cited++;else{chapter.uncited++;if(cues.length)chapter.cueUncited++;}active=null;
   };
   for(let n=s.start;n<=s.end;n++){const row=rows[n-1];insist(row,"Missing line ledger");if(!["prose","table","list"].includes(row.kind)){flush();chapter.excludedLines[row.kind]++;if(row.kind==="heading"&&n!==s.start)subheading=row.text.replace(/^#+\s+/,"");insist(row.kind!=="definition","Footnote definition inside core");continue;}if(row.kind!=="prose"){flush();active={kind:row.kind,subheading,rows:[row]};flush();continue;}if(!active||active.kind!=="prose"||active.rows.at(-1).n!==n-1){flush();active={kind:"prose",subheading,rows:[]};}active.rows.push(row);}
   flush();chapter.sourceIds=unique(chapter.sourceIds);const coverage=local.filter(u=>u.chapter===s.title).reduce((sum,u)=>sum+u.end-u.start+1,0)+Object.values(chapter.excludedLines).reduce((sum,v)=>sum+v,0);insist(coverage===s.end-s.start+1,"Core line coverage mismatch "+e+":"+s.title);chapters.push(chapter);
  }
  summary[e]={blob:blobs[e],words:chapters.reduce((s,c)=>s+c.words,0),units:local.length,cited:local.filter(u=>u.canonicalSourceIds.length).length,uncited:local.filter(u=>!u.canonicalSourceIds.length).length,cueUncited:local.filter(u=>!u.canonicalSourceIds.length&&u.lexicalCues.length).length,sourceIds:unique(local.flatMap(u=>u.canonicalSourceIds)),occurrences:local.reduce((s,u)=>s+u.canonicalOccurrences,0),chapters};
 }
 const sources=unique(units.flatMap(u=>u.canonicalSourceIds)),shared=sources.filter(s=>EDITIONS.every(e=>summary[e].sourceIds.includes(s)));
 return {schemaVersion:1,revision,...(scope==="CORE"?{scope}:{}),notice:"All units are unreviewed. Lexical coverage and cues do not establish factual assertions, citation completeness, evidence support or safety. Pinned lines require review in context.",summary,totals:{units:units.length,cited:units.filter(u=>u.canonicalSourceIds.length).length,uncited:units.filter(u=>!u.canonicalSourceIds.length).length,cueUncited:units.filter(u=>!u.canonicalSourceIds.length&&u.lexicalCues.length).length,distinctSourceIds:sources.length,sharedAcrossThree:shared.length,occurrences:units.reduce((s,u)=>s+u.canonicalOccurrences,0),unregisteredExplicitIds:unique(units.flatMap(u=>u.unregisteredExplicitIds)),noncanonicalFootnotes:unique(units.flatMap(u=>u.otherFootnotes))},sharedSourceIds:shared,units};
}
export function renderReport(d){
 const t=d.totals,r=d.revision,scope=d.scope??"BOOK";let out="# Core manuscript review coverage — pinned dossier\n\n**Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance.**\n\nPinned revision ["+r.slice(0,12)+"](https://github.com/KAVentures/healthcare-2040/tree/"+r+"). Lexical review coverage only; no source support, independent appraisal or clinical authorization follows. The [machine-readable queue]("+ (scope==="CORE"?"CORE_QUEUE.json":"QUEUE.json") +") includes every classified core review unit, even without a canonical footnote.\n\n| Edition | Core words | Review units | With canonical footnote | Without canonical footnote | Without canonical footnote + lexical cue | Source IDs | Occurrences |\n|---|---:|---:|---:|---:|---:|---:|---:|\n";
 for(const e of EDITIONS){let s=d.summary[e];out+="| "+e+" | "+s.words+" | "+s.units+" | "+s.cited+" | "+s.uncited+" | "+s.cueUncited+" | "+s.sourceIds.length+" | "+s.occurrences+" |\n";}
 out+="| Combined | "+EDITIONS.reduce((sum,e)=>sum+d.summary[e].words,0)+" | "+t.units+" | "+t.cited+" | "+t.uncited+" | "+t.cueUncited+" | "+t.distinctSourceIds+" | "+t.occurrences+" |\n\n"+t.sharedAcrossThree+" source IDs occur in all three cores. Source IDs are not independent publications or trials. Numerical/research/decision-language cues are deliberately broad and can flag scenarios, proposals and descriptions. Unflagged text still requires human review. Neither a footnote nor its absence alone determines whether a passage is adequately supported.\n\n## Chapter work allocation\n\n| Edition | Pinned chapter | Units | Cited units | Uncited units | Uncited + cue |\n|---|---|---:|---:|---:|---:|\n";
 for(const e of EDITIONS)for(const c of d.summary[e].chapters)out+="| "+e+" | ["+c.title.replaceAll("|","\\|")+"]("+link(r,e,c.start,c.end,scope)+") | "+c.units+" | "+c.cited+" | "+c.uncited+" | "+c.cueUncited+" |\n";
 out+="\n## Review protocol\n\n1. Review every unit, prioritizing shared-source, safety, legal, economic and clinical claims; use cue-bearing uncited passages as an additional queue, not a verdict.\n2. Record exact assertion, type, citation necessity, source identity and passage, population, comparator, endpoint, uncertainty, limitations, conflicts and applicability; review sources cited by adjacent material separately.\n3. Record disposition and qualified independent reviewer; resolve material disagreements and correct all affected editions. An uncited proposal or clearly fictional calculation may not need an external citation, but its assumptions and status must be clear.\n4. Review excluded headings, code/comments where relevant, and the specialist library separately. The core docket does not establish full-project readiness.\n5. Re-run structural checks and regenerate against a new exact commit; never reuse an old reviewer conclusion automatically after a material change.\n\nUnregistered explicit claim identifiers in this lexical scope: "+(t.unregisteredExplicitIds.join(", ")||"none")+". Noncanonical footnotes: "+(t.noncanonicalFootnotes.join(", ")||"none")+". Neither count alone establishes evidence quality.\n\nNo independent reviews are recorded here. See [review protocol](../EXTERNAL_REVIEW_PROTOCOL.md), [release checklist](../RELEASE_CHECKLIST.md) and [evidence policy](../../../EVIDENCE_POLICY.md).\n";return out;
}
