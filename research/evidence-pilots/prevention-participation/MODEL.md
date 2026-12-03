# Model interpretation and reproduction

Research only. The published aggregates and invented service exercise are separate. No clinical prediction, clinical eligibility decision, programme recommendation, actual outcomes or clinical authorization.

## Descriptive reconstruction

The primary randomized arm totals and initiation and achievement counts are published. The stage cells are reconstructed under the explicit assumption that each displayed percentage is rounded to the shown precision, including both endpoints of ties. Requiring both the stage achievement percentages and the achievement-stage distribution to match yields a unique integer solution per arm.

| Arm | Stage | Reconstructed count | Reconstructed achievers |
|---|---|---:|---:|
| AI | Not initiated | 12 | 3 |
| AI | Initiated, not completed | 54 | 12 |
| AI | Completed | 117 | 43 |
| Human | Not initiated | 32 | 9 |
| Human | Initiated, not completed | 60 | 17 |
| Human | Completed | 93 | 33 |

These are derived cells, not independently retrieved raw counts. The crude initiation contrast is +10.74 percentage points; the reported-composite count contrast is −0.20 percentage points. Neither contrast proves the effect of completion as an intervention. No confidence interval is derived from the reconstructed cells.

The primary report used a prespecified convention for missing outcomes. The alternative arithmetic uses the 55 participants without complete 12-month data and unknown arm allocation. Assuming the reported achievers are known positives and the 55 are otherwise unconstrained, the sharp risk-difference range is −29.93 to +29.86 percentage points. This deliberately weak-information range is not the trial confidence interval, its sensitivity analysis or a contradiction of its reported noninferiority result. Exact arm counts or justified assumptions can tighten it.

For the preference report, conditional on all 142 and 130 survey respondents answering the question, nearest-one-decimal rounding yields 66 and 41 preferring the other route. The all-assigned logical ranges are 36.1–58.5% and 22.2–51.9%. Nonrespondent opinions are unknown, and the post-intervention opinions do not identify baseline preferences or a choice-strategy effect. No comparative preference p-value is reconstructed.

The selected AI-arm engagement analysis includes 151/183 assigned people; its feature survey includes 128/183 assigned people. The twelve displayed histogram counts sum to 151. They are displayed bins, not individual engagement trajectories. No causal engagement effect follows.

## Fictional service access exercise

The finite roster contains explicitly declared reachable status, accepted routes, preference, digital access, required work and an independent endpoint. Preference is not acceptance. Missing access does not imply refusal. A route is started only if declared accepted and accessible, with sufficient abstract capacity. Ordinary demand is reserved first. The navigation scenario assumes that an available navigation unit resolves the declared digital-access barrier; that assumption is artificial and not an observed intervention effect. It does not imply real barriers can be resolved automatically.

The exercise compares human-only, digital-only, parallel, and parallel with navigation. The parallel policy uses a fixed route preference/tie rule rather than optimal scheduling; it does not switch accepted routes in response to a full preferred queue. The simulated outreach and workload rules are illustrative, not clinical or operational instructions. Reference work is modeled independently of programme use, with fixed declared outcomes, limited reference capacity and recording delay. By construction, access policies cannot change clinical endpoints.

Eight binary axes yield 256 matched contexts and 1,024 runs of 12 periods. The axes are abstract demand, human capacity, digital capacity, navigation capacity, independent reference capacity, access distribution, choice mix and recording delay. A four-period completion horizon is invented. Across contexts, parallel with navigation yields more timely finishes than parallel in 64, equal in 176 and fewer in 16. The negative cases illustrate interactions of the fixed queue and capacity rules, not a real-world probability of navigation harm. All four policies have identical independently observed endpoint counts in each matched context by construction. The aggregate sums across contexts repeat fictional people and must not be interpreted as a sample or population effect.

## Verification and limitations

The exact committed pure modules and regression bodies were executed in an isolated JavaScript runtime, with explicit module bindings, JSON inputs injected and a small assertion adapter. 336,268 assertions passed: 1,771 binary-cohort configurations, 3,753 missing-allocation configurations checked against enumeration, 1,024 capacity runs, 12,288 periods and 4,096 historical readouts. Derived output matched exactly. Native Node filesystem CLI and CI were not executed here. Computational assertions are not independent scientific evidence.

No actual staff capacity, patient preference, treatment effect, access rate, budget, clinical threshold or authorization is supplied. The cited primary paper and secondary reports are not independent replications; see the extraction for source access and review limits.

## References

[Evidence extraction](EVIDENCE.md), [protocol](PROTOCOL.md), [data](extraction.json), [model](model.mjs), [capacity model](choice-capacity.mjs), [tests](test_model.mjs).
