# Synthetic operating characteristics

The full deterministic grid contains 84,240 operating-characteristic rows across eight roster-size shards and 864 registered boundary designs. All scenarios are fictional and unweighted.

| Result | Count |
|---|---:|
| Exact and Bonferroni composite-null risk checks | 42192 |
| Repeated nominal rows exceeding the declared risk limit under the null | 167 |
| Alternative scenarios where exact spending certifies more often than Bonferroni | 1898 |
| Alternative scenarios where exact spending certifies less often | 0 |
| Alternative scenarios where exact spending requires fewer expected reviews | 3735 |
| Alternative scenarios where exact spending requires more expected reviews | 0 |

All executed valid-rule null checks passed using exact integer comparisons. The naive method is not certified for repeated use. The count of violations is a property of the specified grid; it is not an estimated probability of real-world malpractice or a universal ranking of methods. Power and workload comparisons are paired by design and true-count scenario; ties omitted from counts. Greedy spending does not imply global dominance.

## Independent algorithmic oracle

For N=2 through 10, all null thresholds, all three schedules, all three methods, all K and d=0,1,2, compare exact path counts and total review steps with enumeration of complete binary sequences.

| Verification | Count |
|---|---:|
| Exact oracle comparisons (path count, total work, denominator) | 11826 |
| Monotonicity checks | 11340 |
| Additional valid-rule null checks | 3942 |

Every executed assertion passed. This is independent algorithmic enumeration inside the same authoring run, not independent human appraisal. GitHub CI not awaited. No patient data, actual clinical effects or deployment authorization.
