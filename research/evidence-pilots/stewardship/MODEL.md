# Interpretation, assumptions and reproducibility

This research package does not prescribe clinical management, choose drugs, determine eligibility for treatment or establish safety. The three historical cluster studies and the invented service exercise are separate.

## Study arithmetic

The Cambodian crude prescription difference is -4.4 percentage points, whereas the cluster-adjusted odds ratio is 0.64 (0.20–1.99). The model does not reconstruct the adjusted analysis or infer arm-specific recovery from a pooled rate. The Rwanda analysis records 14,246 new consultations outside the day-zero PP population. The Tanzania included, PP prescribing and ITT prescribing denominators are 44,306, 33,586 and 40,469 respectively; do not assume the same denominator for other endpoints. See [evidence and references](EVIDENCE.md).

A confidence interval upper bound below the prespecified relative margin can coexist with an interval entirely above one. In Rwanda this occurs in both reported ITT sensitivity contrasts for clinical failure. The code reports the two properties separately and never asserts clinical safety. It does not derive new confidence intervals, perform a cluster-adjusted analysis, validate the chosen margin or reproduce the original statistics. The observed severe-outcome and hospitalization comparisons warrant separate appraisal.

## Whole-roster logic

Given N eligible cases, P known positives and Q known negatives, the fraction positive is bounded by [P/N, (N-Q)/N] conditional on correct membership and labels. For two binary outcomes on the same roster, marginal counts alone imply intersection bounds [max(0,P1+P2-N), min(N-Q1,N-Q2)]. With linked observations the model instead counts known joint positives and cases where the intersection is impossible. Neither approach estimates statistical uncertainty, resolves biased ascertainment or models causal effects.

The eight fictional episodes retain independent decision appropriateness, prescribing, dispensing, referral, receiving-service completion, recovery and severe outcomes separately. Two cases are known both appropriate and recovered; three cases cannot satisfy that joint endpoint; the remaining three are unresolved. The conditional joint fraction lies in [0.25, 0.625]. The known-referral cohort is a selected denominator, not the entire population. The prototype assumes dispensing and completed referral relate to the registered prescription or referral; real external treatment or walk-in service needs its own recorded identity. No patient data or real drug identity exists here.

## Matched service capacity exercise

All arrivals, work stages, capacity and time are arbitrary integer units. Each period introduces a fixed number of fictional episodes. A declared subset requires abstract treatment work, another requires receiving-service work, and the remaining group requires assessment and follow-up only. These path labels are fixed inputs, not inferred diagnoses. Treatment work is not antibiotic dispensing in this model. Real episodes may require multiple, overlapping or changing services; this exercise uses disjoint fixed paths and one resource slot per stage.

Every resource reserves ordinary demand before new work. Remaining slots serve episodes in fixed arrival order, with at most one stage per period. Completion is an abstract follow-up stage, not clinical recovery. Delayed reporting separates latent modeled completion from known recorded completion. All eligible mature episodes remain in denominators. No patient-level risk, pricing, preferences, resistance, real clinical workload or optimized allocation is represented.

| Axis | Levels |
|---|---|
| Arrivals per period | 8, 12 |
| Treatment-path arrivals | 2, 4 |
| Referral-path arrivals | 1, 3 |
| Diagnostic capacity | 4, 8 |
| Pharmacy capacity | 3, 6 |
| Receiving capacity | 2, 5 |
| Follow-up capacity | 5, 10 |
| Ordinary demand per resource | 1, 3 |
| Recording delay | 0, 2 |

The four matched plans use ordinary capacity; extra assessment slots; extra assessment and diagnostic slots; or extra assessment, diagnostic and downstream slots. Capacity additions are not resource- or price-matched; the exercise is not an investment ranking or cost-effectiveness analysis. It illustrates how a service bottleneck and fixed scheduling order can change the outcome of an upstream improvement. The stronger plan can consume more real resources; appropriate comparisons must use actual local costs and outcomes.

| Comparison, modeled timely completion | Higher | Equal | Lower |
|---|---:|---:|---:|
| Extra assessment vs ordinary | 38 | 474 | 0 |
| Extra diagnostics vs extra assessment | 122 | 360 | 30 |
| Extra downstream vs extra diagnostics | 456 | 56 | 0 |

There are 512 contexts and 2,048 runs, each over twelve periods, with a four-period abstract completion horizon. More diagnostic work may change the mix and order of cases entering follow-up; this is one reason the fixed-policy exercise can produce fewer timely completions. The counts are conditional on the invented grid and are not probabilities, patient effects or estimates for any country. See [per-context results](contexts.jsonl) for all matched comparisons.

## Verification

The exact committed pure model and regression bodies were executed in an isolated JavaScript runtime with JSON inputs injected and a small assertion adapter. 1,410,494 assertions passed, covering 1,771 binary count configurations, 812 joint-marginal configurations, 2,048 runs, 24,576 periods and 24,576 historical readouts. Both derived outputs matched exactly. Repeated computational checks are not independent scientific observations. Native Node filesystem execution and CI were not awaited. No clinical deployment or patient-level conclusion follows.

## References

[Study extraction and sources](EVIDENCE.md), [prospective protocol](PROTOCOL.md), [field worksheet](FIELD_RECORD.md), [derived output](derived.json), [model](model.mjs), [test suite](test_model.mjs).
