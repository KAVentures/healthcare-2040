# Regional recovery and cross-service capacity

4 December 2026. Research-only continuation of [temporal capacity](../temporal-capacity/README.md), [multi-resource audit planning](../multi-resource-audit/README.md) and [independent verification](../audit-dependency/README.md).

The question is whether a regional network can preserve necessary ordinary and recovery work when local capacity is disrupted, without moving the backlog to another service or excluding people needing accessibility support. The proposed model separates actual completion from referral acceptance, transport, arrival and reservation. It includes a deliberately inadmissible acceptance-first comparator; none of the policies is clinical triage guidance.

Wright et al. examined non-critical transfers through a rapid review, practitioner interviews and a citizen panel; communication and timely appropriate transfer were central concerns.[^hc-e587] Watzinger et al. developed a pandemic-specific hybrid simulation for transport and destination allocation; it provides methodological context, not evidence that the present prototype or AI improves clinical outcomes.[^hc-e588]

## Research outputs

- [Scope and estimands](ESTIMANDS.md)
- [Network model](METHODS.md)
- [Dispatch and reservation contract](POLICIES.md)
- [Capacity and dependency stress](STRESS.md)
- [Receiving-service ownership](HANDOFF.md)
- [Equity and patient experience](ACCESS.md)
- [Prospective validation](PROTOCOL.md)
- [Operational readiness](PILOT.md)
- [Decision and release gates](DECISION.md)
- [Field records](FIELD_RECORD.md)
- [Worked examples](EXAMPLES.md)
- [Three audience briefs](AUDIENCES.md)
- [Reproducible results](RESULTS.md)
- [Source and validation record](VERIFICATION.md)
- [Model](model.mjs) and [test suite](test_model.mjs)

All capacities, costs, deadlines, access groups and demand inputs are synthetic. No real clinical effects, triage priorities, transfer criteria, waiting-time standards or deployment authorization follow.

## References

[^hc-e587]: Wright B, Baker T, Lennox A, Waxman B, Bragge P. Optimising acute non-critical inter-hospital transfers: A review of evidence, practice and patient perspectives. Aust J Rural Health. 2024;32(1):5–16. https://doi.org/10.1111/ajr.13080 ; https://pubmed.ncbi.nlm.nih.gov/38108541/ [E587](../../../../evidence/SOURCES.md#e587).

[^hc-e588]: Watzinger S, Olave-Rojas D, Bathe J, Renner HJ, Wnent J, Hannappel L, Gräsner JT, Nickel S. A flexible hybrid simulation model for hospital capacity management through multimodal transfers of COVID-19 patients. Simulation Modelling Practice and Theory. 2025;144:103192. https://doi.org/10.1016/j.simpat.2025.103192 [E588](../../../../evidence/SOURCES.md#e588).
