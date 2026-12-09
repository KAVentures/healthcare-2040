// Lexical review routing only. No scientific appraisal, claim validation or status change.
const uniq=xs=>[...new Set(xs)].sort();
const assert=(x,msg)=>{if(!x)throw Error(msg);};
const editions=["policymakers","healthcare-professionals","public"];
export function compileIntegrityRoutes({revision,triage,sourceText,claims,themes,assignments,books}){
 assert(/^[0-9a-f]{40}$/.test(revision),"invalid revision");
 const sourceIds=[...sourceText.matchAll(/^## (E\d+)\s*$/gm)].map(x=>x[1]),sourceSet=new Set(sourceIds);
 assert(sourceIds.length===sourceSet.size,"duplicate source ID");
 const claimSet=new Set(claims.map(x=>x.id)),byAssignment=new Map(assignments.map(x=>[x.claim,x]));
 assert(claimSet.size===claims.length,"duplicate claim ID");
 assert(byAssignment.size===assignments.length,"duplicate assignment");
 const issues=[];
 for(const line of triage.split(/\r?\n/)){
  const match=line.match(/^\|\s*(SI-\d{3})\s*\|\s*(\[[^\|]+)\|/);
  if(!match)continue;
  const ids=uniq([...match[2].matchAll(/\[(E\d+)\]\(\.\.\/SOURCES\.md#e\d+\)/g)].map(x=>x[1]));
  assert(ids.length>0,"empty source scope "+match[1]);
  for(const id of ids)assert(sourceSet.has(id),"unknown source "+id);
  assert(!issues.some(x=>x.id===match[1]),"duplicate issue "+match[1]);
  const cs=claims.filter(c=>c.sources.some(s=>ids.includes(s))).map(c=>c.id).sort();
  const ts=themes.filter(t=>t.claims.some(c=>cs.includes(c))).map(t=>t.id).sort();
  const packages=uniq(cs.map(id=>{assert(byAssignment.has(id),"missing assignment "+id);return byAssignment.get(id).package;}));
  const citations={};
  for(const e of editions){
   assert(typeof books[e]==="string","missing manuscript "+e);
   citations[e]={occurrences:0,locations:[]};
   let fenced=false,comment=false;
   for(const [i,raw] of books[e].split(/\r?\n/).entries()){
    if(/^\s*(?:\x60{3,}|~{3,})/.test(raw)){fenced=!fenced;continue;}
    if(fenced)continue;
    let visible="",at=0;
    while(at<raw.length){
     if(comment){const j=raw.indexOf("-->",at);if(j<0)break;comment=false;at=j+3;}
     else{const j=raw.indexOf("<!--",at);if(j<0){visible+=raw.slice(at);break;}visible+=raw.slice(at,j);comment=true;at=j+4;}
    }
    if(/^\s*\[\^[^\]]+\]:/.test(visible))continue;
    const matches=[...visible.matchAll(/\[\^hc-(e\d+)\](?!:)/gi)].map(x=>x[1].toUpperCase()).filter(x=>ids.includes(x));
    if(matches.length){
     citations[e].occurrences+=matches.length;
     citations[e].locations.push({line:i+1,sources:uniq(matches),occurrences:matches.length});
    }
   }
  }
  issues.push({id:match[1],sources:ids,claims:cs,themes:ts,packages,citations});
 }
 assert(issues.length>0,"no issue rows");
 issues.sort((a,b)=>a.id.localeCompare(b.id));
 return {schemaVersion:1,revision,notice:"Direct lexical source-family routing only; no scientific sign-off. Citations are candidate review locations, not proof of support. No transitive dependency coverage.",issues};
}
export function renderIntegrityRoutes(result){
 const list=xs=>xs.length?xs.join(", "):"—";
 const links=(e,route)=>route.locations.map(x=>"[L"+x.line+"](https://github.com/KAVentures/healthcare-2040/blob/"+result.revision+"/blueprint/"+e+"/BOOK.md#L"+x.line+")").join(", ");
 let out="# Current source-integrity reviewer routing\n\nPinned manuscript and register revision: \`"+result.revision+"\`.\n\n"+result.notice+" Historical triage entries retain their original scope; linked sources not explicitly present in an issue row are not silently added. Citation definitions, comments and fenced code are excluded by a bounded lexical parser. Repeated occurrences on the same line are counted separately. No issue is closed by this report.\n\n| Issue | Explicit family | Direct claims | Themes | Reviewer packages | Policy uses | Professional uses | Public uses |\n|---|---|---|---|---|---:|---:|---:|\n";
 for(const i of result.issues)out+="| "+[i.id,list(i.sources),list(i.claims),list(i.themes),list(i.packages),...editions.map(e=>i.citations[e].occurrences)].join(" | ")+" |\n";
 out+="\n## Candidate manuscript locations\n\n";
 for(const i of result.issues){out+="### "+i.id+"\n\n";for(const e of editions){const c=i.citations[e];out+="- "+e+": "+c.occurrences+" lexical citation occurrence(s); "+(links(e,c)||"no direct inline citation found")+".\n";}out+="\n";}
 return out;
}
