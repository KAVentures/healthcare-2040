# Executed role-constrained readiness sensitivity study

All completed assertions passed. The experiment reused 31,104 stored synthetic pathway rows and evaluated 36,864 matched underlying settings, 147,456 fee-specific settings and 589,824 fee/resource-specific settings. The four caps yield 2,359,296 strict cap-specific decisions, four times the predecessor's 589,824. An equal number of pooled cap-specific optima were computed separately. These are deterministic mathematical configurations, not independent observations or new pathway simulations.

| Resource profile | Settings | Positive strict penalty vs financial-only | Pooled unrestricted gap | Pooled unrestricted witness infeasible by role | Information improves strict optimum | Two retain unrestricted |
|---|---:|---:|---:|---:|---:|---:|
| Financial only | 147456 | 0 | 0 | 0 | 132 | 147456 |
| Broad | 147456 | 0 | 0 | 0 | 132 | 147456 |
| Constrained | 147456 | 11508 | 0 | 0 | 132 | 147456 |
| Tight | 147456 | 85344 | 2704 | 2704 | 20 | 147456 |

Across all role/fee settings, separate resource limits worsened unrestricted regret in 96852 settings relative to the financial-only comparator. The pooled unrestricted optimum was strictly more favorable in 2704 settings, and every such returned witness failed a separate role limit. The largest strict penalty was 7356; the largest pooling gap was 2215. Both are invented regret units, not hours, kronor or measures of harm. The results are conditional on the fixed pathway proxy and artificial resource definitions.

The financial-only comparator reproduced the predecessor's aggregate count of 132 information-beneficial fee-specific settings (124 at zero fee and eight at fee one), and two masks retained the unrestricted optimum in all 147,456 fee-specific settings. This is an aggregate regression comparison, not rowwise independent verification. Under the new resource limits the number of information-beneficial settings can rise, because the cost and capacity constraint changes the static and adaptive feasible sets; this is not evidence that scarcity makes clinical measurement beneficial.

## Completed verification

| Quantity | Count |
|---|---:|
| matched | 36864 |
| feeSettings | 147456 |
| roleSettings | 589824 |
| decisions | 2359296 |
| pooledDecisions | 2359296 |
| edges | 200540160 |
| capChecks | 3538944 |
| resourceChecks | 1769472 |
| feeChecks | 1769472 |
| relaxationChecks | 4718592 |
| blindChecks | 737280 |
| financialInformation | 132 |
| financialTwoRetains | 147456 |
| resourcePenalty | 96852 |
| pooledGap | 2704 |
| pooledInvalidWitness | 2704 |
| information | 416 |
| twoRetains | 589824 |
| maxPenalty | 7356 |
| maxGap | 2215 |
| partitionSteps | 23959796 |
| uniqueFrontiers | 970112 |
| cellScans | 7073068 |
| Independent abstract matrices | 2048 |
| Matrices with nonzero early masks | 1971 |
| Complete reference policy assignments (strict and pooled runs) | 627048 |
| Independent objective comparisons | 16384 |

Direct edge counts cover all four strict witnesses plus the pooled unrestricted witness. Other pooled cap optima are not included in that edge count. Matrix enumeration covers infeasible problems as well as feasible ones; the reference used one fixed early mask per matrix rather than optimizing all early masks. The hospital solver enumerates all early masks. Candidate scans, unique frontiers and partition steps count internal algorithm work, not independent patients or statistical reliability trials. The summaries preserve selected extreme witnesses and all aggregated results by delay and resource level.

The calculation functions from the committed source were executed in an isolated JavaScript runtime. The Node filesystem wrapper and CI were not independently executed. The resource constraints and costs are not empirical and the model has no authority for clinical or staffing decisions. No claim of actual financial return, treatment benefit or risk reduction.
