# Synthetic 14-year closed-cohort experiment

10,000 fictional people, all disease-free at inception. Each row represents a different set of invented participation and effect assumptions; none is a real programme result.

| Scenario | Cumulative incident cases | Disease-free person-years | Discounted modeled expenditure |
|---|---:|---:|---:|
| ordinary | 4,064 | 104,627 | 44,560,733 |
| digital_low_durability | 4,046 | 105,031 | 44,797,835 |
| hybrid_sustained | 3,868 | 106,565 | 45,744,849 |
| digital_high_durability | 3,694 | 108,139 | 46,640,153 |
| no_effect | 4,123 | 103,898 | 52,633,894 |

Compare high initial reach with low retention and fast waning against lower reach with more persistent participation. The scenarios differ in multiple assumptions and cannot isolate a technology effect. Higher uptake with zero effect incurs programme costs without modeled disease prevention. All scenarios use the same hypothetical disease probabilities and cost units. The disease-free time proxy includes competing mortality and is not a clinical survival estimate or quality-adjusted life-year measure. The model omits adverse effects and actual service costs outside its perimeter; no cost-effectiveness conclusion is established.

The sensitivity grid contains 144 combinations, each running 14 years. Counts are not probabilities. Annual CSV includes 70 records. JavaScript calculations executed; Python and independent appraisal pending.
