# Deterministic temporal stress results

All scenarios are fictional and unweighted, not independent patients, observations, clinical effects or failure probabilities. The grid crosses four capacity profiles, four ordinary-demand levels, three recovery levels, three audit levels, three bursts, three outage durations, three deadlines, two tails, three phases and three dependency patterns. Some inputs give identical traces; all four policies are compared on every context.

| Metric | Count |
|---|---:|
| Matched contexts | 69984 |
| Policy simulations | 279936 |
| Queue conservation assertions | 839808 |
| Small-case focused checks | 3241 |

| Policy | Clinical-clear | Audit-clear | Joint-clear | Ordinary late completions | Recovery late completions | Audit open at cutoff |
|---|---:|---:|---:|---:|---:|---:|
| audit-first | 35120 | 68172 | 35120 | 522930 | 128805 | 1800 |
| ordinary-first | 36525 | 48654 | 35067 | 81612 | 127370 | 180108 |
| protected | 51756 | 35476 | 35476 | 81612 | 98217 | 344454 |
| adaptive | 51756 | 4149 | 4149 | 81612 | 98217 | 943779 |

Protected policy cleared the fictional clinical gate where audit-first did not in 16636 contexts. In 15534 of those contexts the protected policy did not also clear the audit gate. The adaptive policy cleared the clinical gate where audit-first did not in 16636 contexts. These matched counts illustrate trade-offs within the specified model; they are not clinical recommendations.

The authoring runtime executed the grid and focused checks. CI was not awaited. The model omits urgency, actual time distributions, travel, staffing heterogeneity, independent adjudication and actual clinical outcomes. Independent calibration, verification and appraisal remain outstanding.