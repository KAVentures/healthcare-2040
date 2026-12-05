# Executed shared-readiness results

| Quantity | Count |
|---|---:|
| matched | 36864 |
| profileEvaluations | 147456 |
| capEvaluations | 589824 |
| directEdges | 40108032 |
| capChecks | 442368 |
| feeChecks | 442368 |
| relaxationChecks | 294912 |
| blindChecks | 184320 |
| freeInformation | 124 |
| freeTwoRetains | 36864 |
| penaltyConfigurations | 364 |
| informationConfigurations | 132 |
| twoRetains | 147456 |
| threeRetains | 147456 |
| relaxationGap | 16 |
| maxReadinessPenalty | 2155 |
| maxRelaxationGap | 338 |
| positiveReadinessWitness | 2688 |
| earlyChanges | 29652 |
| cellScans | 7073068 |
| partitionSteps | 17708300 |
| uniqueFrontiers | 723504 |
| resourceSets | 166208 |
| dominatedSets | 94976 |

Every executed assertion passed. There are 36864 matched underlying settings and 147456 fee-specific settings; each has four cap-specific optima, giving 589824 decisions. That is four times the predecessor's cap-specific count, not four times as many distinct clinical situations or pathway simulations. The 31,104 stored pathway rows are reused.

## Paired fee profiles

| Fee per later capability | Settings | Positive regret penalty vs zero | Information improves over one portfolio | Two retain unrestricted | Three retain unrestricted | Branch-only relaxation strictly better | Chosen unrestricted witness pays readiness | Max penalty |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | 36864 | 0 | 124 | 36864 | 36864 | 0 | 0 | 0 |
| 1 | 36864 | 116 | 8 | 36864 | 36864 | 8 | 2688 | 2155 |
| 2 | 36864 | 124 | 0 | 36864 | 36864 | 8 | 0 | 2155 |
| 3 | 36864 | 124 | 0 | 36864 | 36864 | 0 | 0 | 2155 |

The zero-fee regression reproduced the predecessor's 124 information-beneficial settings and full retention with two portfolios. Counts at positive fee levels may include identical underlying conditions. A readiness penalty is measured in invented regret units, not monetary cost or clinical harm. A positive branch-only gap measures optimism from ignoring the shared charge within the specified model; a zero gap does not imply real preparation has no opportunity cost. Counts of positive-readiness witnesses depend on deterministic tie handling, and are not estimates of optimal minimum spending.

## Independent comparison

The matrix oracle checked 4096 cap-specific objectives in 1024 abstract matrices, enumerating 287338 full label-to-action maps. It computes the union and budget directly for each assignment, not using the prepared-set pruning or label partition. All agreed. Every returned hospital policy was checked against its actual union, its menu cap, and all scenario-label edges. The zero-fee aggregate regression is not rowwise independent verification of the full pathway model.

## Selected examples

- Delay 1: largest observed fee penalty 639, largest relaxation gap 0; full witness details in summary.json.
- Delay 3: largest observed fee penalty 2155, largest relaxation gap 338; full witness details in summary.json.
- Delay 7: largest observed fee penalty 0, largest relaxation gap 0; full witness details in summary.json.
- Delay 14: largest observed fee penalty 0, largest relaxation gap 0; full witness details in summary.json.

The calculation functions were executed on the committed source tables. Node file wrappers and repository CI were not independently executed. The results are deterministic sensitivity diagnostics, not independent observations or clinical probabilities. Independent implementation, clinical and economic appraisal remain pending.
