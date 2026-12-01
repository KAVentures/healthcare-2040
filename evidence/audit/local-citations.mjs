export function sourceMap(s){const m=new Map();for(const x of s.matchAll(/^## (E\d{3})[ \t]*\r?\n([^\n]+)/gm)){if(m.has(x[1]))throw Error("duplicate "+x[1]);m.set(x[1],x[2].trim());}return m;}

export function ids(s){const out=new Set();for(const m of s.matchAll(/\b([EC])(\d{3})\s*[–—-]\s*(?:\1)?(\d{3})\b/g)){const a=+m[2],b=+m[3];if(b>=a&&b-a<400)for(let i=a;i<=b;i++)out.add(m[1]+String(i).padStart(3,"0"));}for(const m of s.matchAll(/\b[EC]\d{3}\b/g))out.add(m[0]);return [...out];}

export function urls(s){const out=new Set();for(const m of s.matchAll(/https?:\/\/[^\s<>\]]+/g)){let u=m[0].replace(/[.,;:]+$/,"");while(u.endsWith(")")&&(u.match(/\)/g)||[]).length>(u.match(/\(/g)||[]).length)u=u.slice(0,-1).replace(/[.,;:]+$/,"");if(u.endsWith('"'))u=u.slice(0,-1);out.add(u);}return [...out];}

export function annotate(path,body,registry,claims,manual={},supplemental={}){
 const marker="\n<!-- local-citations:begin -->";if(body.includes(marker))throw Error("already annotated "+path);
 const depth=path.split("/").length-1,root="../".repeat(depth),notes=new Map(),unresolved=[],candidates=[];let fenced=false,anchors=0;
 const lookup=new Map();for(const [id,title] of registry)for(const u of urls(title)){if(!lookup.has(u))lookup.set(u,[]);lookup.get(u).push(id);}
 const direct=new Map(),keyFor=(u)=>{if(!direct.has(u))direct.set(u,"url-"+String(direct.size+1));return direct.get(u);};
 const result=body.trimEnd().split("\n").map((line,i)=>{
 if(/^\s*(```|~~~)/.test(line)){fenced=!fenced;return line;}if(fenced||/^(?: {4}|\t|<!--|#)/.test(line)||!line.trim())return line;
 const found=new Set(),refs=ids(line),extra=manual[i+1]||[];
 for(const id of [...refs,...extra]){if(id.startsWith("C")){const c=claims.get(id);if(!c){unresolved.push({line:i+1,id});continue;}for(const e of c.sources||[])found.add(e);}else if(id.startsWith("E"))found.add(id);}
 for(const e of [...found])if(!registry.has(e)){unresolved.push({line:i+1,id:e});found.delete(e);}
 for(const u of urls(line)){if(u.includes("github.com/KAVentures/healthcare-2040"))continue;const match=lookup.get(u);if(match){if(!match.some(x=>found.has(x)))found.add(match[0]);}else{const k=keyFor(u);notes.set(k,supplemental[u]?supplemental[u].title+" "+u+" "+supplemental[u].status+".":"Existing external locator: "+u+". Bibliographic identity and claim support require review.");found.add(k);}}
 for(const v of extra)if(v.startsWith("http")){const match=lookup.get(v);if(match){found.add(match[0]);}else{const k=keyFor(v);notes.set(k,supplemental[v]?supplemental[v].title+" "+v+" "+supplemental[v].status+".":"Source record: "+v+". See the dated citation audit for retrieval status.");found.add(k);}}
 if(!found.size){if(line.length>80&&!line.startsWith("|")&&/\b(randomi[sz]ed|systematic review|meta-analysis|trial reported|study (?:found|reported|showed)|studies (?:found|reported|showed)|billion|million|published (?:in|study)|WHO reports|OECD reports)\b/i.test(line)&&!/\b(synthetic|fictional|invented|hypothetical|illustrative|proposed)\b/i.test(line))candidates.push({line:i+1,excerpt:line.slice(0,240)});return line;}
 for(const e of found)if(registry.has(e))notes.set(e,registry.get(e)+" [Registry record]("+root+"evidence/SOURCES.md#"+e.toLowerCase()+").");
 const f=[...found].map(e=>"[^hc-"+e.toLowerCase()+"]").join("");anchors+=found.size;
 if(/^\|.*\|\s*$/.test(line))return line.replace(/\|\s*$/," "+f+" |");return line.trimEnd()+f;
 });
 if(!notes.size)return {body,anchors,notes:0,unresolved,candidates};
 const foot=[...notes].map(([k,v])=>"[^hc-"+k.toLowerCase()+"]: "+v).join("\n\n");
 return {body:result.join("\n")+marker+"\n\n## References (local footnotes)\n\nReferences recovered from explicit source/claim identifiers, existing external locators, and recorded editorial mappings. The [evidence policy]("+root+"EVIDENCE_POLICY.md) and [source registry]("+root+"evidence/SOURCES.md) retain appraisal status; citation presence does not establish claim support, independent verification, or clinical authorization. Unmatched locators are expressly unverified.\n\n"+foot+"\n\n<!-- local-citations:end -->\n",anchors,notes:notes.size,unresolved,candidates};
}
