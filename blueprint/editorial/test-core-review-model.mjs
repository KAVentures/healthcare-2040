import {compileCore,renderReport} from "./core-review-model.mjs";
const testEditions=["policymakers","healthcare-professionals","public"],sha="a".repeat(40);
function makeBook(e){
 const exec=e==="policymakers"?"## Executive synthesis\n\nA proposal.\n\n":"";
 const chapters=Array.from({length:10},(_,i)=>"## "+(i+1)+". Test\n\n"+(i===0?"A trial enrolled 30 patients.[^hc-e001]\n\nAn uncited trial involved 25 patients.\n\n| A | B |\n|---|---|\n| 2 | 4 |\n\n- A first item\n- A second item\n\n<!-- comment -->\n\n~~~md\n## 99. Fake\nNot a real claim.\n~~~\n\n":"Proposed approach.\n\n")).join("");
 return exec+chapters+"## Specialist material\n\nNot included.\n\n## References\n\n[^hc-e001]: Source [E001](../../evidence/SOURCES.md#e001)\n";
}
export function verifyCore(){
 const input={revision:sha,books:Object.fromEntries(testEditions.map(e=>[e,makeBook(e)])),blobs:Object.fromEntries(testEditions.map(e=>[e,sha])),sourceText:"## E001\nsource\n",claims:[{id:"C001",sources:["E001"]}],assignments:{packages:[{id:"A"}],claims:[{claim:"C001",package:"A"}]}};
 let n=0;const ck=(v,m)=>{n++;if(!v)throw Error(m);},clone=x=>JSON.parse(JSON.stringify(x)),d=compileCore(input);
 ck(d.totals.cited===3,"three cited units");ck(d.totals.sharedAcrossThree===1,"shared source");
 ck(d.summary.policymakers.chapters.length===11,"executive plus core");ck(d.summary.public.chapters.length===10,"public core");
 ck(d.units.every(u=>u.reviewStatus==="unreviewed"),"no invented approval");
 ck(!d.units.some(u=>u.excerpt.includes("Fake")||u.excerpt.includes("Not included")||u.excerpt.includes("comment")),"fence/comment and specialist excluded");
 ck(d.units.filter(u=>u.kind==="table").length===6,"table rows preserved");ck(d.units.filter(u=>u.kind==="list").length===6,"list items distinct");
 ck(d.units.filter(u=>u.canonicalSourceIds.length).every(u=>u.proposedPackages[0]==="A"&&u.sourceRelatedClaimCandidates[0]==="C001"),"candidate routing");
 ck(d.units.every(u=>u.link.includes(sha)&&u.start<=u.end),"pinned locations");
 ck(d.totals.cited+d.totals.uncited===d.totals.units,"unit reconciliation");
 const coreInput=clone(input);coreInput.scope="CORE";coreInput.books.policymakers=coreInput.books.policymakers.replace("## 5. Test","## 4A. Expected effects\n\nA trial enrolled 30 patients.[^hc-e001]\n\n## 5. Test");const core=compileCore(coreInput);
 ck(core.scope==="CORE"&&core.summary.policymakers.chapters.length===12,"short core includes chapter 4A");ck(core.units.every(u=>u.link.includes("/CORE.md#L")),"short core exact links");ck(renderReport(core).includes("CORE_QUEUE.json")&&renderReport(core).includes("/CORE.md#L"),"short core report routing");ck(d.scope===undefined&&d.units.every(u=>u.link.includes("/BOOK.md#L")),"legacy book output preserved");
 ck(d.totals.cueUncited===3,"exact uncited cue fixture");
 ck(JSON.stringify(compileCore(input))===JSON.stringify(d),"determinism");ck(renderReport(d).includes("No independent reviews are recorded"),"report boundary");
 for(const [name,mutate] of [
 ["nonexact revision",x=>x.revision="main"],["missing blob",x=>delete x.blobs.public],["unknown source",x=>x.claims[0].sources=["E999"]],["duplicate claim",x=>x.claims.push(x.claims[0])],["missing assignment",x=>x.assignments.claims=[]],["duplicate assignment",x=>x.assignments.claims.push(x.assignments.claims[0])],["unknown package",x=>x.assignments.claims[0].package="Z"],["missing chapter",x=>x.books.public=x.books.public.replace("## 10. Test","## Not chapter")],["extra boundary",x=>x.books.public=x.books.public.replace("## 2. Test","## Unexpected\n\n## 2. Test")],["duplicate chapter",x=>x.books.public=x.books.public.replace("## 3. Test","## 2. Duplicate")],["missing footnote definition",x=>x.books.public=x.books.public.replace("[^hc-e001]: Source","not a definition")],["unclosed fence",x=>x.books.public+="\n~~~\n"],["duplicate source",x=>x.sourceText+="\n## E001\nagain"]]){
 const x=clone(input);mutate(x);let failed=false;try{compileCore(x)}catch{failed=true;}ck(failed,name);}
 return n;
}
if(import.meta.url===new URL(process.argv[1],"file:").href)console.log(verifyCore()+" core-review assertions passed");
