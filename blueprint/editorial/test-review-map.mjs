import {compileReview,checkMap,mapRows,inspectBook,resolveHeading,EDITIONS} from "./review-map-model.mjs";
const clone=x=>JSON.parse(JSON.stringify(x));
export function verifyReview(input, currentMap) {
 let n=0; const check=(v,m)=>{n++;if(!v)throw Error(m)};
 const result=compileReview(input);
 check(result.errors.length===0,"live structure errors: "+JSON.stringify(result.errors));
 check(checkMap(result,currentMap).length===0,"live map drift: "+JSON.stringify(checkMap(result,currentMap)));
 check(JSON.stringify(compileReview(input))===JSON.stringify(result),"determinism");
 const sample={sourceText:"## E001\nrecord\n",claims:[{id:"C001"}],registry:{editions:Object.fromEntries(EDITIONS.map(k=>[k,"blueprint/"+k+"/BOOK.md"])),themes:[{id:"T01",title:"Test",chapters:Object.fromEntries(EDITIONS.map(k=>[k,"1–2"])),claims:["C001"]}]},books:Object.fromEntries(EDITIONS.map(k=>[k,"## 1. Alpha\nA[^hc-e001]\n## 2. Beta\n\n[^hc-e001]: Source [E001](../../evidence/SOURCES.md#e001)\n"]))};
 const valid=compileReview(sample);
 check(valid.errors.length===0,"fixture valid");
 check(valid.summary.headingReferences===6,"expanded range");
 const map=[...mapRows(valid),...EDITIONS.map(k=>"| "+k+" | "+valid.summary.editions[k].words+" | 1 | 0 | 0 | 0 | 0 | 0 |")].join("\n");
 check(checkMap(valid,map).length===0,"fixture map valid");
 const mutations=[
 ["duplicate source",x=>x.sourceText+="\n## E001\nagain", "duplicate-source"],
 ["duplicate claim",x=>x.claims.push({id:"C001"}),"invalid-or-duplicate-claim"],
 ["duplicate theme",x=>x.registry.themes.push(clone(x.registry.themes[0])),"invalid-or-duplicate-theme"],
 ["unmapped claim",x=>x.claims.push({id:"C002"}),"unmapped-claim"],
 ["unknown claim",x=>x.registry.themes[0].claims.push("C999"),"unknown-theme-claim"],
 ["duplicate theme claim",x=>x.registry.themes[0].claims.push("C001"),"duplicate-theme-claim"],
 ["missing heading",x=>x.registry.themes[0].chapters.public="missing","unresolved-heading"],
 ["reversed range",x=>x.registry.themes[0].chapters.public="2–1","unresolved-heading"],
 ["bad range",x=>x.registry.themes[0].chapters.public="1–999","unresolved-heading"],
 ["ambiguous chapter",x=>x.books.public+="\n## 1. Other\n","unresolved-heading"],
 ["unknown source",x=>x.books.public=x.books.public.replaceAll("hc-e001","hc-e002"),"unknown-source"],
 ["wrong canonical link",x=>x.books.public=x.books.public.replace("#e001","#e002"),"missing-canonical-link"],
 ["missing definition",x=>x.books.public=x.books.public.split("\n").filter(l=>!l.startsWith("[^hc-e001]:")).join("\n"),"unresolved-footnote"],
 ["unused definition",x=>x.books.public=x.books.public.replace("A[^hc-e001]","A"),"unused-definition"],
 ["duplicate definition",x=>x.books.public+="[^hc-e001]: again [E001](../../evidence/SOURCES.md#e001)\n","duplicate-definition"],
 ["missing book",x=>delete x.books.public,"missing-book"],
 ["unexpected path",x=>x.registry.editions.public="../../escape","unexpected-edition-path"]
 ];
 for(const [name,mutate,kind] of mutations){const x=clone(sample);mutate(x);const r=compileReview(x);check(r.errors.some(e=>e.kind===kind),name);check(checkMap(r,map).length>0,name+" blocks map");}
 check(checkMap(valid,map.replace("#1-alpha","#wrong")).some(e=>e.kind==="stale-or-missing-map-row"),"wrong anchor");
 check(checkMap(valid,map+"\n"+mapRows(valid)[0]).some(e=>e.kind==="duplicate-map-row"),"duplicate row");
 check(checkMap(valid,map.replace("| public |","| other |")).some(e=>e.kind==="stale-or-invalid-map-counts"),"missing counts");
 check(checkMap(valid,map+"\n| T99: Other | 0 | x | x | x |").some(e=>e.kind==="unexpected-map-row"),"extra row");
 check(checkMap(valid,map.replace("| 1 | 0 | 0 | 0 | 0 | 0 |","| 9 | 0 | 0 | 0 | 0 | 0 |")).some(e=>e.kind==="stale-or-invalid-map-counts"),"changed counts");
 const fence=String.fromCharCode(96).repeat(3);
 const f=inspectBook("## Real\n"+fence+"md\n## Fake\n[^missing]\n"+fence+"\n",new Set());
 check(f.errors.length===0&&f.headings.length===1,"ignore fenced examples");
 const duplicate=inspectBook("## Same\n## Same\n## Same-1\n",new Set());
 check(new Set(duplicate.headings.map(h=>h.anchor)).size===3,"duplicate slug collision");
 check(resolveHeading("Alpha (before appendix)",[{title:"Alpha",level:3}])[0].title==="Alpha","legacy placement");
 return n;
}
