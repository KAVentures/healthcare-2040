# Synthetic first-contact and receiving-capacity laboratory

All inputs and profiles invented. The one-period expected-work model has 1,000 abstract opportunities, not patients or observed cases. It does not represent clinical urgency rules, actual timing, severity, harms, patient choices, routine-route access, dynamic queues or measured model accuracy.

Urgent opportunities U=1000p, routine opportunities R=1000−U. Covered direct urgent signal U×coverage×min(1,sensitivity×profile multiplier); unnecessary higher-resource routine signal R×coverage×min(1,false-positive rate×profile multiplier). Hypothetical fallback rescues a fraction of urgent opportunities missed by direct signal. All accepted requests share a fictional acceptance fraction. This does not model actual patient choice or acceptance decisions. Receiving capacity is abstract fungible work; a protected ordinary-care reserve is allocated first, then urgent requests, then higher-resource routine requests, then any remaining ordinary demand. The order is an algebraic stress assumption, not a clinical triage policy. Routine opportunities not escalated are not assigned a clinical outcome; the model cannot assess routine under-treatment.

Keep missed urgent opportunities, higher-resource routine use, ordinary-care displacement and backlog distinct. Strict synthetic dominance means greater or equal urgent completion, no more ordinary misses, and no greater unnecessary higher-resource routine completion, with at least one strict improvement. Routine use is treated as unnecessary by construction; real patients may require escalation. A favorable hypothetical profile does not establish AI benefit. Higher assumed sensitivity and fallback in the targeted profile are input assumptions.

## Grid and results

Seven five-level factors, four levels of ordinary demand, two reserve levels; four matched profiles. 625,000 contexts, 2,500,000 evaluations, 20,000,000 arithmetic invariant checks executed directly during authoring. Repository Node runner and CI not executed. Enumeration is not a probability distribution.

| Profile | Mean urgent missed | Mean ordinary missed | Mean higher-resource routine use | Mean backlog | More urgent completed vs current | More ordinary misses vs current | Dominates current |
|---|---:|---:|---:|---:|---:|---:|---:|
| current | 150.381 | 110.742 | 34.435 | 37.565 | 0 | 0 | 0 |
| structured | 139.607 | 114.495 | 36.581 | 51.680 | 493150 | 143384 | 92700 |
| broad | 135.538 | 121.572 | 57.248 | 88.945 | 493150 | 159762 | 94813 |
| targeted | 134.030 | 113.708 | 28.306 | 49.505 | 493150 | 112507 | 380643 |

An increase in urgent completions can coexist with displaced ordinary care under fixed capacity. The model gives urgent requests priority by assumption; real receiving workflows may fail to recognize urgency or require nonfungible resources. The ordinary reserve is structural, not an empirically validated quantity. Grid means are not clinical forecasts.

## Reproduction and limits

Run `node --test test_model.mjs`, or import `summarize,levels,policies` and call `summarize(levels,policies)`. Eight invariants per evaluation cover conservation, nonnegative work, capacity and reserve. Extend with explicit routine completion, clinical severity, actual waiting time, separate roles, uncertain reference labels, subgroup access, changing context, patient preferences, recovery and independent outcomes before calibration. Compare conventional reform and supervised AI in the proposed protocol; do not use synthetic parameters as thresholds.
