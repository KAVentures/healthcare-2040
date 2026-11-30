# Semantic transformations and directional meaning

An exchange interface can deliver a syntactically valid code whose target meaning is broader, narrower, related or unresolved. Version-specific terminology mapping matters. HL7 FHIR R4 ConceptMap describes directional mappings and equivalence relationships; reverse inference is not automatically licensed by a forward map.

## Research representation

Represent an abstract concept in a finite universe by a nonempty set of possible meanings. For source S and target T, equality, proper containment, overlap and disjointness can be distinguished exactly in the toy universe. This is a pedagogical abstraction: real clinical terminology is not a known finite set of mutually exclusive atoms.

A target broader than the source can hide specificity; a narrower target can assert information not established by the original. Overlap can both lose and add possibilities. An unmapped code must remain unresolved. Do not silently substitute a default or conflate absence of a code with a negative clinical finding.

Maintain source code and version, target code and version, mapping direction, provenance, contextual conditions and review status. Multi-hop mappings require explicit end-to-end validation. Pairwise conformance and even a nominal round trip do not prove that intermediate meaning was preserved. A mapping may depend on additional context; a missing dependency must not be inferred.

The laboratory tests finite-set semantics and an explicit path ledger. It contains no medical terminology, conversions or real mappings. Clinical meanings and authorized transformations require qualified independent review.
