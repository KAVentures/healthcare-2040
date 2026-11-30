# Fictional intervention evaluation results

All effects below are percentage-point contrasts in invented aggregate probabilities.

| Scenario | Imposed mean effect | Recorded difference-in-differences | Latent difference-in-differences | Measurement contribution |
|---|---:|---:|---:|---:|
| stable_measurement | -2.00 | -1.18 | -2.00 | 0.82 |
| improved_ascertainment | -2.00 | 4.34 | -2.00 | 6.34 |
| reduced_ascertainment | -2.00 | -4.34 | -2.00 | -2.33 |
| no_effect_improved_detection | 0.00 | 6.22 | -0.00 | 6.22 |
| both_measurement_improve | -2.00 | -0.58 | -2.00 | 1.42 |
| false_positive_change | -2.00 | 2.19 | -2.00 | 4.19 |
| nonparallel_trend | -2.00 | 0.24 | 0.40 | -0.16 |
| concurrent_shock | -2.00 | -0.00 | -0.00 | 0.00 |
| control_spillover | -2.00 | -0.59 | -1.00 | 0.41 |
| gradual_implementation | -1.71 | -1.01 | -1.71 | 0.70 |
| mixed_bias | -2.00 | 9.47 | 3.40 | 6.07 |
| harm_hidden | 2.00 | -2.78 | 2.00 | -4.77 |

Under stable imperfect measurement, the contrast is scaled by the difference between sensitivity and false-positive fraction. When measurement improves selectively in the treated group, an actual favorable effect can coexist with an unfavorable recorded contrast. Conversely, worse observation can conceal an unfavorable effect. Even the oracle-corrected contrast remains biased when the counterfactual trend differs or the comparison group experiences spillover.

The factorial grid contains 460 sign reversals among 1620 configurations, including null effects in the denominator (which cannot have a sign reversal). This is a count of arbitrarily chosen parameter combinations, not a probability, prevalence, expected error rate or empirical measure of study quality. No randomization, regression inference or intervention effect is inferred from these experiments.

The experiment motivates separate independent assessment of measurement, design assumptions and meaningful public-health outcomes. It does not recommend an estimator, a public policy or a clinical response.
