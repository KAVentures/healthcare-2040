# Evidence-origin families and common-mode uncertainty

A laboratory result copied into a referral, discharge summary and dashboard may appear in several systems while retaining one underlying assertion. In this proposed model, those files can share a declared origin family. Distinct file names, vendors, databases or interface routes do not by themselves establish independent evidence. FHIR Provenance provides relevant concepts for recording activities, agents and entities involved in creating or revising resources; this prototype does not implement FHIR or prove provenance authenticity.[^hc-e599]

For a latent recovered entity, count the distinct files and distinct families containing observed R assertions. Every file has one family, so the two-origin supported count never exceeds the two-file supported count within a world. Their difference identifies apparent corroboration that collapses under the specified origin mapping. Two distinct families are still not assumed independent or clinically sufficient.

## Global error-family budget

A determinate affected assertion or positive recovery assertion inconsistent with a latent state marks its declared origin family as erroneous. One family can be marked across multiple entities and files; the global cost is the number of distinct marked families, obtained by bitwise union rather than addition. Separate record-level error limits remain in force. A family that contains one erroneous assertion is not assumed to be wrong about everything.

The family mapping is an external assumption. In reality one file may contain multiple sources and derivations; this simplified one-family-per-file model cannot represent that. Coarsening families changes both corroboration and the interpretation of the error-family budget. Comparisons across mappings are sensitivity exercises, not a nested probability model.

## Proposed local review

Record original evidence, versions, copied or derived artifacts, accountable reviewers and shared dependencies. Distinguish clinical observations, model-generated summaries, replicated messages and independently obtained confirmation. If origin is disputed, preserve that uncertainty and analyze externally justified alternative mappings rather than assign independence by default.

## References

[^hc-e599]: HL7 International. FHIR Release 5, version 5.0.0: Provenance resource. https://hl7.org/fhir/R5/provenance.html [E599](../../../../evidence/SOURCES.md#e599).
