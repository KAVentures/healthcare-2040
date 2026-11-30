# Fictional hospital flow results

Ninety-day horizon; fluid expected episode quantities. Not an observed hospital or forecast. No clinical endpoints or costs are estimated.

| Scenario | Assessed | Exited modeled system | Closing waiting | Closing boarding | Peak boarding | Boarding snapshot sum |
|---|---:|---:|---:|---:|---:|---:|
| ordinary | 8889.1 | 8806.2 | 2258.3 | 67.9 | 69.8 | 5693.4 |
| assessment_only | 8889.1 | 8806.2 | 2258.3 | 67.9 | 69.8 | 5694.6 |
| beds_only | 9264.1 | 9149.6 | 1883.3 | 67.9 | 69.8 | 4895.0 |
| receiving_only | 9998.9 | 9926.8 | 1148.5 | 57.1 | 61.9 | 4776.6 |
| integrated | 11147.4 | 11119.9 | 0.0 | 0.0 | 18.7 | 67.0 |
| integrated_fragile | 11147.4 | 11119.9 | 0.0 | 0.0 | 18.7 | 173.6 |
| integrated_fallback | 11147.4 | 11119.9 | 0.0 | 0.0 | 18.7 | 67.0 |
| ordinary_reform | 11147.4 | 11119.1 | 0.0 | 0.0 | 27.2 | 340.9 |

The scenarios are not causal estimates. Increasing assessment alone can move unresolved work into boarding; the effect also depends on the artificial slot constraint and fixed admission fraction. An increase in exits is a count of departures from this mathematical perimeter, not proof of appropriate treatment or improved health. Initial patients can contribute to exits. Lower boarding with more waiting before assessment is not necessarily better.

Integrated and fragile/fallback scenarios share the same nominal capacities but differ in their outage-period availability. They illustrate the value of explicitly testing continuity. The fallback multiplier is invented, not evidence that manual fallback achieves that capacity in any hospital.

The 720 daily rows, 8 scenario summaries and 192 sensitivity combinations preserve the actual assumed inputs and outcomes. Sensitivity rows are not independent observations or probabilities. Do not select a clinical investment by optimizing any one synthetic queue metric.

JavaScript conservation checks were executed; Python was not executed. The baseline, discharge rules, resource inputs and all outcome definitions require real-world appraisal and independent validation before any empirical application.
