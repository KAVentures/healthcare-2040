# Executed deterministic results

| Quantity | Count |
|---|---:|
| Fixture banks | 128 |
| Matched budget contexts | 9,216 |
| Eligible compressed policy profiles across fixtures | 13,024 |
| Policy optimizations | 36,864 |
| Selected policy replays | 36,864 |
| Replay event visits | 2,630,016 |
| Direct exhaustive reference cases | 96 |
| Exhaustive reference assignments | 69,984 |
| Nested-mode and balanced-objective checks | 36,864 |
| Adjacent-grid monotonicity checks | 132,096 |
| Pairwise optimum strictly optimistic | 470 |
| Frozen pairwise policy failed network gate | 496 |
| Protected reserve raised aggregate optimum | 700 |
| Frozen network policy failed protected gate | 712 |
| Balanced mode improved worst-site regret | 540 |
| Balanced mode increased aggregate regret | 528 |
| Maximum pairwise-to-network objective gap | 22 |
| Maximum network-to-protected objective gap | 12 |
| Maximum balanced worst-site improvement | 2 |

All executed assertions passed. The counts measure repeated synthetic computations, not independent observations, patients, service episodes, hospitals or trials. The 96 exhaustive checks cover the first seed, capacity 4, preparation budget 6, and every remaining factor and mode combination. Every selected policy is replayed directly. Neither this reference nor its fixtures constitute external replication.

## Grid and data structure

32 seeds × 2 ambiguity modes × 2 support sets × 4 capacities × 3 preparation budgets × 3 menu caps × 2 reserves = 9,216 contexts. There are 128 fixture banks before capacity and preparation constraints. Each CSV contains 2,304 data rows and a header. The summary contains 288 strata, each with 32 seeds, plus up to twelve illustrative disagreements.

The first recorded disagreement uses seed 0, no ambiguity, restricted joint support, capacity 6, preparation budget 9, menu cap 2 and reserve 0. Pairwise regret is 16 versus network regret 21. The selected pairwise witness has maximum pairwise demands (6,6), but total demands (9,8). The selected network witness has full demands (6,6). These vectors are maxima by dimension; they need not describe the same event. They are not actual staffing units.

Pairwise objective optimism occurred in 470 of 9,216 contexts; the selected pairwise witness failed transfer in 496. A reserve raised the optimized aggregate objective in 700 and selected frozen network witnesses failed the protected gate in 712. Balanced optimization improved the selected protected policy's worst-site regret in 540 contexts and increased aggregate regret in 528. This is not a fairness conclusion for actual patients; the objectives and resource gates are deliberately synthetic, and the protected optimizer's tie-breaker does not minimize worst-site regret among its aggregate-optimal assignments.

## Interpretation and limitations

The strongest result is structural: checking every pair of sites is not a valid general replacement for checking full simultaneous demand. An inexpensive relaxation may be useful for computational screening, but its selected policy requires full feasibility replay before any recommendation.

The numerical frequencies depend on the deterministic fixture and grid weights. They are not estimates of clinical overload, deployment risk, staffing needs, benefits or costs. The baseline is constructed to be feasible, so this experiment does not quantify unavoidable infeasibility of actual service plans. The model omits queueing, dynamic coordination, temporary resource transfer, outages, patient preferences, heterogeneous reserves, and clinical outcomes.

The JavaScript calculation function was run in the authoring runtime. The Node output wrapper was not independently executed and repository CI was not awaited. The committed data files are generated outputs; they must not be interpreted as handwritten implementation lines.
