# Reproducible fictional results

All contexts are invented. The risk grid is held out from plan selection and unweighted. Evaluations are repeated deterministic arithmetic, not clinical observations or independent trials.

| Metric | Count |
|---|---:|
| Design contexts | 864 |
| Matched context-risk settings | 540,000 |
| Five-policy evaluations | 2,700,000 |
| Exact optimizer objective ordering checks | 1728 |
| Unresolved-reference stress records | 12,960 |

| Policy | Mean variance | Mean comparator-set regret | Maximum regret | Tied best | Mean spend |
|---|---:|---:|---:|---:|---:|
| equal | 0.0068866 | 0.0010667 | 0.0293333 | 211,920 | 61.87 |
| proportional | 0.0062293 | 0.0004093 | 0.0117333 | 223,454 | 61.86 |
| negative-priority | 0.0067995 | 0.0009795 | 0.0342222 | 183,630 | 61.80 |
| prior | 0.0061692 | 0.0003493 | 0.0146667 | 223,998 | 62.01 |
| robust | 0.0060561 | 0.0002362 | 0.0078571 | 207,979 | 62.02 |

Tied best is counted for every plan within numerical tolerance of the best of the five. The best comparator is not an all-allocations oracle. Spending uses normalized invented integer units. The variance is a design variance of an estimated proportion under correct complete reference sampling, not an event probability or clinical effect.

| Minimum coverage mode | Contexts | Minimum achieved access-stratum sampling fraction |
|---|---:|---:|
| 0 | 288 | 0.0278 |
| 1 | 288 | 0.0556 |
| 2 | 288 | 0.3500 |

The protected access floor changes the feasible set. A stricter floor is not intrinsically better or worse: it depends on the clinical and equity question.

## Verification

- 648 small optimizer-versus-exhaustive comparisons.
- 11,754 feasible small allocations enumerated.
- 330 exact small finite-population sampling-variance checks.
- 12,960 unresolved accounting conservation checks.

The model was executed directly during authoring. Repository CI was not awaited. Independent reference-library validation, design review and real clinical ascertainment are outstanding. Selected CSV fixtures are generated outputs; they are not authored source or patient records.
