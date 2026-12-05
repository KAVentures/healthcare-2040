# Nonanticipative calendar recovery for staged hospital investment

5 December 2026. Research contribution to #5, #6, #8, #13, #18 and #20. Extends the [calendar-constrained readiness study](../calendar-constrained-readiness/README.md) to uncertain implementation capacity. A feasible schedule calculated with knowledge of future staff availability may not be executable when disruptions become known only as work proceeds. We distinguish nominal scheduling, leafwise feasibility with perfect future knowledge, adaptive scheduling based on observed history, and one fixed schedule feasible across all registered calendars. The finite contingent investment and costing frameworks are inherited methodological context.[^hc-e630][^hc-e632]

- [Formal model and correctness](METHOD.md)
- [Task and disruption assumptions](ASSUMPTIONS.md)
- [Verified counterexample](COUNTEREXAMPLE.md)
- [Executed results](RESULTS.md)
- [Prospective operational protocol](PROTOCOL.md)
- [Independent validation](VALIDATION.md)
- [Reproduction](REPRODUCE.md)
- [Model](model.mjs) and [aggregate results](summary.json)

The study evaluates 37,748,736 adaptive-calendar cap-specific objectives, with 113,246,208 comparator objectives. These are factorial sensitivity evaluations with cache reuse, not independent optimization runs or clinical observations. The same 31,104 fictional pathway rows are reused. The model tests readiness at fixed activation boundaries; it does not simulate clinical consequences of delays, cancellations or staff absences. No clinical safety, procurement or actual staffing claim is made.

## References

[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [E630](../../../evidence/SOURCES.md#e630). Existing finite adaptability context; not a claim that the paper studies this scenario-tree calendar algorithm.

[^hc-e632]: Gold HT et al. Cost data in implementation science: categories and approaches to costing. Implementation Science. 2022;17:11. https://doi.org/10.1186/s13012-021-01172-6. [E632](../../../evidence/SOURCES.md#e632). Existing costing context, not a source of numerical resource or disruption parameters.
