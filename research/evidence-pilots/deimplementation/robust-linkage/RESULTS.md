# Synthetic computational results

All inputs are invented and unweighted. The primary stress grid compares source patterns and sizes, graph topologies, optional confirmed first edge, inside frame size, finite or unbounded outside scope, and every binary four-budget vector. Rounded or repeated structures can produce identical worlds. Counts do not estimate clinical or technical error probabilities.

| Metric | Count |
|---|---:|
| Graph settings | 1,728 |
| Matched graph/scope contexts | 15,552 |
| Budget evaluations | 248,832 |
| Incompatible evaluations | 25,776 |
| Feasible when strict case incompatible | 30,576 |
| Lower supported coverage decreases relative to strict | 53,568 |
| Upper unsupported count increases relative to strict | 60,640 |
| Compatible evaluations with unbounded affected upper | 74,352 |

| Budget (g,c,a,r) | Runs | Incompatible | Rescued | Lower coverage widened | Upper unsupported widened |
|---|---:|---:|---:|---:|---:|
| 1000 | 15552 | 2826 | 696 | 340 | 348 |
| 1001 | 15552 | 2826 | 696 | 4876 | 4884 |
| 1010 | 15552 | 348 | 3174 | 3226 | 4106 |
| 1011 | 15552 | 348 | 3174 | 5220 | 6100 |
| 1100 | 15552 | 1548 | 1974 | 340 | 348 |
| 1101 | 15552 | 1548 | 1974 | 4876 | 4884 |
| 1110 | 15552 | 348 | 3174 | 3226 | 4106 |
| 1111 | 15552 | 348 | 3174 | 5220 | 6100 |
| 0000 | 15552 | 3522 | 0 | 0 | 0 |
| 0100 | 15552 | 2304 | 1218 | 0 | 0 |
| 0010 | 15552 | 996 | 2526 | 3194 | 4074 |
| 0110 | 15552 | 996 | 2526 | 3194 | 4074 |
| 0001 | 15552 | 3522 | 0 | 4708 | 4708 |
| 0101 | 15552 | 2304 | 1218 | 4708 | 4708 |
| 0011 | 15552 | 996 | 2526 | 5220 | 6100 |
| 0111 | 15552 | 996 | 2526 | 5220 | 6100 |

Rescued means only algebraically feasible under a larger error allowance. It is not corrected clinical evidence. Widening counts compare only to compatible strict cases with the relevant defined endpoints. Unbounded scope stays explicit.

## Executed independent algorithm comparisons

| Check | Count |
|---|---:|
| Complete joint tuple sets vs edge-subset enumeration | 4,096 |
| Finite omitted-world extrema comparisons | 65,536 |
| Feasibility-frontier checks | 32,768 |
| Explicit verification assertions | 102,400 |

All executed checks passed. These are model verification results, not independent scientific review, observed patient outcomes or deployment authorization. Repository CI was not awaited.