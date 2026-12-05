# Role-constrained readiness and staged hospital investment

5 December 2026. Research contribution to #5, #6, #8, #13, #18 and #20. Extends [shared readiness budgets](../shared-readiness-budgets/README.md) using the existing fictional pathway tables. Money alone cannot represent the availability of people with distinct skills at different points in an implementation. This laboratory adds separate early and later clinical-role and technical-role resource ledgers, alongside the prior common financial charge and branch budget. It compares role-constrained decisions with a deliberately optimistic pooled-role relaxation and the previous financial-only optimum.

The optimization builds on finite adaptability methodology.[^hc-e630] Implementation costing must distinguish relevant resource use, perspectives and timing.[^hc-e632] The role loads and limits here are invented integer sensitivity inputs, not hours, headcounts, actual staffing requirements or intervention effect estimates.

- [Formal model and correctness](METHOD.md)
- [Parameters and resource ledger](ASSUMPTIONS.md)
- [Executed results](RESULTS.md)
- [Prospective field protocol](PROTOCOL.md)
- [Independent validation and limits](VALIDATION.md)
- [Reproduction](REPRODUCE.md)
- [Executable model](model.mjs) and [aggregate results](summary.json)

The study evaluates 2,359,296 role-constrained cap-specific decisions and an equal number of pooled comparator optima. These extend 36,864 matched synthetic pathway configurations, not real hospitals or independent clinical trials. The 31,104 underlying schedule rows are reused; no new patient-flow trajectories are claimed.

## References

[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [E630](../../../evidence/SOURCES.md#e630).

[^hc-e632]: Gold HT, McDermott C, Hoomans T, Wagner TH. Cost data in implementation science: categories and approaches to costing. Implementation Science. 2022;17:11. https://doi.org/10.1186/s13012-021-01172-6. [E632](../../../evidence/SOURCES.md#e632).
