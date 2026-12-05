# Executed bounded-menu results

| Quantity | Count |
|---|---:|
| matched | 36864 |
| capEvaluations | 147456 |
| directEdges | 10027008 |
| monotonicityChecks | 110592 |
| blindChecks | 46080 |
| unrestrictedInformation | 124 |
| twoRetains | 36864 |
| threeRetains | 36864 |
| twoImprovesOne | 124 |
| threeImprovesTwo | 0 |
| fiveImprovesThree | 0 |
| infoRetainedTwo | 124 |
| infoRetainedThree | 124 |
| maxTwoPenalty | 0 |
| maxThreePenalty | 0 |
| candidateEvaluations | 1202688 |
| partitionSteps | 5745284 |
| distinctOne | 36864 |
| distinctTwo | 36988 |
| distinctThree | 36988 |
| distinctFive | 36988 |
| sourceRows | 31104 |

All completed assertions passed. The 36864 matched configurations are the prior action-dependent measurement grid with four caps (1,2,3,5). The 147456 cap-specific optimized decisions are four times the prior configuration count, not four times as many distinct clinical situations or pathway runs. The source rows were checked for schedule identity, costs, nonnegative integers, conservation and absence of future information in the prefix.

| Comparison | Count |
|---|---:|
| Any benefit of unrestricted information compared with one menu entry | 124 |
| Two entries retain unrestricted optimum (all settings) | 36864 |
| Three entries retain unrestricted optimum (all settings) | 36864 |
| Two entries retain unrestricted optimum among information-beneficial settings | 124 |
| Three entries retain unrestricted optimum among information-beneficial settings | 124 |
| Three entries improve on two | 0 |
| Unrestricted improves on three | 0 |

Report the informative subset separately because most settings already have zero information advantage. The maximum regret penalties for two and three entries are 0 and 0 in the invented loss units. They are not costs or clinical risks. The unrestricted information count agrees with the prior study's 124 cases; this is an aggregate regression comparison, not row-by-row proof of equality with the prior optimizer.

The independent matrix oracle enumerated 141236 full label-to-action assignments across 512 matrices and checked 2048 cap-specific objectives, including impossible cases. All agreed. Direct hospital scenario-label validation counts repeated evaluation edges, not independent observations. Candidate and partition counters record algorithm operations on cache misses, not wall time or computational complexity measurements. The chosen distinct-menu counts are summed over matched settings, not minimum menu sizes at a fixed optimum.

The calculation functions executed against committed source tables in the authoring runtime. The Node filesystem wrapper has not independently been executed. Optional CSV output preserves every cap-specific policy in a paired row, without committing large derived datasets. No real measurement instrument, actual clinical gate, clinical benefit, financial return or staffing advice is established.
