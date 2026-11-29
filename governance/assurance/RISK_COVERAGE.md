# Risk, coverage and escalation

## Definitions

Let eligible cases be the denominator. The system accepts a fraction c for the defined action and defers the remainder. Conditional retained error is the probability of a defined harmful failure given acceptance. Deferred cases have their own outcomes and waiting time. An action-level error rate is not the same as patient-level harm.

For mutually exclusive accepted and deferred branches, total failure probability is c times the accepted-branch failure probability plus (1-c) times the deferred-branch failure probability. This is a probability identity, not an independence assumption. Define endpoint, severity, exposure and branch membership consistently.

An accepted branch may be safer than the baseline while the overall workflow performs worse if deferral is delayed or unavailable. Conversely, evaluating only full automation can obscure strong performance on a well-defined subset. Report the full curve and all-case outcomes.

## Evaluate a deferral policy

Use independent adjudication, fixed and refreshed validation, and local calibration. Compare thresholds on a calibration set, then lock them before confirmatory testing. Document coverage and error severity by relevant subgroup and task. Report false deferral and workload, actual escalation success, time and patient burden. Measure risk among rejected cases rather than assume human fallback is perfect.

No universal risk threshold is defined. A clinically acceptable margin depends on consequence, baseline, population, law, patient preference and available alternatives. Do not infer acceptability from a mathematically favorable synthetic scenario.

## Distribution shift

Check temporal and site changes, model upgrades, language, missingness, workflow, treatment practices and patient mix. Monitor both outcomes and leading indicators. Do not automatically recalibrate without approval if this changes permissions or the clinical decision. A model's confidence can be miscalibrated; a conformal set is not a clinical recommendation by itself.

## Worked illustration

Assume 80% acceptance, a 0.1% defined failure rate among accepted cases, and 1% among deferred cases, all synthetic. The total failure probability is 0.28%. If the deferred branch has a 5% rate because timely human access is unavailable, the total becomes 1.08% even though accepted performance is unchanged. This demonstrates why capacity and fallback belong inside the safety case.

These invented values are not estimates, patient risk advice, or thresholds. See the [synthetic model](../../research/simulations/assurance/README.md).
