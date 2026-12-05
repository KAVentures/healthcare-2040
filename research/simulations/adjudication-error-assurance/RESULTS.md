# Executed deterministic results

## Complete paired ratings

The experiment enumerates all four-cell tables with cell counts zero through four, excluding the empty table. For each table it considers every integer pair of error caps from zero through cohort size. A separately implemented reference enumerates all feasible latent success counts per cell, calculates both actual error counts, then obtains endpoints under cumulative caps.

| Check | Count |
|---|---:|
| Nonempty tables | 624 |
| Cap-pair comparisons | 55,624 |
| Feasible comparisons | 48,124 |
| Incompatible cap pairs | 7,500 |
| Direct latent-world visits | 50,624 |
| Endpoint witnesses checked | 96,248 |
| Reviewer-swap comparisons | 48,124 |
| Cap-nesting checks | 85,000 |
| Feasible cap pairs with point-identified outcome | 6,524 |
| Perfect agreement but non-singleton outcome bounds | 500 |

Every incompatible cap pair has D>e1+e2, and every feasible pair has the exact endpoints returned by the direct reference. These counts refer to a complete synthetic enumeration, not observed error rates.

## Incomplete paired ratings

The experiment enumerates all nonempty nine-cell tables with binary cell counts and all cap pairs zero through cohort size. A separate reference enumerates every possible binary latent completion of occupied cells and counts rating errors directly.

| Check | Count |
|---|---:|
| Nonempty tables | 511 |
| Cap-pair comparisons | 16,639 |
| Feasible comparisons | 15,999 |
| Incompatible comparisons | 640 |
| Direct latent-world visits | 19,682 |
| Complete-pair formula comparisons | 139 |
| Reviewer-swap comparisons | 15,999 |
| Completely unreviewed-record expansion checks | 30 |

All checks passed. The two models examine different synthetic domains; their combined 72,263 cap-pair comparisons are computational accounting, not independent samples.

## Worked scenarios

| Paired ratings (00,01,10,11) | Reviewer caps | True positive count interval |
|---|---|---|
| (20,0,0,80) | (10,10) | 70–90 of 100 |
| (18,7,5,70) | (8,10) | 67–83 of 100 |
| (18,7,5,70) | (4,5) | Incompatible (12 disagreements, total cap 9) |
| (20,0,0,80) | (100,100) | 0–100 of 100 |

In the first scenario, the reviewers agree on every record, with 80 positive ratings. The actual outcome count can still range from 70 to 90 under the stipulated caps. In the last scenario, agreement alone places no restriction on the actual count.

Now add 20 records to the first example for which neither reviewer gives a binary rating. With the same absolute error caps on recorded ratings, the interval becomes 70–110 of 120, or approximately 58.3–91.7%. The missing ratings do not consume either classification-error budget. If the denominator were changed to the reviewed records alone, it would answer a different question.

An incomplete example has the nine-cell counts (20,3,7,5,50,5,4,3,3), with caps (8,10). Its exact interval is 52–78 of 100. Assuming both reviewers have zero errors is incompatible with the observed disagreements.

All counts are fictional, and the caps were not inferred from reviewer agreement. No actual reference accuracy, patient outcome, clinically acceptable error level or treatment effect is estimated.
