# Synthetic expected-count laboratory

Not fitted, empirical, a clinical threshold, or economic forecast. All inputs are invented. The four policy intensities are illustrative choices, not estimates of AI versus non-AI effects. They share common classification assumptions.

For 1,000 opportunities, low-value fraction q defines L=1000q, H=1000−L. True and false flags depend on sensitivity, specificity and policy intensity. Override prevents some false removals, and rescue restores some missed indicated care late. Appropriate removal also falls with review and override; this simplified dependence is hypothetical. Net minutes = minutes from appropriate removals − flag review − restoration. Unsafe removal never counts as gross released resource. Redeployment is capped by nonnegative net release and assumed demand. This is one fungible resource, not system expenditure.

The omission outcome is unresolved indicated care, distinct from late restoration. Observed omissions equal modeled omitted × observation fraction; the conservative logical upper bound assigns every unobserved indicated opportunity to omission. Observation is assumed uniform here. The 1% threshold is arbitrary, omits late-care severity and finite-sample uncertainty, and is NOT a clinical gate. No row constitutes a go decision.

## Scenario space

Eight four-level dimensions: low-value prevalence, detection sensitivity, specificity, override, rescue, ascertainment, redeployment demand and minutes per opportunity. 65536 contexts and 262144 policy evaluations; 1835008 invariant assertions executed directly using the same JS functions during authoring. Repository Node tests and CI not executed here. Enumeration is not a probability distribution and counts are not probabilities of success.

| Policy | Positive net release | Redeployment | Complete modeled omission ≤1% | Logical upper bound ≤1% | Both positive release and upper bound |
|---|---:|---:|---:|---:|---:|
| unchanged | 0 | 0 | 65536 | 16384 | 0 |
| narrow-review | 14144 | 10608 | 57344 | 0 | 0 |
| broad-review | 6144 | 4608 | 48128 | 0 | 0 |
| high-coverage | 2432 | 1824 | 45056 | 0 | 0 |

No active policy passes both conditions. This negative result is partly structural: observation never exceeds 99%, so any strictly positive omission pushes the worst-case upper bound beyond the threshold. It does NOT prove that real de-implementation cannot be safe. Future scenario work should vary ascertainment beyond 99%, incorporate targeted verification and distinguish severity and late restoration. The unchanged arm has zero intervention-attributable omissions by construction, not evidence that usual care is harmless.

## Reproduce

Run `node --test test_model.mjs`, or `node --input-type=module -e "import {summarize,levels,policies} from './model.mjs'; console.log(JSON.stringify(summarize(levels,policies),null,2))"` from this directory. The saved summary is reproducible without storing every row.
