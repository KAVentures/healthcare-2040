# Reproducible fictional results

All settings are deterministic, invented and unweighted. They are not patients, trials, prevalence estimates or probabilities of real programme success.

## Cluster sensitivity

The grid crosses six independent-cluster counts, four size distributions, two base sizes, three baseline risks, three risk shifts, four intervention missingness levels, three comparator missingness levels, two label-error budgets, two size-risk gradients, two estimands and three fictional margins. Counts are rounded down by construction. Repeated numerical settings are not independent evidence.

| Measure | Count |
|---|---:|
| Evaluations | 124416 |
| Logical margin passes | 47309 |
| Conservative margin passes | 256 |
| Matched weighting comparisons | 62208 |
| Different conservative decisions | 84 |
| Strict observed contrast sign reversals | 4218 |

| Weighting | Rows | Logical pass | Confidence pass |
|---|---:|---:|---:|
| participant | 62208 | 21641 | 86 |
| cluster | 62208 | 25668 | 170 |

| Cluster size pattern | Rows | Logical pass | Confidence pass |
|---|---:|---:|---:|
| equal | 31104 | 13234 | 0 |
| alternating | 31104 | 10014 | 0 |
| dominant | 31104 | 17193 | 256 |
| staircase | 31104 | 6868 | 0 |

The conservative concentration envelope is deliberately demanding. An inconclusive result does not establish harm or disprove the value of AI. The scenario grid is not a power calculation for a real design.

## Verification exercise

288 finite-population zero-error audit settings evaluated across sample sizes, population sizes and one-sided allocations. 32 settings yield a zero upper error count under the zero-observed-error assumption. Real audits must use independent accurate verification, random sampling and adjusted family error.

## Authoring audit

31547 finite numerical checks executed directly, including exhaustive small-population coverage checks, and 124416 interval-ordering scenarios evaluated via cached cluster summaries. The largest observed one-sided failure probability over the selected small-cohort Hoeffding checks was 0.06250000. This finite numerical check is not independent replication or proof for all floating-point inputs.

Run the generator to reproduce the complete grid. Saved CSV samples are explicitly generated fixtures, not hand-authored code or data from clinical care.
