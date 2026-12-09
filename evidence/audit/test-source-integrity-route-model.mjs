import {compileIntegrityRoutes,renderIntegrityRoutes} from "./source-integrity-route-model.mjs";
export function verifyIntegrityRoutes(){
 let n=0;const ck=(x,msg)=>{if(!x)throw Error(msg);n++;};
 const clone=x=>JSON.parse(JSON.stringify(x));
 const input={revision:"a".repeat(40),triage:"| SI-001 | [E001](../SOURCES.md#e001) | issue |\n| SI-001 | C001 | old routing |\n| SI-002 | [E002](../SOURCES.md#e002) | issue |",sourceText:"## E001\nsource\n## E002\nsource\n",claims:[{id:"C001",sources:["E001"]}],themes:[{id:"T01",claims:["C001"]}],assignments:[{claim:"C001",package:"A"}],books:{policymakers:"Text [^hc-e001] and [^hc-e001].\n[^hc-e001]: Source\n<!-- [^hc-e001] -->\n~~~\n[^hc-e001]\n~~~\n[^hc-e002]", "healthcare-professionals":"no citation",public:"[^hc-e001]"}};
 const r=compileIntegrityRoutes(input),a=r.issues[0],b=r.issues[1];
 ck(r.issues.length===2,"historical table excluded");ck(a.claims.join()==="C001","claim route");ck(a.themes.join()==="T01","theme route");ck(a.packages.join()==="A","package route");ck(a.citations.policymakers.occurrences===2,"repeat occurrences and exclusion");ck(a.citations.policymakers.locations.length===1,"line aggregation");ck(a.citations.public.occurrences===1,"public");ck(b.claims.length===0,"unassigned source");ck(b.citations.policymakers.locations[0].line===7,"line identity");ck(renderIntegrityRoutes(r).includes("#L7"),"pinned URL");ck(JSON.stringify(r)===JSON.stringify(compileIntegrityRoutes(input)),"deterministic");
 for(const [label,mutate] of [["bad revision",x=>x.revision="main"],["unknown source",x=>x.sourceText="## E001"],["duplicate issue",x=>x.triage+="\n| SI-001 | [E001](../SOURCES.md#e001) | issue |"],["missing assignment",x=>x.assignments=[]],["duplicate assignment",x=>x.assignments.push(x.assignments[0])],["duplicate source",x=>x.sourceText+="\n## E001"],["missing edition",x=>delete x.books.public]]){
  const x=clone(input);mutate(x);let failed=false;try{compileIntegrityRoutes(x);}catch{failed=true;}ck(failed,label);
 }
 return n;
}
if(import.meta.url===new URL(process.argv[1],"file:").href)console.log(verifyIntegrityRoutes()+" integrity-routing assertions passed");
