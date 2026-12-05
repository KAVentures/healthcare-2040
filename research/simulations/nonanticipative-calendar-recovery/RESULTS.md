# Executed disruption sensitivity

All completed assertions passed after explicitly representing infeasible conditional measurement settings. An earlier attempted full run encountered an invalid assumption that a baseline policy was always feasible; the revised calculation reports impossible mandatory measurement as infinity and was run for all four delays. The earlier failed attempt is not included in the completed counts.

| Scheduling table diagnostic | Count |
|---|---:|
| cases | 18,432 |
| nominal | 7,956 |
| clairvoyant | 4,928 |
| online | 4,928 |
| static | 4,372 |
| perfectInformationGap | 0 |
| adaptivityGain | 556 |
| disruptionLoss | 3,028 |
| referenceChecks | 3,936 |
| referenceSchedules | 77,838 |
| singleScenarioChecks | 1,632 |

The adaptive solver matches clairvoyant feasibility in the stated 18,432-case table; it preserves 556 cases that no static schedule can satisfy. This is not a general equivalence: the separately executed three-slot example disproves it. The independent placement reference checked 3,936 table cases. Precomputation repeats for each delay; counts are reported once.

| Portfolio comparison | Settings |
|---|---:|
| Adaptive regret strictly worse than nominal, including infeasibility | 2,969,904 |
| Adaptive regret strictly worse than clairvoyant | 0 |
| Static regret strictly worse than adaptive, including infeasibility | 1,538,304 |
| No feasible adaptive investment policy given mandatory measurement | 245,760 |
| No feasible static investment policy given mandatory measurement | 983,040 |
| Information improves on one prepared portfolio in adaptive model | 1,256 |

A strict comparison includes a finite objective versus infinity, but equal infinities are ties. Maximum finite gaps exclude infeasible comparisons. Infeasibility here is conditional on the required synthetic measurement and task deadlines; it is not failure of ordinary care or proof that a real service must stop. A separately governed measurement-cancellation/fallback option is not modeled. No numeric clinical or monetary penalty is assigned.

| Disruption family | Settings | Worse than nominal | Worse than clairvoyant | Static worse than adaptive |
|---:|---:|---:|---:|---:|
| 0 | 2,359,296 | 130,564 | 0 | 0 |
| 1 | 2,359,296 | 531,480 | 0 | 0 |
| 2 | 2,359,296 | 1,074,456 | 0 | 0 |
| 3 | 2,359,296 | 1,233,404 | 0 | 1,538,304 |

| Computational diagnostic | Count |
|---|---:|
| matched | 36,864 |
| disruptionSettings | 9,437,184 |
| onlineDecisions | 37,748,736 |
| comparisonDecisions | 113,246,208 |
| uniqueCalls | 1,600,512 |
| cacheHits | 36,148,224 |
| auditedWitnesses | 2,202,624 |
| edges | 149,778,432 |
| nestingChecks | 226,492,416 |
| nominalGap | 2,969,904 |
| clairvoyantGap | 0 |
| staticGap | 1,538,304 |
| onlineInformation | 1,256 |
| nominalInfeasible | 0 |
| clairvoyantInfeasible | 245,760 |
| onlineInfeasible | 245,760 |
| staticInfeasible | 983,040 |
| maxNominalGap | 12,052 |
| maxClairvoyantGap | 0 |
| maxStaticGap | 12,052 |
| partitionSteps | 28,235,600 |
| cellScans | 7,073,068 |

The 37,748,736 adaptive cap-specific objectives are four times the predecessor's 9,437,184 calendar objectives. Equivalent eligible-action banks are reused, and the count includes infeasible objectives. The 1,600,512 cache-miss optimization calls and 36,148,224 cache hits include all four scheduling models, each returning four cap objectives. They are not independent patients, trajectories or independent real-world trials. Only distinct unrestricted adaptive witnesses within each matched context and fee are directly audited against every scenario-label edge. Repeated witnesses are rechecked against their actual resource predicates and budget. Infeasible settings have no witness. The reference scheduler is separately implemented, but no independent full portfolio solver or clinical transition replication is claimed.

The grid is fictional and its deliberately separated outages can strongly favor adaptive scheduling. No frequency, effect size, safety guarantee, actual capacity estimate or financial return for real hospitals can be inferred. Calculation functions from committed source ran in the authoring runtime. The Node filesystem and aggregation wrappers and repository CI were not independently executed. The reference-mode counterexample was tested directly before the final wrapper-only addition.
