# Synthetic results and verification

All settings are invented, unweighted and not patients. Linkage patterns cross small source sizes, status patterns, rotations, candidate graph topologies, frame sizes, optional versus required first edge, and finite versus unbounded outside limits. Different settings can yield identical tuple sets. The audit grid is separate and uses deterministic rounded sample outcomes, not simulated random draws.

| Metric | Count |
|---|---:|
| Linkage graph/frame contexts | 73,728 |
| Linkage policy/scope evaluations | 442,368 |
| Incompatible evaluations | 104,739 |
| Ambiguous positive-denominator coverage | 259,796 |
| Zero affected total possible | 29,376 |
| Unbounded affected upper | 112,543 |
| Raw recovered-record count outside feasible range | 34,083 |
| Raw record recovery ratio outside feasible range | 14,073 |
| Required-link restriction narrows a count range | 4,568 |

| Graph topology ID | Contexts | Incompatible evaluations | Ambiguous coverage evaluations | Unbounded evaluations |
|---|---:|---:|---:|---:|
| 0 | 12288 | 13071 | 46596 | 20219 |
| 1 | 12288 | 16998 | 43064 | 18910 |
| 2 | 12288 | 14877 | 44941 | 19617 |
| 3 | 12288 | 30144 | 35278 | 14528 |
| 4 | 12288 | 14283 | 45401 | 19815 |
| 5 | 12288 | 15366 | 44516 | 19454 |

Topology IDs: 0 complete, 1 diagonal, 2 parity, 3 first-left star, 4 adjacent indices, 5 modular sparse. Counts per context differ from counts per evaluated scope.

| Audit metric | Count |
|---|---:|
| Reference-error sensitivity settings | 9,072 |
| Upper-bound evaluations | 27,216 |
| Error budget widens upper | 2,268 |
| Unresolved count widens upper | 4,113 |
| Confidence upper below logical upper | 4,500 |

| Verification | Count |
|---|---:|
| Complete feasible tuple set comparisons | 36,864 |
| Finite-world extrema comparisons | 73,728 |
| Exact finite-population coverage cases | 16,575 |
| Error-budget substitution checks | 122,850 |
| Explicit verification assertions | 266,592 |

All executed verification assertions passed. The grid's configuration counts do not estimate real-world failure probabilities. No empirical AI effect or clinical deployment authorization. Repository CI was not awaited.