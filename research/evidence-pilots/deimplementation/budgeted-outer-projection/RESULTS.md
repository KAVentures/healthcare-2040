# Synthetic results

All inputs are invented and unweighted. The exact baseline is a completed q=1 calculation. Counts describe the grid and computational checks, not clinical outcomes, prevalence or real staffing costs.

| Small-instance verification | Count |
|---|---:|
| Designs compared with direct enumeration | 2160 |
| Complete assignments in direct enumeration | 148628 |
| Exact maximum checks | 2160 |
| Rounded interval checks | 8640 |
| Bounded search interval checks | 12960 |
| Lower witness checks | 21600 |
| Search monotonicity checks | 10800 |
| Invalid-input rejection checks | 6 |

| Scaling experiment | Count |
|---|---:|
| Matched designs | 480 |
| Rounded rows | 1920 |
| Search checkpoint rows | 2880 |
| Exact rounded results | 16 |
| Exact search checkpoints | 1186 |
| Exact at zero expansions (after preparation) | 12 |
| Exact baseline transitions | 4087088 |
| Rounded transitions across all quanta | 3897808 |
| Visited search nodes at final limits | 179529 |
| Upper-gate implication checks | 14400 |
| Lower-witness gate implication checks | 14400 |
| Search checkpoint monotonicity checks | 2400 |
| Maximum observed rounded interval gap | 233 |
| Maximum observed search interval gap | 273 |

Every executed assertion passed. Arithmetic transition counts and visited nodes are not directly comparable wall-clock units, and search suffix preparation is separately recorded in the comparison data. The paired CSV contains complete design keys and exact maximum, lower and upper values at each declared setting. Repeated checkpoints on the same search are not independent runs. Larger quantum is not asserted to yield a universally faster wall-clock result. No production timeout or durability test has been completed.

The authoring runtime executed the calculation functions; the local Node filesystem wrapper and repository CI were not independently executed. Independent statistical and clinical review remains pending.
