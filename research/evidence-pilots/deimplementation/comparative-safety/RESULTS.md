# Deterministic sensitivity summary

Executed during authoring. All configurations are unweighted and synthetic, not trials, clinical observations, calibrated risks or probabilities of success.

## Comparative independent-binomial laboratory

Five cohort sizes, six missingness fractions per arm, five observed event-rate parameters per arm, four fictional margins. Integer counts are rounded down; repeated identical counts are retained as distinct settings, not independent samples.

| Metric | Count |
|---|---:|
| Configurations | 18000 |
| Logical upper meets margin | 7350 |
| Conservative upper meets margin | 1988 |
| Logical only | 5362 |

| Cohort size per arm | Settings | Logical | Confidence |
|---:|---:|---:|---:|
| 100 | 3600 | 1767 | 0 |
| 300 | 3600 | 1454 | 0 |
| 1000 | 3600 | 1396 | 321 |
| 3000 | 3600 | 1377 | 706 |
| 10000 | 3600 | 1356 | 961 |

The difference illustrates the cost of finite-sample uncertainty and missingness under the specified model. It does not indicate the true performance of an AI intervention.

## Common-mode zero-event laboratory

Six cluster counts, six equal cluster sizes, five shared-failure fractions, four planned-look counts and four margins. All clusters are independently sampled in this fictional mechanism; no nonzero cluster events are modeled.

| Metric | Count |
|---|---:|
| Configurations | 2880 |
| Conditional shared-model bound meets margin | 675 |
| Naive independent bound meets margin | 930 |
| Naive only | 255 |

| Shared fraction | Settings | Conditional pass | Naive only |
|---:|---:|---:|---:|
| 0 | 576 | 186 | 0 |
| 0.1 | 576 | 184 | 2 |
| 0.25 | 576 | 169 | 17 |
| 0.5 | 576 | 136 | 50 |
| 1 | 576 | 0 | 186 |

These are scenario counts, not frequencies of real shared failures. No claim is made that the model covers all dependence mechanisms.

## Validation

279 focused numerical checks completed directly during authoring, in addition to interval ordering assertions during the grid and independent/shared endpoint comparisons. Repository Node tests and CI were not executed here. The saved summary is reproducible with the model.
