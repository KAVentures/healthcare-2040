import assert from "node:assert/strict";
import {locators,explicit,registry,stripInlineCode,scanDocument,indexDocuments,closure,impact,inventory} from "./model.mjs";
const sourceText=[
 "## E001","Study one. https://doi.org/10.1000/a(b)",
 "## E002","Same study. https://doi.org/10.1000/a(b)",
 "## E003","Study three. https://example.edu/paper ; https://example.edu/shared",
 "## E004","Study four. https://example.edu/shared",
 "## E005","Study five. https://example.edu/unrelated"
].join("\n");
const claims=[{id:"C001",sources:["E001"]},{id:"C002",sources:["E002"]},{id:"C003",sources:["E003"]},{id:"C004",sources:["E005"]}];
const recs=[{id:"R001",sources:[],claims:["C001","C002"]}];
const themes=[{id:"T01",claims:["C002"]}];
const aliases={groups:[{canonical:"E001",aliases:["E002"],reason:"Same exact primary locator"}]};
const reg=registry(sourceText,claims,recs,themes,aliases);
const body=[
 "# Main",
 "## Evidence E001–E002",
 "",
 "Source: [^hc-e001]",
 "",
 "Claim C001 appears here [^hc-e001].",
 "The alias is directly cited [^hc-e002].",
 "Only a link [paper](https://doi.org/10.1000/a(b)).",
 "A third claim C003 and recommendation R001, theme T01.",
 "A provisional reference [^hc-local-001].",
 "An ambiguous locator https://example.edu/shared.",
 "An unregistered locator https://example.edu/unknown.",
 "An unknown claim C099.",
 "A broken footnote [^hc-e004].",
 "Literal code `C004 E005 [^hc-e005]` outside prose.",
 "<!-- C004 E005",
 "E005 --> visible claim C002.",
 "```js",
 "E005 C004 [^hc-e005]",
 "~~~",
 "```",
 "    E005 C004",
 "## References",
 "[^hc-e001]: Source https://doi.org/10.1000/a(b)",
 "[^hc-e002]: Source https://doi.org/10.1000/a(b)",
 "[^hc-e003]: Orphan https://example.edu/paper",
 "[^hc-local-001]: Provisional <https://example.edu/shared>",
 "### Further references",
 "E005 C004",
 "## Appendix",
 "Appendix explicitly cites C004."
].join("\n");
assert.deepEqual(locators("[paper](https://doi.org/10.1000/a(b))."),["https://doi.org/10.1000/a(b)"]);
assert.deepEqual(locators("<https://example.edu/a(b)>; https://example.edu/q?x=1#h."),["https://example.edu/a(b)","https://example.edu/q?x=1#h"]);
assert.deepEqual(explicit("E001–E003 C001-C002 R001 T01"),["C001","C002","E001","E002","E003","R001","T01"]);
assert.equal(stripInlineCode("x `` C001 ` E001 `` z").includes("C001"),false);
assert.equal(stripInlineCode("x `unclosed E001").includes("E001"),true);
assert.equal(reg.group("E002").canonical,"E001");
const d=scanDocument("test.md",body,reg);
assert(d.passages.some(p=>p.kind==="heading-source-marker"&&p.headingLine===2));
assert(d.passages.some(p=>p.line===8&&p.evidence.some(x=>x.kind==="declared-alias-locator")));
assert(d.passages.some(p=>p.line===9&&p.evidence.some(x=>x.id==="R001")));
assert(d.passages.some(p=>p.line===10&&p.unresolved.some(x=>x.candidateSourceIds.includes("E004"))));
assert(d.passages.some(p=>p.line===11&&p.unresolved.some(x=>x.kind==="ambiguous-identity-locator")));
assert(d.passages.some(p=>p.line===13&&p.unresolved.some(x=>x.token==="C099")));
assert(d.passages.some(p=>p.line===14&&p.evidence.some(x=>x.kind==="canonical-footnote-without-definition")));
assert(!d.passages.some(p=>p.line===15||p.line===16||p.line===19||p.line===20||p.line===22||p.line===29));
assert(d.passages.some(p=>p.line===17&&p.evidence.some(x=>x.id==="C002")));
assert(d.passages.some(p=>p.line===31&&p.evidence.some(x=>x.id==="C004")));
assert(d.issues.some(x=>x.kind==="missing-footnote-definition"));
assert(d.issues.some(x=>x.kind==="unused-footnote-definition"));
assert(d.issues.some(x=>x.kind==="provisional-footnote-definition"));
const index=indexDocuments([{path:"test.md",content:body},{path:"other.md",content:"Another C002.\n"}],reg);
const a=impact(index,reg,["E001"]);
const aliasImpact=impact(index,reg,["E002"]);
assert.deepEqual(a.registeredAffected.map(x=>x.id),aliasImpact.registeredAffected.map(x=>x.id));
assert(a.registeredAffected.some(x=>x.id==="R001"));
assert(a.registeredAffected.some(x=>x.id==="T01"));
assert(a.passages.some(p=>p.path==="other.md"));
assert(a.passages.some(p=>p.line===7&&p.reasons.some(x=>x.record==="E002")));
const b=impact(index,reg,["E003"]);
assert(b.passages.some(p=>p.reasons.some(x=>x.kind==="unresolved-locator-candidate")));
const c=impact(index,reg,["C001"]);
assert(c.passages.some(p=>p.reasons.some(x=>x.record==="C001")));
assert(c.passages.some(p=>p.reasons.some(x=>x.record==="R001")));
assert(!c.passages.some(p=>p.line===7));
assert.equal(new Set(impact(index,reg,["E001","E002"]).passages.map(p=>p.path+":"+p.line)).size,a.passages.length);
assert.equal(inventory(index,reg).documents,2);
assert.equal(inventory(index,reg).directSourceIds.includes("E005"),false);
assert.throws(()=>registry(sourceText,[{id:"C001",sources:["E999"]}],[],[],aliases));
assert.throws(()=>registry(sourceText,claims,recs,themes,{groups:[{canonical:"E001",aliases:["E005"],reason:"No shared locator"}]}));
assert.throws(()=>registry(sourceText,claims,recs,themes,{groups:[...aliases.groups,...aliases.groups]}));
assert.throws(()=>impact(index,reg,["E999"]));
assert.throws(()=>indexDocuments([{path:"test.md",content:""},{path:"test.md",content:""}],reg));
assert(scanDocument("fence.md","```\nE001",reg).issues.some(i=>i.kind==="unclosed-code-fence"));
assert(scanDocument("comment.md","<!-- E001",reg).issues.some(i=>i.kind==="unclosed-html-comment"));
assert(scanDocument("duplicate.md","A [^hc-e001]\n## References\n[^hc-e001]: x\n[^hc-e001]: y",reg).issues.some(i=>i.kind==="duplicate-footnote-definition"));
console.log("Passage impact fixtures passed.");
