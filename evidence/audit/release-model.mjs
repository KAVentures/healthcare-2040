export function compile(input){
 const {sourceText,claims,recommendations,themes,assignments}=input;
 const errors=[],warnings=[],assert=(ok,message)=>{if(!ok)errors.push(message)};
 const uniq=x=>[...new Set(x)].sort(),list=x=>Array.isArray(x)?x:[];
 const nodes=new Map(),edges=new Map();
 function register(kind,id,pattern,record,deps){if(typeof id!=="string"||!pattern.test(id)){errors.push(`invalid ${kind} id`);return}if(nodes.has(id)){errors.push(`duplicate ${id}`);return}nodes.set(id,{kind,record});edges.set(id,uniq(deps));}
 const pieces=sourceText.split(/^## (E\d+)[ \t]*\r?$/m);
 const locators=new Map(),sourceList=[];
 const publicationKeys=line=>{const out=new Set();for(const m of line.matchAll(/https?:\/\/[^\s<>"\]]+/g)){const u=m[0].replace(/[.,;)]$/,""),doi=u.match(/^https:\/\/doi\.org\/(10\.\d{4,9}\/[A-Za-z0-9._;()/:+-]+)$/i),pmid=u.match(/^https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)\/?$/);if(doi)out.add("doi:"+doi[1].toLowerCase());if(pmid)out.add("pmid:"+pmid[1]);}return [...out].sort();};
 for(let i=1;i<pieces.length;i+=2){const id=pieces[i],body=pieces[i+1].split(/^## /m)[0].trim();const match=body.match(/https?:\/\/[^\s<>"\]]+/);const locator=match?match[0].replace(/[.,;)]$/,""):null;assert(!!locator,`${id}: missing primary locator`);sourceList.push({id,locator,publicationKeys:publicationKeys(body.split(/\r?\n/,1)[0])});register("source",id,/^E\d+$/, {id,locator},[]);if(locator){if(!locators.has(locator))locators.set(locator,[]);locators.get(locator).push(id);}}
 assert(sourceList.length>0,"empty source register");
 function links(row,key,pattern,required=false){const v=row[key];assert(Array.isArray(v),`${row.id}: ${key} not array`);const arr=list(v);assert(!required||arr.length>0,`${row.id}: missing ${key}`);assert(arr.every(x=>typeof x==="string"&&pattern.test(x)),`${row.id}: invalid ${key}`);assert(new Set(arr).size===arr.length,`${row.id}: duplicate ${key}`);return arr.filter(x=>typeof x==="string");}
 for(const c of claims){for(const k of ["text","type","design","status","certainty","limitations","locator"])assert(typeof c[k]==="string"&&c[k].trim().length>0,`${c.id}: missing ${k}`);register("claim",c.id,/^C\d+$/,c,links(c,"sources",/^E\d+$/,true));}
 for(const r of recommendations){const s=links(r,"sources",/^E\d+$/),c=links(r,"claims",/^C\d+$/);assert(s.length+c.length>0,`${r.id}: no evidence links`);register("recommendation",r.id,/^R\d+$/,r,[...s,...c]);}
 for(const t of themes)register("theme",t.id,/^T\d+$/,t,links(t,"claims",/^C\d+$/));
 const reverse=new Map([...nodes.keys()].map(id=>[id,[]]));
 for(const [id,deps] of edges)for(const d of deps){assert(nodes.has(d),`${id}: dangling ${d}`);if(nodes.has(d))reverse.get(d).push(id);}
 for(const a of reverse.values())a.sort();
 const ids=kind=>[...nodes.entries()].filter(([,n])=>n.kind===kind).map(([id])=>id).sort();
 function impact(start){const paths=new Map([[start,[start]]]),q=[start];for(let i=0;i<q.length;i++)for(const target of reverse.get(q[i])||[])if(!paths.has(target)){paths.set(target,[...paths.get(q[i]),target]);q.push(target);}paths.delete(start);return [...paths.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([id,path])=>({id,kind:nodes.get(id).kind,path}));}
 const packageMap=new Map();for(const p of assignments.packages){assert(!packageMap.has(p.id),`duplicate package ${p.id}`);packageMap.set(p.id,p);}
 const assignmentMap=new Map();for(const a of assignments.claims){assert(!assignmentMap.has(a.claim),`duplicate assignment ${a.claim}`);assert(nodes.get(a.claim)?.kind==="claim",`unknown assignment ${a.claim}`);assert(packageMap.has(a.package),`unknown package ${a.package}`);assignmentMap.set(a.claim,a);}
 const queue=[];
 for(const id of ids("claim")){const c=nodes.get(id).record,a=assignmentMap.get(id);assert(!!a,`${id}: no review assignment`);if(!a)continue;const themeIds=reverse.get(id).filter(x=>nodes.get(x).kind==="theme"),recIds=reverse.get(id).filter(x=>nodes.get(x).kind==="recommendation");const s=edges.get(id);
 for(const [k,v] of [["sources",s],["theme_ids",themeIds],["recommendations",recIds]])assert(JSON.stringify(uniq(list(a[k])))===JSON.stringify(uniq(v)),`${id}: stale assignment ${k}`);
 queue.push({claim:id,package:a.package,priority:a.priority,sources:s,theme_ids:themeIds,recommendations:recIds,status:a.status,scope:a.scope});}
 const sourceImpact=ids("source").map(source=>{const affected=impact(source);return {source,claims:affected.filter(x=>x.kind==="claim").length,recommendations:affected.filter(x=>x.kind==="recommendation").length,themes:affected.filter(x=>x.kind==="theme").length,affected_ids:affected.map(x=>x.id)};});
 const identityGroups=[],aliasMembership=new Map(),sourceById=new Map(sourceList.map(s=>[s.id,s]));
 for(const group of list(input.sourceAliases?.groups)){
  const members=[group.canonical,...list(group.aliases)];
  const valid=typeof group.reason==="string"&&group.reason.trim().length>0&&Array.isArray(group.aliases)&&group.aliases.length>0&&new Set(members).size===members.length&&members.every(id=>sourceById.has(id));
  assert(valid,`invalid source alias group: ${group.canonical}`);
  if(!valid)continue;
  const locator=sourceById.get(group.canonical).locator;
  const basis=group.basis??"primary_locator";
  const samePrimary=!!locator&&members.every(id=>sourceById.get(id).locator===locator);
  const samePublication=basis==="publication_key"&&typeof group.publication_key==="string"&&members.every(id=>sourceById.get(id).publicationKeys.includes(group.publication_key));
  const same=basis==="primary_locator"?samePrimary&&group.publication_key===undefined:samePublication;
  assert(same,`source alias locator mismatch: ${group.canonical}`);
  const disjoint=members.every(id=>!aliasMembership.has(id));
  assert(disjoint,`overlapping source alias group: ${group.canonical}`);
  if(!same||!disjoint)continue;
  for(const id of members)aliasMembership.set(id,group.canonical);
  identityGroups.push({canonical:group.canonical,source_ids:members.slice().sort(),locator,reason:group.reason,...(basis==="publication_key"?{basis,publication_key:group.publication_key}:{} )});
 }
 const identityImpact=identityGroups.map(g=>{
  const affected=new Set(g.source_ids.flatMap(id=>impact(id).map(x=>x.id)));
  const affected_ids=[...affected].sort();
  return {...g,claims:affected_ids.filter(id=>nodes.get(id).kind==="claim").length,recommendations:affected_ids.filter(id=>nodes.get(id).kind==="recommendation").length,themes:affected_ids.filter(id=>nodes.get(id).kind==="theme").length,affected_ids};
 });
 const inventory={nodes:nodes.size,edges:[...edges.values()].reduce((a,d)=>a+d.length,0),sources:ids("source").length,distinct_registered_primary_locators:locators.size,declared_source_alias_groups:identityGroups.length,declared_alias_source_records:identityGroups.reduce((s,g)=>s+g.source_ids.length-1,0),claims:ids("claim").length,recommendations:ids("recommendation").length,themes:ids("theme").length,sources_without_registered_dependents:ids("source").filter(x=>!reverse.get(x).length).length,claims_without_registered_downstream:ids("claim").filter(x=>!reverse.get(x).length).length};
 const duplicates=[...locators.entries()].filter(([,x])=>x.length>1).sort((a,b)=>a[0].localeCompare(b[0])).map(([locator,source_ids])=>({locator,source_ids}));
 const unresolvedDuplicates=duplicates.filter(d=>!d.source_ids.every(id=>aliasMembership.has(id)&&aliasMembership.get(id)===aliasMembership.get(d.source_ids[0])));
 for(const d of unresolvedDuplicates)warnings.push(`unreconciled repeated locator: ${d.source_ids.join(", ")}`);
 const unmapped=ids("claim").filter(x=>!reverse.get(x).some(y=>nodes.get(y).kind==="theme"));
 const count=rows=>Object.fromEntries([...new Set(rows)].sort().map(k=>[k,rows.filter(x=>x===k).length]));
 const audit={source_records:inventory.sources,claim_records:inventory.claims,recommendation_records:inventory.recommendations,theme_records:inventory.themes,claim_statuses:count(claims.map(c=>c.status)),claim_certainty:count(claims.map(c=>c.certainty)),duplicate_source_ids:[],duplicate_claim_ids:[],duplicate_recommendation_ids:[],duplicate_theme_ids:[],sources_without_primary_locator:sourceList.filter(s=>!s.locator).map(s=>s.id),duplicate_primary_locator_strings:duplicates,declared_source_alias_groups:identityGroups,unreconciled_primary_locator_groups:unresolvedDuplicates,claims_missing_source_reference:claims.filter(c=>!list(c.sources).length).map(c=>c.id),unknown_claim_source_links:[],unknown_recommendation_source_links:[],unknown_recommendation_claim_links:[],unknown_theme_claim_links:[],claims_not_in_theme_registry:unmapped,review_assignment_records:queue.length,review_package_count:assignments.packages.length,unassigned_review_claims:ids("claim").filter(x=>!assignmentMap.has(x)),duplicate_review_claims:[],unknown_review_claims:[],review_assignment_status:"Proposed assignment; independent review pending"};
 const packets=assignments.packages.map(p=>({package:p.id,title:p.title,owners:p.owners,deliverable:p.deliverable,notice:"Proposed work; not independent review or a completed extraction.",claims:queue.filter(a=>a.package===p.id).map(a=>{const c=nodes.get(a.claim).record;return {claim:c.id,priority:a.priority,proposition:c.text,design:c.design,setting:c.setting??null,comparator:c.comparator??null,outcome:c.outcome??null,existing_locator:c.locator,existing_limitations:c.limitations,evidence_status:c.status,certainty:c.certainty,sources:a.sources.map(id=>({id,locator:nodes.get(id)?.record.locator??null,preferred_source_id:aliasMembership.get(id)??id})),themes:a.theme_ids,recommendations:a.recommendations,review_status:"pending"};})}));
 return {errors,warnings,audit,inventory,sourceImpact,identityImpact,packets,queue};
}

export function outputs(r){
 if(r.errors.length)throw Error(r.errors.join("\n"));const json=x=>JSON.stringify(x,null,2)+"\n";
 const md=x=>String(x).replaceAll("|","\\|").replaceAll("\n"," ");
 const a=r.audit,i=r.inventory;
 const files={
 "evidence/audit/snapshot-2026-11-30.json":json(a),
 "evidence/living/impact/snapshot-2026-11-30.json":json({notice:"Registered graph; no scientific appraisal. Generated from canonical registers.",inventory:i,source_impact:r.sourceImpact,declared_identity_group_impact:r.identityImpact}),
 "evidence/living/impact/SNAPSHOT.md":"# Current structural inventory — evidence release audit\n\nGenerated from canonical registries; not a count of clinical effects. Legacy snapshot filenames are retained for stable links.\n\n| Quantity | Count |\n|---|---:|\n"+Object.entries(i).map(([k,v])=>`| ${k.replaceAll("_"," ")} | ${v} |`).join("\n")+"\n\n[Machine-readable inventory](snapshot-2026-11-30.json). Unmapped records require editorial investigation; independent appraisal remains pending.\n",
 "evidence/audit/REVIEW_ASSIGNMENTS.md":"# Complete claim-to-review assignment\n\nGenerated from the current canonical registers. Editorial triage only. "+a.claim_records+" claims assigned once each; "+a.claims_not_in_theme_registry.length+" have no chapter-theme link. Independent appraisal pending.\n\n| Package | Proposed reviewers | Claims |\n|---|---|---:|\n"+r.packets.map(p=>`| ${p.package}: ${md(p.title)} | ${md(p.owners)} | ${p.claims.length} |`).join("\n")+"\n\n| Claim | Package | Priority | Source IDs | Themes | Recommendations |\n|---|---|---|---|---|---|\n"+r.queue.map(q=>`| ${q.claim} | ${q.package} | ${q.priority} | ${q.sources.join(", ")} | ${q.theme_ids.join(", ")||"Not mapped"} | ${q.recommendations.join(", ")||"—"} |`).join("\n")+"\n\n[Review packets](packets/README.md). Assignment is not completed review.\n"
 };
 for(const p of r.packets)files[`evidence/audit/packets/${p.package}.json`]=json(p);
 return files;
}

export function verify(compile,outputs,input){
 let n=0;function check(x,m){n++;if(!x)throw Error(m);}
 const a=compile(input);check(a.errors.length===0,"live register invalid");check(a.audit.claim_records===a.queue.length,"assignment coverage");check(a.packets.flatMap(p=>p.claims).length===a.queue.length,"packet coverage");check(new Set(a.packets.flatMap(p=>p.claims.map(c=>c.claim))).size===a.queue.length,"packet duplicates");check(JSON.stringify(outputs(a))===JSON.stringify(outputs(compile(input))),"determinism");
 const clone=x=>JSON.parse(JSON.stringify(x));
 for(const [name,mutate] of [
 ["duplicate source",x=>x.sourceText+="\n## E001\nhttps://example.invalid\n"],
 ["missing locator",x=>x.sourceText+="\n## E999\nmissing locator\n"],
 ["duplicate claim",x=>x.claims.push(x.claims[0])],
 ["dangling source",x=>x.claims[0].sources=["E999999"]],
 ["duplicate source link",x=>x.claims[0].sources.push(x.claims[0].sources[0])],
 ["missing source links",x=>x.claims[0].sources=[]],
 ["invalid claim id",x=>x.claims[0].id="bad"],
 ["missing limitations",x=>delete x.claims[0].limitations],
 ["unknown theme claim",x=>x.themes[0].claims.push("C999999")],
 ["unknown recommendation claim",x=>x.recommendations[0].claims.push("C999999")],
 ["duplicate assignment",x=>x.assignments.claims.push(x.assignments.claims[0])],
 ["missing assignment",x=>x.assignments.claims.shift()],
 ["stale assignment",x=>x.assignments.claims[0].sources=[]],
 ["unknown package",x=>x.assignments.claims[0].package="unknown"],
 ["duplicate package",x=>x.assignments.packages.push(x.assignments.packages[0])]
 ]){const x=clone(input);mutate(x);const r=compile(x);check(r.errors.length>0,name);let rejected=false;try{outputs(r)}catch{rejected=true;}check(rejected,name+" publication gate");}
 for(const s of a.sourceImpact){check(s.claims+s.recommendations+s.themes===s.affected_ids.length,"impact count "+s.source);check(new Set(s.affected_ids).size===s.affected_ids.length,"impact uniqueness "+s.source);}
 for(const g of a.identityImpact){
  check(g.claims+g.recommendations+g.themes===g.affected_ids.length,"alias impact count");
  check(new Set(g.affected_ids).size===g.affected_ids.length,"alias impact uniqueness");
  const expected=[...new Set(g.source_ids.flatMap(id=>a.sourceImpact.find(x=>x.source===id).affected_ids))].sort();
  check(JSON.stringify(expected)===JSON.stringify(g.affected_ids),"alias impact union");
 }
 if(input.sourceAliases?.groups?.length){
  for(const mutate of [
   x=>x.sourceAliases.groups[0].aliases.push("E999999"),
   x=>x.sourceAliases.groups[0].aliases.push(x.sourceAliases.groups[0].canonical),
   x=>x.sourceAliases.groups.push(x.sourceAliases.groups[0]),
   x=>x.sourceAliases.groups[0].aliases.push(x.sourceAliases.groups[1].canonical),
   x=>x.sourceAliases.groups[0].reason=""
  ]){const x=clone(input);mutate(x);check(compile(x).errors.length>0,"invalid alias group rejected");}
 }
 for(const g of (input.sourceAliases?.groups??[]).filter(g=>g.basis==="publication_key")){
  const corrupt=(mutate,message)=>{const x=clone(input);const target=x.sourceAliases.groups.find(z=>z.canonical===g.canonical);mutate(x,target);const r=compile(x);check(r.errors.some(e=>e.includes("source alias locator mismatch: "+g.canonical)),message);let rejected=false;try{outputs(r)}catch{rejected=true;}check(rejected,message+" publication gate");};
  corrupt((x,t)=>{t.publication_key="pmid:9999999999"},"unshared publication key");
  corrupt((x,t)=>{t.basis="unrecognized"},"unrecognized alias basis");
  corrupt((x,t)=>{t.basis="primary_locator";delete t.publication_key},"cross-locator group cannot bypass publication key");
  corrupt((x,t)=>{const id=t.aliases[0],parts=x.sourceText.split(new RegExp("(^## "+id+"[ \\t]*\\r?$)","m"));const lines=parts[2].split("\n"),idx=lines.findIndex(l=>l.trim());const original=lines[idx];lines[idx]="Bibliographic test https://example.invalid/"+id;lines.push(original);parts[2]=lines.join("\n");x.sourceText=parts.join("");},"identifier in notes alone is insufficient");
 }
 const x=clone(input);x.claims[0].text+=" (synthetic mutation)";const next=outputs(compile(x)),before=outputs(a);check(Object.keys(next).some(k=>next[k]!==before[k]),"claim text changes packet");
 return n;
}
