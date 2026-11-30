# Worked screening workload results

Synthetic inputs, not measured clinical effects. Calculated in JavaScript from WP010 equations, not by executing the supplied Python. All examples use 100,000 eligible people, 1% prevalence among participants, 90% sensitivity and 2,000 confirmation slots.

| Uptake | Specificity | Positive results | True positives | Unresolved positive results | Proportional true positives served |
|---:|---:|---:|---:|---:|---:|
| 50% | 95% | 2925 | 450 | 925 | 307.7 |
| 100% | 95% | 5850 | 900 | 3850 | 307.7 |
| 100% | 99% | 1890 | 900 | 0 | 900.0 |

The 81-row CSV varies three participation fractions, three prevalence assumptions, three specificities and three slot counts. These are not estimated frequencies. 51 combinations exceed their assumed confirmation capacity. That count is not a probability of excess demand.

The proportional assumption is artificial, not a clinical rule. Actual services need urgency, diagnostic and treatment resources, informed patient choices and outcome evidence. False positives and overdiagnosis are different. The model cannot estimate overdiagnosis, patient harm, mortality or the value of a particular screening programme.
