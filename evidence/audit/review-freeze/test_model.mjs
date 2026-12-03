import assert from "node:assert/strict";
import {sourceRegistry,scanDocument,freezeDocument,freezeClaims,aggregate,changedDocuments,sourceRecordChanges} from "./model.mjs";
import {validateFreeze,validateSubmission,reviewSnapshot,compareFrozenClaim,fixtureFreeze,fixtureSubmission} from "./handoff.mjs";
const clone=x=>JSON.parse(JSON.stringify(x));
const sourceText="# Sources\n\n## E001\nExample identity https://example.invalid/a\n\nLimit one.\n\n## E002\nExample identity https://example.invalid/b\n\nLimit two.\n";
const reg=sourceRegistry(sourceText);
assert.equal(reg.size,2);
assert.throws(()=>sourceRegistry(sourceText+"\n## E001\nDuplicate\n"));
const text=[
 "# Example",
 "C001 and E002. [^local] [^hc-e001]",
 "Inline code `[^ignored] E003 C003` and <!-- [^hidden] -->",
 "```md",
 "[^ignored]: hidden",
 "[^ignored] C004",
 "```",
 "[source](../evidence/SOURCES.md#e001)",
 "[^local]: Example [source](../evidence/SOURCES.md#e002)",
 "[^hc-e001]: Example [source](../evidence/SOURCES.md#e001)"
].join("\n");
const doc=scanDocument("blueprint/example.md",text,reg);
assert.equal(doc.lineCount,10);
assert.equal(doc.definitions,2);
assert.equal(doc.anchors,2);
assert.equal(doc.linkedDefinitions,2);
assert.deepEqual(doc.citedSources,["E001","E002"]);
assert.deepEqual(doc.explicitClaims,["C001"]);
assert.deepEqual(doc.explicitSources,["E002"]);
assert.deepEqual(doc.claimAnchors,[{id:"C001",line:2,heading:"Example"}]);
assert.deepEqual(doc.issues,[]);
assert.ok(doc.relativeLinks.every(x=>x.resolved==="evidence/SOURCES.md"));
const bad=scanDocument("blueprint/example.md",[
 "[^missing] [^hc-e001] [^wrong] [^external]",
 "[^hc-e001]: [source](../evidence/SOURCES.md#e002)",
 "[^wrong]: [source](evidence/SOURCES.md#e999)",
 "[^external]: https://example.invalid/unregistered",
 "[^unused]: [source](../evidence/SOURCES.md#e001)",
 "[^unused]: duplicate",
 "[bad](../../outside.md)"
].join("\n"),reg);
for(const kind of ["missing-definition","canonical-key-link-mismatch","unknown-source-id","wrong-source-register-path","unlinked-footnote","duplicate-definition","unused-definition","invalid-relative-link"])assert.ok(bad.issues.some(x=>x.kind===kind));
const frozen=freezeDocument({path:"blueprint/example.md",body:text,blob:"a".repeat(40)},reg);
assert.equal(frozen.blob,"a".repeat(40));
assert.throws(()=>freezeDocument({path:"blueprint/example.md",body:text,blob:"invalid"},reg));
assert.throws(()=>scanDocument("../outside.md",text,reg));
assert.throws(()=>aggregate([frozen,frozen]));
assert.equal(aggregate([frozen]).linkedDefinitions,2);
assert.deepEqual(changedDocuments([{path:"a",blob:"a".repeat(40)},{path:"b",blob:"b".repeat(40)}],[{path:"a",blob:"c".repeat(40)},{path:"c",blob:"d".repeat(40)}]),{changed:["a"],missing:["b"],added:["c"],unchanged:[],scientificSupportAssessed:false});
assert.deepEqual(sourceRecordChanges(sourceText,sourceText),{changed:[],removed:[],added:[],scientificSupportAssessed:false});
assert.deepEqual(sourceRecordChanges(sourceText,sourceText.replace("Limit one.","Changed access.").replace("## E002","## E003")),{changed:["E001"],removed:["E002"],added:["E003"],scientificSupportAssessed:false});
const c={id:"C001",text:"Invented claim",sources:["E001"],status:"extracted",certainty:"not assessed",limitations:"fictional",type:"observation",design:"fictional",setting:"fictional",comparator:"fictional",outcome:"fictional",locator:"fictional"};
const assign={packages:[{id:"A"}],claims:[{claim:"C001",package:"A",priority:"first-pass",sources:["E001"]}]};
assert.equal(freezeClaims([c],assign,reg)[0].wording,c.text);
assert.throws(()=>freezeClaims([c],{...assign,claims:[]},reg));
assert.throws(()=>freezeClaims([c],{...assign,claims:[{...assign.claims[0],sources:["E002"]}]},reg));
const f=fixtureFreeze(),r=fixtureSubmission(f),r2=fixtureSubmission(f,{record:"AR-fixture-2",reviewer:"fictional-reviewer-2",scope:"methods"});
assert.equal(validateFreeze(f),f);
assert.equal(validateSubmission(r,f),r);
const snap=(rows,cutoff="2026-12-03")=>reviewSnapshot(f,rows,cutoff).rows[0];
assert.equal(snap([]).state,"awaiting-review");
assert.equal(snap([r],"2026-12-01").state,"awaiting-review");
assert.equal(snap([r]).state,"review-incomplete");
assert.equal(snap([r,r2]).state,"structural-review-candidate");
assert.equal(snap([r,r2]).independentAppraisalEstablished,false);
assert.equal(snap([r,r2]).publicationAuthorized,false);
assert.equal(snap([r,{...r2,reviewer:r.reviewer}]).state,"review-incomplete");
assert.equal(snap([r,{...r2,scope:r.scope}]).state,"review-incomplete");
assert.equal(snap([r,{...r2,independence:"unclear"}]).state,"review-incomplete");
assert.equal(snap([r,{...r2,sources:r2.sources.slice(0,1)}]).state,"review-incomplete");
assert.equal(snap([r,{...r2,sources:r2.sources.map(s=>({...s,access:"partial"}))}]).state,"review-incomplete");
const concern=fixtureSubmission(f,{record:"AR-fixture-3",reviewer:"fictional-reviewer-3",scope:"editorial",judgment:"needs-qualification",revisedWording:"Fictional qualification"});
assert.equal(snap([r,r2,concern]).state,"concern-unresolved");
const revised={...concern,record:"AR-fixture-4",recordedDate:"2026-12-04",reviewDate:"2026-12-04",supersedes:concern.record,judgment:"supported",revisedWording:null};
assert.equal(snap([r,r2,concern,revised],"2026-12-03").state,"concern-unresolved");
assert.equal(snap([r,r2,concern,revised],"2026-12-04").state,"structural-review-candidate");
assert.throws(()=>snap([r,r]));
assert.throws(()=>snap([r,{...r,record:"AR-other"}]));
assert.throws(()=>snap([revised],"2026-12-04"));
assert.throws(()=>snap([concern,revised,{...revised,record:"AR-fork",recordedDate:"2026-12-05"}],"2026-12-05"));
for(const change of [
 {synthetic:false},{base:"b".repeat(40)},{wording:"changed"},{reviewDate:"2026-02-30"},
 {sources:[]},{sources:[...r.sources,r.sources[0]]},{sources:[{...r.sources[0],source:"E999"}]},
 {judgment:"incorrect"},{recordedDate:"2026-11-30"}
])assert.throws(()=>validateSubmission({...r,...change},f));
const old=f.claims[0],current={id:old.claim,text:old.wording,sources:old.sources,status:old.status,certainty:old.certainty,limitations:old.limitations};
assert.equal(compareFrozenClaim(f,"C001",current).changed,false);
assert.equal(compareFrozenClaim(f,"C001",null).changed,true);
for(const key of ["text","status","certainty","limitations","design","setting","comparator","outcome","locator","type"]){
 const changed=compareFrozenClaim(f,"C001",{...current,[key]:"changed"});
 assert.equal(changed.changed,true);
 assert.ok(changed.reasons.includes(key==="text"?"wording":key));
}
assert.deepEqual(compareFrozenClaim(f,"C001",current,["E002"]).reasons,["source-record-changed"]);
assert.deepEqual(compareFrozenClaim(f,"C001",{...current,sources:["E001"]}).reasons,["source-set"]);
let combinations=0;
for(const independent of [true,false])for(const complete of [true,false])for(const sameReviewer of [true,false])for(const sameScope of [true,false])for(const disputed of [true,false]){
 const second={...r2,independence:independent?"declared-independent":"unclear",sources:complete?r2.sources:r2.sources.slice(0,1),reviewer:sameReviewer?r.reviewer:r2.reviewer,scope:sameScope?r.scope:r2.scope,judgment:disputed?"disputed":"supported"};
 // Identical reviewer and scope creates competing roots and is invalid.
 if(sameReviewer&&sameScope)assert.throws(()=>snap([r,second]));
 else{
  const x=snap([r,second]);
  const expected=disputed?"concern-unresolved":independent&&complete&&!sameReviewer&&!sameScope?"structural-review-candidate":"review-incomplete";
  assert.equal(x.state,expected);
  assert.equal(x.publicationAuthorized,false);
 }
 combinations++;
}
console.log(JSON.stringify({combinations,notice:"Synthetic editorial routing tests only"}));
