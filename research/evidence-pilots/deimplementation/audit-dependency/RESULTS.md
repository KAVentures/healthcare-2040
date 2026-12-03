# Synthetic computational results

All values are invented, unweighted, and not calibrated to patient data. Each configuration is a parameter setting, not a clinical trial or independent observation. Integer rounding can produce identical sample counts from different settings.

## Verification grid

Eight roster sizes, four recorded-positive proportions, four missing-label fractions, six audit budgets, three allocation rules, three positive-label error settings, four negative-label event rates, three unknown-label event rates, three unresolved-reference fractions, and two family error allocations.

| Metric | Count |
|---|---:|
| Evaluations | 497664 |
| Audit upper narrower than logical upper | 490014 |
| Upper below full roster | 497664 |
| Upper at or below fictional 5% | 5861 |
| Settings with unresolved selected cases | 249624 |
| Distinct cached stratum inputs | 42814 |

| Allocation | Settings | Narrower | Mean fictional upper |
|---|---:|---:|---:|
| proportional | 165888 | 165591 | 0.40238 |
| equal | 165888 | 159300 | 0.44042 |
| negative-priority | 165888 | 165123 | 0.40638 |

| Unresolved parameter | Settings | Mean fictional upper |
|---|---:|---:|
| 0 | 165888 | 0.35455 |
| 0.05 | 165888 | 0.38296 |
| 0.2 | 165888 | 0.51168 |

These unweighted scenario averages are not estimates of clinical risk or optimal audit policy. The three allocation policies can have different performance depending on true stratum risks, costs and sample availability. The sample outcomes are deterministic rounded configurations, not simulated random draws for a coverage estimate.

## Shared-dependency grid

Six site counts per arm, four size patterns, three baseline rates, three risk shifts, three missingness levels, two weighting targets, three error allocations, six graph structures and three fictional margins.

| Metric | Count |
|---|---:|
| Evaluations | 69984 |
| Naive independent-site upper meets margin | 468 |
| Dependency-component upper meets margin | 78 |
| Naive-only pass | 390 |

| Topology | Settings | Dependency pass | Naive-only pass |
|---|---:|---:|---:|
| none | 11664 | 78 | 0 |
| paired | 11664 | 0 | 78 |
| regional | 11664 | 0 | 78 |
| regional-cross | 11664 | 0 | 78 |
| vendor | 11664 | 0 | 78 |
| global | 11664 | 0 | 78 |

No topology is asserted to represent actual healthcare systems. Different structures can make this conservative bound inconclusive. An inconclusive bound is not evidence of harm.

## Numerical audit

244,487 checks completed during authoring. Maximum one-sided hypergeometric rejection probability over the selected small-population grid: 0.09919028 (different settings used different alpha limits; every checked rejection probability was within its own allocation). Both models also ran ordering assertions over their scenario grids.

The saved summary and selected fixtures are generated computational results. Repository CI was not awaited. Independent reference-library validation and statistical appraisal are outstanding.
