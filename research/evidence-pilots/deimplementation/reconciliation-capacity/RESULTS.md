# Reproducible fictional results

All inputs are invented and unweighted. The grid crosses clinician and access capacity, ordinary/review/access demand, surges, disruption and shared loss, unresolved-reference schedule, recovery generation, fictional deadlines, follow-up tail and extra independent staffing. Duplicate zero-outage loss configurations are filtered by a fixed rule; other duplicate traces remain. Counts are computational settings, not patients or observed probabilities.

| Metric | Count |
|---|---:|
| Matched contexts | 373,248 |
| Policy evaluations | 1,866,240 |
| Queue conservation assertions | 48,522,240 |
| Focused assertions | 1260 |

| Mode | Ordinary-clear | Reconciliation-clear | Clinical accounting gate | Joint-clear |
|---|---:|---:|---:|---:|
| review-first | 112476 | 74544 | 112476 | 29004 |
| ordinary-first | 279072 | 41876 | 145790 | 27432 |
| protected | 279072 | 44400 | 200354 | 41936 |
| reserved-access | 279072 | 43844 | 200522 | 41498 |
| surge-protected | 291600 | 54830 | 218711 | 50212 |

| Mode | Ordinary late | Ordinary open | Access review open | Recovery open | Unknown references |
|---|---:|---:|---:|---:|---:|
| review-first | 848114 | 2769464 | 1112736 | 375384 | 930480 |
| ordinary-first | 349488 | 630720 | 1439024 | 387940 | 633224 |
| protected | 349488 | 630720 | 1193552 | 108884 | 624452 |
| reserved-access | 349488 | 630720 | 1252556 | 108148 | 622688 |
| surge-protected | 329616 | 453600 | 1142292 | 117812 | 708690 |

Protected cleared the ordinary gate where review-first did not in 166,596 contexts. Extra independently staffed surge capacity cleared the reconciliation gate where protected did not in 10,430 contexts. Protected left more access review work open than ordinary-first in 132 contexts. These are matched synthetic comparisons; the added resource comparator is not an equal-budget policy comparison.

Clinical-clear is not a clinical outcome; unknown evidence can remain even when the ordinary and generated recovery queues clear. Joint-clear includes the explicit unknown/reference gate. A policy that performs less review may generate fewer modeled recovery obligations, so recovery counts alone are not comparable indicators of clinical benefit. No staffing target or operational clinical priority follows.

The authoring runtime executed the grid and focused checks. CI was not awaited. No patient data, actual clinical effects or deployment authorization.