# Executed action-dependent observation experiment

| Verification | Count |
|---|---:|
| Reused complete pathway records | 31104 |
| Pathway accounting and schema assertions | 155520 |
| Prefix nonanticipation checks | 27008 |
| Static outcome comparisons across delays | 3072 |
| Matched policy designs | 9216 |
| Optimizer calls including comparators | 28672 |
| Candidate cell evaluations | 5004736 |
| Candidate gate rejections | 1014724 |
| Direct scenario-signal edge checks for optimizer returns | 2340080 |
| Structural union/observation checks | 249483 |
| Policy nesting and deployment checks | 78096 |
| Selected exhaustive whole-policy reference settings | 24 |
| Enumerated reference policies | 672 |
| Universal missingness equalities | 6912 |

All executed assertions passed. The pathway records are from the preceding study, not new independent simulations or observations. Counts describe the deterministic synthetic sensitivity grid and repeated arithmetic work.

| Paired policy diagnostic | Count |
|---|---:|
| Frozen fitted policies exposed to at least one unexpected scenario-label edge | 5536 |
| Frozen policies with an uncovered actual label | 1008 |
| Frozen policies with an actual group-gate violation | 0 |
| Frozen policies infeasible on actual cells (union of the two failure categories) | 1008 |
| Uncovered scenario-label edges | 11776 |
| Actual gate-violating edges | 0 |
| Feasible frozen policies with worse realized regret than predicted | 16 |
| Feasible frozen policies worse than actual optimum | 0 |
| Actual optimum strictly better than cost-matched blind staging | 16 |
| Actual optimum strictly better than immediate investment | 0 |
| Union optimum strictly better than blind staging | 16 |
| Union optimum strictly worse than actual optimum | 0 |
| Infeasible frozen policies for which a feasible union policy exists | 1008 |

The failure categories overlap; do not sum them to obtain a total. A changed edge need not be an uncovered label: it may be a new scenario within a previously known label. The actual and union policies were reoptimized, not obtained by merely repairing the frozen policy's missing branches. The results are not patient harm rates, estimates of real hospital measurement reliability, or probabilities that an investment succeeds.

| Measurement | Noise | Designs | Frozen infeasible | Actual better than blind | Union better than blind | Positive union price |
|---|---|---:|---:|---:|---:|---:|
| stock | exact | 768 | 176 | 0 | 0 | 0 |
| stock | adjacent | 768 | 0 | 0 | 0 | 0 |
| stock | selective-missing | 768 | 0 | 0 | 0 | 0 |
| stock | universal-missing | 768 | 0 | 0 | 0 | 0 |
| completion | exact | 768 | 264 | 8 | 8 | 0 |
| completion | adjacent | 768 | 56 | 0 | 0 | 0 |
| completion | selective-missing | 768 | 56 | 0 | 0 | 0 |
| completion | universal-missing | 768 | 56 | 0 | 0 | 0 |
| joint | exact | 768 | 400 | 8 | 8 | 0 |
| joint | adjacent | 768 | 0 | 0 | 0 | 0 |
| joint | selective-missing | 768 | 0 | 0 | 0 | 0 |
| joint | universal-missing | 768 | 0 | 0 | 0 | 0 |

## Worked configurations

- unionPrice: delay 1, budget 3, tolerance 0, weights 0/1, prefix gate false, measurement cost 0, stock/exact. Immediate regret 1781; blind 1781; frozen prediction 1781; actual optimum 1781; union optimum 1781. Frozen-on-actual uncovered 0, gate violations 0, feasible true. Early masks (frozen/actual/union) 0/0/0; branches 0:8; 0:8; 0:8.
- bestInformation: delay 3, budget 5, tolerance 0, weights 5/1, prefix gate false, measurement cost 1, completion/exact. Immediate regret 2533; blind 5377; frozen prediction 4745; actual optimum 4745; union optimum 4745. Frozen-on-actual uncovered 0, gate violations 0, feasible true. Early masks (frozen/actual/union) 0/0/0; branches 0:8|1:18; 0:8|1:18; 0:8|1:18.
- uncovered: delay 7, budget 7, tolerance 0, weights 0/1, prefix gate false, measurement cost 0, completion/exact. Immediate regret 2356; blind 2356; frozen prediction 2356; actual optimum 2356; union optimum 2356. Frozen-on-actual uncovered 20, gate violations 0, feasible false. Early masks (frozen/actual/union) 26/26/26; branches 0:26|1:26; 1:26|2:26; 0:26|1:26|2:26.

These examples are selected extremes for inspection. The complete CSV retains negative and null cases. No outcome is empirically calibrated. An infeasible toy policy does not prove actual care would be unsafe; a feasible one does not prove actual care is safe.

The authoring runtime executed the analysis functions against the committed predecessor tables. The final Node filesystem wrapper and repository CI were not independently executed. Independent methodological, clinical and economic review remains pending.
