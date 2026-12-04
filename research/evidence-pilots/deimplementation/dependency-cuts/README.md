# Uncertain provenance, common dependency cuts and robust verification planning

4 December 2026. Research-only continuation of [multifile provenance](../multifile-provenance/README.md), [robust linkage](../robust-linkage/README.md), and [staffed fallback](../reconciliation-capacity/README.md).

The earlier family model assigned one evidence origin per file. This package instead describes overlapping necessary dependencies, alternative sufficient verification routes, and an explicitly enumerated set of plausible dependency graphs. It evaluates minimal combinations of modeled dependency failures that defeat verification and a conditional minimax plan for independent dependency checks.

W3C PROV-DM distinguishes entities, activities, agents and derivation; these are context for preserving provenance, not fault semantics.[^hc-e611] Historical NASA fault-tree methodology describes minimal cut sets and emphasizes the need to identify relevant failure contributors; the cited directive is explicitly obsolete, not a current requirement.[^hc-e612]

- [Estimands](ESTIMANDS.md)
- [Graph and unknown semantics](GRAPH.md)
- [Exact minimal paths and cuts](CUTS.md)
- [Uncertain dependency scenarios](UNCERTAINTY.md)
- [Conditional verification planning](PLANNING.md)
- [Failed, unresolved and possibly incorrect check outcomes](OBSERVATIONS.md)
- [Independent audit protocol](AUDIT.md)
- [Workflow and example cases](WORKFLOW.md)
- [Clinical and equity boundaries](CLINICAL.md)
- [Prospective validation](PROTOCOL.md)
- [Procurement and release](DECISION.md)
- [Field records](FIELDS.md)
- [Results](RESULTS.md)
- [Verification](VERIFICATION.md)
- [Model](model.mjs) and [tests](test_model.mjs)

The code is a bounded Boolean evidence-availability model, not clinical adjudication, statistical independence, a fault probability estimate, an actual clinical release rule, or a W3C PROV implementation. All configurations and costs are fictional. No patient data or clinical deployment authorization.

## References

[^hc-e611]: Moreau L, Missier P (eds). PROV-DM: The PROV Data Model. W3C Recommendation, 30 April 2013. https://www.w3.org/TR/2013/REC-prov-dm-20130430/ [E611](../../../../evidence/SOURCES.md#e611).

[^hc-e612]: NASA. NASA Procedures and Guidelines for Mishap Reporting, Investigating, and Recordkeeping, NPR 8621.1, Appendix I-3.5, Fault Tree Analysis. Effective 2 June 2000; cancelled 11 February 2004. Historical methodological reference only. https://nodis3.gsfc.nasa.gov/displayCA.cfm?Internal_ID=N_PR_8621_0001_&page_name=AppdxI35 [E612](../../../../evidence/SOURCES.md#e612).
