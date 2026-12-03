import assert from "node:assert/strict";
import {identifiers,identityIndex,inspectDefinition,scanIdentityDefinitions,summarizeIdentities} from "./identity-audit.mjs";
const source=[
 "## E001","Study https://doi.org/10.1000/a(b) ; https://pubmed.ncbi.nlm.nih.gov/12345/","Related https://doi.org/10.1000/other",
 "## E002","Other https://doi.org/10.1000/other",
 "## E003","Alias https://doi.org/10.1000/a(b)",
 "## E004","Source https://pmc.ncbi.nlm.nih.gov/articles/PMC1234/","Alternate https://pubmed.ncbi.nlm.nih.gov/7890/"
].join("\n");
const index=identityIndex(source);
assert.deepEqual(identifiers("https://doi.org/10.1000/A(B))."),["doi:10.1000/a(b)"]);
assert.deepEqual(identifiers("DOI: 10.1000/A(B);"),["doi:10.1000/a(b)"]);
assert.deepEqual(identifiers("https://pubmed.ncbi.nlm.nih.gov/12345/ https://pubmed.ncbi.nlm.nih.gov/12345"),["pmid:12345"]);
assert.deepEqual(identifiers("https://www.ncbi.nlm.nih.gov/pmc/articles/PMC1234/"),["pmc:PMC1234"]);
assert.deepEqual(identifiers("No supported identity"),[]);
assert.equal(index.records.size,4);
const state=(s,id)=>inspectDefinition(s+" [Source](../../evidence/SOURCES.md#"+id+")",index).rows[0].state;
assert.equal(state("https://doi.org/10.1000/a(b)","e001"),"assigned-and-shared");
assert.equal(state("https://pubmed.ncbi.nlm.nih.gov/12345/","e001"),"assigned-identity");
assert.equal(state("https://doi.org/10.1000/other","e001"),"other-identity-candidate");
assert.equal(state("https://pubmed.ncbi.nlm.nih.gov/7890/","e004"),"assigned-note-only");
assert.equal(state("https://pubmed.ncbi.nlm.nih.gov/9999/","e004"),"not-in-identity-lines");
assert.equal(inspectDefinition("https://doi.org/10.1000/other",index).rows[0].state,"unlinked-definition");
assert.equal(state("https://pmc.ncbi.nlm.nih.gov/articles/PMC1234/","e004"),"assigned-identity");
const rows=scanIdentityDefinitions("example.md",[
 "[^a]: https://doi.org/10.1000/a(b) [source](evidence/SOURCES.md#e001)",
 "```md",
 "[^ignored]: https://doi.org/10.1000/other",
 "```",
 "<!--",
 "[^hidden]: https://doi.org/10.1000/other",
 "-->",
 "[^b]: https://pubmed.ncbi.nlm.nih.gov/12345/ [source](evidence/SOURCES.md#e001)",
 "[^c]: https://doi.org/10.1000/other [source](evidence/SOURCES.md#e001)"
].join("\n"),index);
assert.equal(rows.length,3);
assert.equal(rows[1].line,8);
const report=summarizeIdentities(rows);
assert.equal(report.identifierOccurrences,3);
assert.equal(report.definitionsWithIdentifiers,3);
assert.equal(report.candidates.length,2);
assert.equal(report.counts["other-identity-candidate"],1);
assert.equal(report.scientificSupportAssessed,false);
assert.throws(()=>identityIndex(source+"\n## E001\nDuplicate"));
console.log("21 identity-audit assertions passed");
