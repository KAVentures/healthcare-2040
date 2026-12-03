# Synthetic results

All inputs are invented; evaluations count repeated deterministic arithmetic, not clinical observations or independent trials.

| Metric | Count |
|---|---:|
| Design contexts | 576 |
| Matched stress-risk settings | 2520000 |
| Policy evaluations including infeasible plans | 7560000 |
| Pooled plans violating nominal role capacities | 563 |

| Policy | Infeasible contexts | Feasible-plan evaluations | Resource violations | Baseline shortfall evaluations |
|---|---:|---:|---:|---:|
| pooled | 0 | 2520000 | 2504625 | 24000 |
| nominal | 16 | 2450000 | 1441250 | 24000 |
| robust | 208 | 1610000 | 464375 | 16000 |

| Policy | Mean variance over feasible plans | Mean variance conditional on capacity compliance |
|---|---:|---:|
| pooled | 0.0061051 | 0.0127699 |
| nominal | 0.0136285 | 0.0146088 |
| robust | 0.0238782 | 0.0237308 |

Denominators differ due to infeasibility and resource violations, so the means do not establish comparative superiority. The pooled relaxation is deliberately inadmissible in actual practice. The robust plan is guaranteed only for its declared training scenarios, and the stress grid includes additional unprotected challenges. Infeasibility is not a clinical outcome.

289 finite checks ran directly during authoring, in addition to the complete grid. Repository CI was not awaited. No empirical rates, actual staffing or clinical authorization.