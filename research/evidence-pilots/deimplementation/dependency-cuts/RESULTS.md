# Reproducible fictional results

All inputs are invented and unweighted. Six graph patterns, two unknown-route settings, one to three plausible graph alternatives, three failure-cost patterns, five stress budgets, three target-weight patterns, three check-cost patterns and six audit budgets are compared. Repeated structures and equivalent configurations can remain; counts are not independent patients.

| Metric | Count |
|---|---:|
| Matched planning contexts | 29,160 |
| Four-policy evaluations | 116,640 |
| Affordable check sets evaluated by robust planner | 635,040 |
| Greedy worse than exact robust | 3,604 |
| Nominal worse than exact robust under full scenario set | 4,104 |
| Zero worst-case loss without checks | 10,152 |
| Zero worst-case loss under exact robust conditional plan | 17,331 |

| Policy | Mean worst-case fictional weighted unavailable total |
|---|---:|
| none | 2.2549 |
| greedy | 1.1642 |
| nominal | 1.1910 |
| robust | 0.9465 |

| Graph ID | Contexts | Greedy worse | Nominal worse | Baseline zero | Robust zero |
|---|---:|---:|---:|---:|---:|
| 0 | 4860 | 416 | 1177 | 2376 | 3633 |
| 1 | 4860 | 335 | 902 | 1188 | 3321 |
| 2 | 4860 | 980 | 828 | 1512 | 2106 |
| 3 | 4860 | 414 | 0 | 1296 | 2142 |
| 4 | 4860 | 895 | 19 | 1620 | 2682 |
| 5 | 4860 | 564 | 1178 | 2160 | 3447 |

Graph patterns represent separate routes, common root, overlapping pairs, copied single-root routes, shared pairs, and mixed routes respectively. Zero worst-case loss is conditional on all selected checks establishing their modeled roots as functioning, the given graph set and failure budget. It is not clinical safety, observed risk reduction or a guarantee of check success.

| Verification | Count |
|---|---:|
| Path results vs direct Boolean evaluator | 2304 |
| Complete failure mask vs minimal-cut coverage | 6912 |
| Exact planning vs independent direct oracle | 1536 |
| Focused edge assertions | 3 |

All executed checks passed. Repository CI was not awaited. No patient data, actual clinical effect or deployment authorization.