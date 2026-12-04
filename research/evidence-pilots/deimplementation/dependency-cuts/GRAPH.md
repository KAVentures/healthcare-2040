# Dependency graph contract

Each graph is an ordered directed acyclic list of nodes, with shared root indices and a fixed ordered target roster. A root is an explicitly scoped dependency. A root node is true when the root is not in the modeled failure set. An AND node is true if every input is true; an OR node is true if at least one input is true. An unknown node is always false for the toy assurance predicate, not a claim that the underlying clinical event is false.

A node may reuse an earlier node, representing common derivation or a shared dependency. Repeated inputs are rejected rather than counted as separate witnesses. A graph may contain several nodes referencing the same root. Empty AND/OR inputs are not permitted; an unknown node must be explicit. Cycles, forward references and invalid indices are rejected.

W3C PROV-DM describes derivation and activities associated with producing or using entities.[^hc-e611] A provenance link does not itself specify whether a downstream claim fails when a particular input fails. The proposed AND/OR dependency semantics require separate domain review. An actual clinical observation, copied result, model-generated summary and human confirmation may have different necessary dependencies.

For a real system, record versioned dependencies and evidence for each necessary/sufficient relation. An undeclared dependency can invalidate every calculated cut or assurance claim. When provenance is uncertain, retain alternative graphs or an explicit unknown route. Do not equate missing provenance with independence.

The code caps roots at 12, nodes at 80, targets at 16, and requires compatible ordered target rosters across graphs. It validates counts and indices, not real identities or clinically appropriate Boolean rules.

## References

[^hc-e611]: Moreau L, Missier P (eds). PROV-DM: The PROV Data Model. W3C Recommendation, 30 April 2013. https://www.w3.org/TR/2013/REC-prov-dm-20130430/ [E611](../../../../evidence/SOURCES.md#e611).
