# Synthetic findings

The deterministic grid contains 924,480 exact operating-characteristic rows. Rows are combinations of population sizes, costs, budget, gates, reference inflation, error budget, true count pair and allocation policy; they are not independent patients, observations, or forecasts.

| Outcome | Count |
|---|---:|
| Composite-null risk checks | 802008 |
| Rows with positive certification probability | 69992 |
| Total-only rows with a true group gate violated but total gate satisfied and positive certification probability | 9520 |
| Rows with positive certification probability without both group bounds supporting the claim | 25308 |
| Alternative comparisons of gain versus balance | 30618 |
| Gain higher certification probability | 3347 |
| Gain lower certification probability | 3317 |
| Equal probability, gain lower cost | 6558 |
| Equal probability, gain higher cost | 4082 |

Every registered valid-rule risk comparison passed. Group-gate violation rows are not statistical false certifications of the total-only claim: they expose a difference between the estimands. Group-bound gap counts include outcomes in which true group counts may or may not satisfy the gate. Do not equate either count with clinical harm.

Policy comparison includes only true alternatives to the relevant registered gate. Ties in both power and cost are omitted from comparative counts. No universal dominance follows from the grid.

| Verification | Count |
|---|---:|
| Direct complete-sequence oracle comparisons | 1984 |
| Additional composite-null risk checks | 1520 |
| Fixed-prefix coverage comparisons | 990 |

The full calculations were executed twice, with matching totals. All executed checks passed. The Node file-writing wrapper, independent human appraisal, clinical validation and repository CI remain pending. No clinical deployment authorization.
