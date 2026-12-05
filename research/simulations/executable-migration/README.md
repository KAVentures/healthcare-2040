# Executable migration under continuity and resource constraints

Project author: Koyar Afrasyab, M.D. AI-assisted research modeling and drafting.

**Research only.** Extends [versioned recovery](../versioned-recovery/README.md) from mathematical endpoint feasibility to reachability through valid intermediate states. The studies explicitly distinguish a new-contract-valid endpoint, an endpoint valid under both contracts, and a feasible path under the currently active contract. In addition to cardinality-based continuity and resource limits, the second model imposes heterogeneous demand and coverage in two dimensions each. No clinical intervention, actual patient information or production conformance.

The finite state-space approach uses the general mathematical concept of reconfiguration, where feasible intermediate states and permitted adjacency determine reachability.[^hc-e645] Compensating operations and concurrent changes require actual application-specific evidence; their existence is not implied by the graph.[^hc-e644]

- [Cardinality model and theorem](METHOD.md)
- [Heterogeneous constraints and transition arity](RESOURCE_MODEL.md)
- [Executed results](RESULTS.md)
- [Operational acceptance dossier](CONTRACT.md)
- [Prospective validation protocol](PROTOCOL.md)
- [Three audience briefs](AUDIENCES.md)
- [Reproduction and limitations](REPRODUCE.md)
- [Cardinality model](model.mjs) and [summary](summary.json)
- [Resource model](resource-model.mjs) and [summary](resource-summary.json)

Both calculations enumerate the declared finite candidate states and search their exact permitted adjacency graph. The second fixture bank is generated deterministically, not sampled from actual care. Counts are computational contexts and comparisons, not patient observations or event probabilities.

## References

[^hc-e645]: Nishimura N. Introduction to Reconfiguration. Algorithms. 2018;11(4):52. https://doi.org/10.3390/a11040052. [Canonical E645](../../../evidence/SOURCES.md#e645). Publisher Sections 1–2 and bibliographic record checked 2026-12-05 for feasibility, adjacency, reachability and shortest transformations. Mathematical context only.
[^hc-e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Source rechecked 2026-12-05 for application-specific recovery, concurrent changes and interrupted compensation. Vendor engineering guidance, not a clinical standard.

Neither source establishes the invented fixture parameters, clinical effects or production safety. Independent appraisal remains pending.
