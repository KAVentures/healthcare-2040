# Multi-resource safety verification without clinical displacement

4 December 2026. Research-only continuation of [scalar audit allocation](../audit-resource-design/README.md). Clinical verification uses distinct resources. WHO workload-based staffing methodology is relevant context, not a staffing recommendation for this programme.[^hc-e577] Robust optimization motivates examining a cost of protection against uncertainty.[^hc-e578]

This package implements exhaustive small integer allocation under separate resource capacities, ordinary-service and restoration reserves, scenario-based robustness and held-out cost/capacity stress. It contrasts a deliberately invalid fungibility relaxation with nominal and robust resource plans.

- [Mathematical formulation](METHODS.md)
- [Resource contract](RESOURCES.md)
- [Stress design](STRESS.md)
- [Operational protocol](PROTOCOL.md)
- [Decision rules](DECISION.md)
- [Field records](FIELD_RECORD.md)
- [Audience guidance](AUDIENCES.md)
- [Results](RESULTS.md)
- [Source and validation](VERIFICATION.md)
- [Model](model.mjs) and [tests](test_model.mjs)

All inputs fictional, no real staffing ratios or clinical effects. No patient data or clinical deployment authorization. The model assumes correct complete references for planning variance; use separate ascertainment inference after selection.

## References

[^hc-e577]: World Health Organization. Workload indicators of staffing need: user's manual, second edition. Geneva: WHO; 2023. https://www.who.int/publications/i/item/9789240070066 [E577](../../../../evidence/SOURCES.md#e577).

[^hc-e578]: Bertsimas D, Sim M. The Price of Robustness. Operations Research. 2004;52(1):35–53. https://doi.org/10.1287/opre.1030.0065 [E578](../../../../evidence/SOURCES.md#e578).
