# Executed synthetic calculations

## Experiment A: dominating combined outage

| Quantity | Count |
|---|---:|
| Fixture banks | 256 |
| Matched contexts | 18,432 |
| Compressed complete policy profiles | 186,624 |
| Policy optimizations | 73,728 |
| Raw event replay visits including frozen transfer | 9,505,584 |
| Direct reference objective comparisons | 64 |
| Direct reference candidate-policy visits | 16,768 |
| Information ordering assertions | 55,296 |
| Adjacent-grid monotonicity assertions | 301,056 |
| Frozen nominal policies failing at least one expanded event | 8,731 |
| Blind robust objective worse than nominal optimum | 8,721 |
| Strict coarse-over-blind improvement | 0 |
| Strict exact-over-coarse improvement | 0 |
| Maximum robust-minus-nominal regret | 22 |
| Maximum frozen overload | 3 |

The grid is 32 seeds × 2 local ambiguity settings × 2 joint-state support sets × 2 background-shock settings × 4 capacities × 2 reserve settings × 3 preparation budgets × 3 menu caps. The 64 direct reference comparisons cover the first seed, capacity 5, preparation budget 5 and menu cap 2 across remaining factors and all four modes. The model executed all assertions successfully.

The 8,731 frozen transfer failures measure whether a selected nominal witness fails at least one outage-inclusive event, not how often individual raw events fail. The 8,721 strict gaps measure optimization problems with different supports. Equality in the remaining information comparisons follows from the dominating combined fault structure; the result is not a general statement that outage monitoring is worthless.

## Experiment B: non-dominating exclusive faults and noisy signals

| Quantity | Count |
|---|---:|
| Matched contexts | 30,720 |
| Policy optimizations including infeasible cases | 184,320 |
| Feasible witnesses directly replayed | 170,496 |
| Infeasible mode-context combinations | 13,824 |
| Information ordering assertions | 153,600 |
| Exclusive-support contexts with exact-over-blind gain | 2,816 |
| Common-support contexts with exact-over-blind gain | 0 |
| Coarse-over-blind gain in either support | 0 |
| Adjacent-ambiguity objective worse than exact | 0 |
| Swapped-fault ambiguity objective worse than exact | 2,816 |
| Feasible paid signal worse than feasible blind | 12,323 |
| Paid signal infeasible while blind is feasible | 4,608 |
| Direct recursive reference comparisons | 10 |
| Complete feasible reference assignments visited | 130 |
| Maximum exact-over-blind improvement | 10 |
| Maximum ambiguity penalty | 10 |

The grid is 64 seeds × 2 heterogeneity settings × 2 background-shock settings × 2 supports × 5 capacities × 2 reserves × 3 preparation budgets × 2 menu caps. Each support has 15,360 contexts. Six policy modes are compared in each. The 13,824 infeasible combinations include all affected modes; the separate paid-signal infeasibility count conditions on blind feasibility. No failed mode is silently replaced by a baseline or included as a finite regret.

The 10 recursive objective comparisons cover only two support sets and five free observation structures at the first seed, homogeneous setting, no shock, capacity 5, zero reserve, preparation budget 3, cap 2. They are deliberately small reference checks; they do not establish exhaustive independent testing of the whole grid or the paid channel. Every feasible selected witness is separately raw-replayed.

Exact public signals improved the robust optimum in 2,816 of the 15,360 exclusive-support contexts. Adding the combined outage removed the gain in this model. The paid exact-signal comparator can be worse than blind or infeasible, since the assumed channel consumes both preparation budget and runtime resources. These counts do not measure costs, effectiveness or failure rates of actual signals.

## Combined computational accounting

| Quantity | Combined count |
|---|---:|
| Matched contexts across distinct experiments | 49,152 |
| Policy-mode optimizations | 258,048 |
| Direct objective cross-checks | 74 |
| Ordering/monotonicity assertions | 509,952 |

The two models use different units and supports. Adding operation counts documents computational scope, not a pooled effect or sample size. Do not combine numerical regrets across experiments. All asserted checks passed in the authoring runtime. The committed Node entry points were not separately executed under Node and repository CI was not awaited. Independent clinical, economic, mathematical and statistical appraisal remains outstanding.
