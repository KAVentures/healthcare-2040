# Paired compatibility and prefix-gate sensitivity

This diagnostic reads the committed pathway and policy datasets rather than rerunning the staged transition. It matches every schedule with no early investment or a constant action mask at the predecessor's shared three- and seven-day delays. Static schedules match the predecessor's day-zero activation case. The no-action schedule is counted once per delay as static. The comparison covers costs, two-group arrivals, completions, cumulative stock, assessment, boarding and readiness exposure, terminal stock, peak occupancy, assessment events and transfer events.

| Cross-check | Completed |
|---|---:|
| Matched schedules | 4032 |
| Static schedules | 2048 |
| Wait-only schedules | 1984 |
| Exact field equality checks | 72576 |

Every equality passed. This is a regression comparison to the predecessor's generated synthetic results, not an independent hospital model or empirical validation. The two versions share the same transition assumptions.

## Prefix-gate sensitivity

Pair every configuration without a prefix gate with the identical configuration requiring prefix nonworsening, including identical scenario set, budget, tolerance, weights, delay, measurement cost, measurement type and signal ambiguity. Compare returned primary regret and selected policy.

| Paired diagnostic | Count |
|---|---:|
| Complete pairs | 4608 |
| Staged regret changed | 0 |
| Wait regret changed | 0 |
| Immediate regret changed | 0 |
| Early mask changed | 0 |
| Final branch map changed | 0 |
| Staged regret higher | 0 |
| Staged regret lower | 0 |
| Staged regret equal | 4608 |
| Net positive without prefix gate | 308 |
| Net positive with prefix gate | 308 |
| Net positive lost under prefix gate | 0 |
| Net positive gained under prefix gate | 0 |

The scenario-specific clairvoyant reference is recalculated under each gate. Thus regret values can move in either direction when the gate changes; this is not a violation of nesting for a fixed comparator. Absolute optimal feasible loss cannot decrease when an additional constraint is imposed for a fixed scenario, but regret subtracts a potentially changed oracle. The diagnostic does not treat the movement of regret as an independently measured clinical improvement.

| Delay | Pairs | Changed staged regret | Changed early mask | Positive net lost | Positive net gained |
|---:|---:|---:|---:|---:|---:|
| 1 | 1152 | 0 | 0 | 0 | 0 |
| 3 | 1152 | 0 | 0 | 0 | 0 |
| 7 | 1152 | 0 | 0 | 0 | 0 |
| 14 | 1152 | 0 | 0 | 0 | 0 |

The prefix gate is a model-level aggregate constraint, not a medical threshold. It may affect the decision even when a final-horizon gate passes. In a real study, evaluate short-term harms, actual access, clinical outcomes and human fallback separately. Do not waive clinical safety to obtain a better modeled regret. The JavaScript calculation ran against committed CSVs in the authoring runtime. The Node filesystem wrapper was not independently executed. No new empirical sources or parameter estimates are introduced.
