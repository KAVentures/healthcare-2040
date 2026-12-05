# Executed synthetic results

The calculation functions were executed in the authoring runtime. The Node wrapper is committed for reproduction, but was not separately executed under Node. No repository CI wait was requested.

| Quantity | Count |
|---|---:|
| contexts | 13824 |
| policies | 41472 |
| menuCandidates | 588672 |
| witnessEdges | 345600 |
| oracleCases | 648 |
| oracleAssignments | 839808 |
| orderingChecks | 56448 |
| countOptimistic | 3049 |
| sharedImprovesAdditive | 628 |
| sharedMatchesCount | 10775 |
| strictPrepPenaltyMax | 14 |
| moreCapacityHelps | 1961 |
| moreMenusHelps | 1488 |
| confusionWorsens | 1197 |

The grid contains 32 deterministic seeds, four invented severity settings, three branch budgets, four preparation budgets, three menu caps and three nested observation-ambiguity settings. Each matched context compares three cost-accounting regimes. None is a patient, hospital, trial or estimate of real effectiveness.

Count-only regret was strictly lower than shared-resource regret in 3049 contexts. Shared-resource regret was strictly lower than additive-resource regret in 628 contexts. Maximum shared-minus-count penalty was 14 invented loss units. These demonstrate possible mechanisms, not frequency estimates for healthcare.

All primary policies were replayed against original scenario eligibility and losses. The exhaustive assignment oracle compared 648 objectives using 839808 complete assignments. Monotonicity and nested feasible-set assertions passed. Reference cases cover the first seed and first two severity settings, not all cases; shared fixture generation is not independent clinical validation.

The JSON records all 36 noise/preparation/cap strata and eight illustrative witnesses where available. To reproduce, run `node model.mjs > reproduced.json` from this directory and compare the parsed output with summary.json. Counters are repeated algorithm operations, not independent observations. Interpret the sensitivity comparisons within this finite abstraction only.
