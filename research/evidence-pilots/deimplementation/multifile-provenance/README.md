# Multifile identity, evidence provenance and correlated errors

4 December 2026. Research-only continuation of [robust linkage](../robust-linkage/README.md), [joint linkage](../joint-linkage/README.md) and [affected roster](../affected-roster/README.md).

The earlier models involved two deduplicated sources. This extension replaces independent pair decisions with joint partitions over multiple files, permits bounded errors in graph and evidence assertions, optionally allows within-file duplicates, and distinguishes corroboration in distinct files from corroboration in distinct declared evidence-origin families. Aleshin-Guendel and Sadinle develop Bayesian multifile partitioning and discuss varying collection processes and dependence; Steorts et al. develop a graphical Bayesian linkage/deduplication approach.[^hc-e609][^hc-e610] Our deterministic finite bounds are independently derived, not implementations of those methods.

- [Estimands](ESTIMANDS.md)
- [Identity and transitivity](IDENTITY.md)
- [Provenance and dependence](PROVENANCE.md)
- [Error budgets](BUDGETS.md)
- [Exact partition algorithm](ALGORITHM.md)
- [Scope and bounds](BOUNDS.md)
- [Proofs](PROOFS.md)
- [Audit design](AUDIT_DESIGN.md)
- [Operational reconciliation](WORKFLOW.md)
- [Accessibility](ACCESS.md)
- [Prospective protocol](PROTOCOL.md)
- [Release gates](DECISION.md)
- [Field records](FIELDS.md)
- [Worked examples](EXAMPLES.md)
- [Audience guidance](AUDIENCES.md)
- [Results](RESULTS.md)
- [Verification](VERIFICATION.md)
- [Model](model.mjs) and [tests](test_model.mjs)

All data are fictional. Distinct declared origins do not prove statistical independence, reference correctness or actual care. No patient records, actual clinical effect, clinical priority instruction or authorization.

## References

[^hc-e609]: Aleshin-Guendel S, Sadinle M. Multifile Partitioning for Record Linkage and Duplicate Detection. J Am Stat Assoc. 2023;118(543):1786–1795. https://doi.org/10.1080/01621459.2021.2013242 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC10530869/ [E609](../../../../evidence/SOURCES.md#e609).

[^hc-e610]: Steorts RC, Hall R, Fienberg SE. A Bayesian Approach to Graphical Record Linkage and Deduplication. J Am Stat Assoc. 2016;111(516):1660–1672. https://doi.org/10.1080/01621459.2015.1105807 [E610](../../../../evidence/SOURCES.md#e610).
