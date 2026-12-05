# Executed fictional research results

## Experiment A: discordant local observations

| Measure | Count |
|---|---:|
| Fixture banks | 2,048 |
| Matched contexts | 122,880 |
| Complete policy profiles | 1,492,992 |
| Mode-context optimizations | 737,280 |
| Feasible witnesses replayed | 681,984 |
| Infeasible mode-context combinations | 55,296 |
| Raw event replay visits including transfer | 12,552,192 |
| Ordering assertions | 737,280 |
| Direct reference comparisons | 192 |
| Direct reference candidate policies | 98,240 |
| Sync better than blind | 22,022 |
| One-error objective strictly worse than sync | 22,022 |
| Two-error strictly worse than one-error | 0 |
| Arbitrary strictly worse than two-error | 0 |
| One-error better than blind | 0 |
| Frozen sync witness failed one-error support | 30,016 |
| Frozen sync witness failed arbitrary support | 30,016 |
| Paid sync worse than feasible blind (both feasible) | 43,003 |
| Paid sync infeasible while blind feasible | 18,432 |
| Maximum finite one-error regret gap | 12 |

128 seeds × 2 heterogeneity × 2 background-shock × 2 eligibility × 2 outage-support × 5 capacities × 2 reserves × 3 preparation budgets × 2 menu caps = 122,880 contexts. Each compares six modes. The direct reference covers seed 0, capacity 5, budget 5, menu cap 3, across the remaining factors and six modes. Every feasible selected witness is replayed. Counts involving infeasibility retain it as an extended objective; no artificial finite regret is substituted.

In every context, arbitrary-signal and blind optimal aggregate regrets were equal, as proved under the stated assumptions. On this grid allowing one error erased the synchronous advantage in every context where such an advantage occurred. That observed stronger collapse is fixture-specific, not a theorem about healthcare coordination. A frozen witness can fail even without a strict optimized gap.

First example: seed 0, homogeneous, no extra shock, unrestricted eligibility, exclusive faults, capacity 4, reserve 0, budget 5, cap 3. Sync, one-error, two-error, arbitrary, blind and paid sync objectives are 10,15,15,15,15,15. The sync witness has ID 5 and uses both nonbaseline alternatives, but it fails expanded support. The one-error optimizer uses the all-baseline witness in this example. All units are invented.

## Experiment B: admission under discordance

| Measure | Count |
|---|---:|
| Fixture banks | 768 |
| Matched contexts | 36,864 |
| Complete profiles across capacity/reserve | 4,478,976 |
| Mode-context optimizations | 147,456 |
| Feasible selected witnesses | 147,456 |
| Selected-witness event replays | 1,720,320 |
| Ordering assertions | 110,592 |
| Direct reference comparisons | 64 |
| Direct reference candidate policies | 46,656 |
| Atomic better than strict | 1,288 |
| Fixed better than strict | 4,334 |
| Count better than strict | 4,490 |
| Fixed better than atomic | 3,318 |
| Count better than fixed | 200 |
| Fixed better than count | 0 |
| Frozen strict failed reduced capacity | 18,564 |
| Frozen atomic failed reduced capacity | 19,432 |
| Frozen fixed failed reduced capacity | 20,786 |
| Frozen count failed reduced capacity | 20,790 |
| Maximum fixed or count regret improvement | 7 |

32 seeds × 2 heterogeneity × 2 eligibility × 2 support × 3 signal-discordance levels × 4 capacities × 2 reserves × 3 budgets × 2 menu caps = 36,864 contexts. Each compares four modes. The direct reference covers seed 0, capacity 5, budget 5, menu cap 3, one-error support, and remaining factors. All selected witnesses were audited.

First positive example: seed 0, homogeneous, unrestricted eligibility, exclusive faults, one-error support, capacity 4, reserve 0, budget 5, cap 3. Strict, atomic, fixed and count objectives are 15,15,10,10. The selected fixed and count witnesses each have a worst rejection count of one. This is not completed patient care. The capacity-reduction stress test retains each selected decision without renewed verification.

## Combined scope

159,744 matched contexts, 884,736 policy-mode optimizations, 256 direct objective cross-checks, 847,872 ordering assertions, 14,272,512 replay event visits (including expanded-support transfer in A). These are repeated computation counts from two different finite mechanisms, not a pooled sample, independent clinical trial or estimated real-world risk.

All executed assertions passed in the authoring runtime. The two committed Node wrappers were not separately executed under Node and repository CI was not awaited. The JSON files are generated research results, not independently authored code. Independent mathematical, operational, clinical and economic appraisal remains pending.
