export function compile(input){
 const {sourceText,claims,recommendations,themes,assignments}=input;
 const errors=[],warnings=[],assert=(ok,message)=>{if(!ok)errors.push(message)};
 const uniq=x=>[...new Set(x)].sort(),list=x=>Array.isArray(x)?x:[];
 const nodes=new Map(),edges=new Map();
 function register(kind,id,pattern,record,deps){if(typeof id!=="string"||!pattern.test(id)){errors.push(`invalid ${kind} id`);return}if(nodes.has(id)){errors.push(`duplicate ${id}`);return}nodes.set(id,{kind,record});edges.set(id,uniq(deps));}
 const pieces=sourceText.split(/^## (E\d+)[ \t]*\r?$/m);
 const locators=new Map(),sourceList=[];
 for(let i=1;i<pieces.length;i+=2){const id=pieces[i],body=pieces[i+1].split(/^## /m)[0].trim();const match=body.match(/https?:\/\/[^\s<>"\]]+/);const locator=match?match[0].replace(/[.,;)]$/,""):null;assert(!!locator,`${id}: missing primary locator`);sourceList.push({id,locator});register("source",id,/^E\d+$/, {id,locator},[]);if(locator){if(!locators.has(locator))locators.set(locator,[]);locators.get(locator).push(id);}}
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
 const inventory={nodes:nodes.size,edges:[...edges.values()].reduce((a,d)=>a+d.length,0),sources:ids("source").length,claims:ids("claim").length,recommendations:ids("recommendation").length,themes:ids("theme").length,sources_without_registered_dependents:ids("source").filter(x=>!reverse.get(x).length).length,claims_without_registered_downstream:ids("claim").filter(x=>!reverse.get(x).length).length};
 const duplicates=[...locators.entries()].filter(([,x])=>x.length>1).sort((a,b)=>a[0].localeCompare(b[0])).map(([locator,source_ids])=>({locator,source_ids}));
 for(const d of duplicates)warnings.push(`repeated locator: ${d.source_ids.join(", ")}`);
 const unmapped=ids("claim").filter(x=>!reverse.get(x).some(y=>nodes.get(y).kind==="theme"));
 const count=rows=>Object.fromEntries([...new Set(rows)].sort().map(k=>[k,rows.filter(x=>x===k).length]));
 const audit={source_records:inventory.sources,claim_records:inventory.claims,recommendation_records:inventory.recommendations,theme_records:inventory.themes,claim_statuses:count(claims.map(c=>c.status)),claim_certainty:count(claims.map(c=>c.certainty)),duplicate_source_ids:[],duplicate_claim_ids:[],duplicate_recommendation_ids:[],duplicate_theme_ids:[],sources_without_primary_locator:sourceList.filter(s=>!s.locator).map(s=>s.id),duplicate_primary_locator_strings:duplicates,claims_missing_source_reference:claims.filter(c=>!list(c.sources).length).map(c=>c.id),unknown_claim_source_links:[],unknown_recommendation_source_links:[],unknown_recommendation_claim_links:[],unknown_theme_claim_links:[],claims_not_in_theme_registry:unmapped,review_assignment_records:queue.length,review_package_count:assignments.packages.length,unassigned_review_claims:ids("claim").filter(x=>!assignmentMap.has(x)),duplicate_review_claims:[],unknown_review_claims:[],review_assignment_status:"Proposed assignment; independent review pending"};
 const packets=assignments.packages.map(p=>({package:p.id,title:p.title,owners:p.owners,deliverable:p.deliverable,notice:"Proposed work; not independent review or a completed extraction.",claims:queue.filter(a=>a.package===p.id).map(a=>{const c=nodes.get(a.claim).record;return {claim:c.id,priority:a.priority,proposition:c.text,design:c.design,setting:c.setting??null,comparator:c.comparator??null,outcome:c.outcome??null,existing_locator:c.locator,existing_limitations:c.limitations,evidence_status:c.status,certainty:c.certainty,sources:a.sources.map(id=>({id,locator:nodes.get(id)?.record.locator??null})),themes:a.theme_ids,recommendations:a.recommendations,review_status:"pending"};})}));
 return {errors,warnings,audit,inventory,sourceImpact,packets,queue};
}

export function outputs(r){
 if(r.errors.length)throw Error(r.errors.join("\n"));const json=x=>JSON.stringify(x,null,2)+"\n";
 const md=x=>String(x).replaceAll("|","\\|").replaceAll("\n"," ");
 const a=r.audit,i=r.inventory;
 const files={
 "evidence/audit/snapshot-2026-11-30.json":json(a),
 "evidence/living/impact/snapshot-2026-11-30.json":json({notice:"Registered graph; no scientific appraisal. Generated from canonical registers.",inventory:i,source_impact:r.sourceImpact}),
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
 const x=clone(input);x.claims[0].text+=" (synthetic mutation)";const next=outputs(compile(x)),before=outputs(a);check(Object.keys(next).some(k=>next[k]!==before[k]),"claim text changes packet");
 return n;
}
