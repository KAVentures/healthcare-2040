# Executed results

The calculation functions processed all four source tables. Every executed assertion passed. The experiment evaluates 36,864 matched configurations, four times the predecessor's policy grid, but reuses the predecessor's pathway outputs rather than claiming new patient-flow simulations.

| Quantity | Count |
|---|---:|
| designs | 36864 |
| sourceRows | 31104 |
| signalChanges | 17794 |
| signalComparisons | 196608 |
| candidateEvaluations | 1420208 |
| directEdges | 12533760 |
| assertions | 380088 |
| actualBetterImmediate | 40 |
| actualEqualImmediate | 15328 |
| actualWorseImmediate | 21496 |
| actualBetterBlind | 124 |
| actualBetterWait | 27400 |
| unionPenalty | 44 |
| unionEqualsActual | 36820 |
| frozenInvalid | 840 |
| frozenUnknown | 840 |
| frozenGateFailure | 0 |
| frozenUnknownEdges | 8512 |
| frozenGateEdges | 0 |
| frozenValidWorse | 48 |
| frozenValidEqual | 35976 |
| frozenClaimUnderstates | 36 |
| referenceChecks | 36 |
| referencePolicies | 516 |
| missingBetterBlind | 0 |
| missingDesigns | 9216 |

Direct edge checks include actual, union under both mappings, and frozen under both mappings. Some are repeated across matched configurations. Candidate evaluations count cache misses' candidate loops, not total operations or elapsed time. The assertion counter tracks declared comparison categories, not every internal input assertion. The whole-policy reference enumerates the Cartesian product of binary-label final choices for selected low-budget designs only; it is not an independent optimizer for all joint labels.

## By delay

| Days | Configurations | Frozen invalid | Frozen unknown | Frozen gate failure | Valid frozen worse | Actual beats blind | Union penalty |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 9216 | 224 | 224 | 0 | 0 | 24 | 0 |
| 3 | 9216 | 264 | 264 | 0 | 48 | 100 | 44 |
| 7 | 9216 | 0 | 0 | 0 | 0 | 0 | 0 |
| 14 | 9216 | 352 | 352 | 0 | 0 | 0 | 0 |

Frozen invalid is the union of missing-label and gate-failure configurations; these categories may overlap. Valid frozen worse compares actual realized regret with the correctly specified optimum. Frozen claimed regret understates realized regret only among policies that remain feasible; invalid policies have no assigned numeric realized maximum. Union penalty measures an increase in the stipulated regret due to protection against both mappings. It does not measure clinical cost or monetary return.

All counts are deterministic grid diagnostics, not estimates of prevalence or probability of clinical benefit. The full machine-readable summary retains grouped and illustrative extreme cases for each delay. The optional CSV generator makes all branch policies and counterfactual comparisons reproducible without committing thousands of generated rows merely to increase the repository line count. The calculations ran in the authoring runtime; the Node filesystem wrapper was not independently executed.

Independent pathway calibration, independent optimizer review, full-text source appraisal and clinical/economic evaluation remain pending.
