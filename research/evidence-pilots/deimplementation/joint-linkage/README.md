# Joint linkage, uncertain affected status and bounded recovery

4 December 2026. Research-only continuation of [affected-roster ascertainment](../affected-roster/README.md). The earlier finite-table model assumed verified list entries and a supplied overlap interval. This extension retains candidate-level affected-status evidence, feasible one-to-one linkage, independently verified recovery, and finite or unbounded omissions from the candidate universe.

Harron et al. describe distinct linkage-quality evaluation approaches and illustrate how errors may vary across groups.[^hc-e605] Sadinle treats the bipartite matching itself as an uncertain parameter; this package instead computes deterministic feasible-table bounds, not a Bayesian posterior.[^hc-e606]

## Package

- [Scope and estimands](ESTIMANDS.md)
- [Linkage and evidence semantics](LINKAGE.md)
- [Exact joint identification algorithm](ALGORITHM.md)
- [Component-wise matching for disconnected graphs](COMPONENTS.md)
- [Open universe and recovery](UNIVERSE.md)
- [Reference-error-aware audits](AUDIT.md)
- [Multiple sampling frames](STRATA.md)
- [Proofs and verification](PROOFS.md)
- [Workflow contract](WORKFLOW.md)
- [Access and differential error](ACCESS.md)
- [Independent study protocol](PROTOCOL.md)
- [Decision and release gates](DECISION.md)
- [Field records](FIELDS.md)
- [Worked examples](EXAMPLES.md)
- [Audience guidance](AUDIENCES.md)
- [Results](RESULTS.md)
- [Source and validation record](VERIFICATION.md)
- [Linkage model](model.mjs), [exact audit model](audit.mjs), [tests](test_model.mjs)

All numerical inputs are invented. The matching algorithm does not establish true identity or clinical indication. Audit guarantees are conditional on fixed disjoint frames, valid selection and externally justified reference-error budgets. No patient data, real clinical effect, or deployment authorization.

## References

[^hc-e605]: Harron K et al. A guide to evaluating linkage quality for the analysis of linked data. Int J Epidemiol. 2017;46(5):1699–1710. https://doi.org/10.1093/ije/dyx177 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC5837697/ [E605](../../../../evidence/SOURCES.md#e605).

[^hc-e606]: Sadinle M. Bayesian Estimation of Bipartite Matchings for Record Linkage. J Am Stat Assoc. 2017;112(518):600–612. https://doi.org/10.1080/01621459.2016.1148612 [E606](../../../../evidence/SOURCES.md#e606).
