# Executed deterministic results

## A. Cardinality and contract orientation

| Measure | Count |
|---|---:|
| Ordered graph-pair evaluations | 8,192 |
| Old-valid, new-invalid initial-state visits | 26,416 |
| Matched constraint contexts | 2,113,280 |
| Single and exchange path searches | 4,226,560 |
| Atomic new-only endpoint feasible | 1,065,156 |
| Joint endpoint feasible | 859,642 |
| Single-item path feasible | 802,321 |
| Exchange-enabled path feasible | 859,642 |
| Atomic feasible, no joint endpoint | 205,514 |
| Joint endpoint, no single-item path | 57,321 |
| Exchange rescued single-item failure | 57,321 |
| Joint endpoint, no exchange path | 0 |
| Unbounded joint-hull theorem checks | 422,656 |
| Zero-floor connectivity checks | 971,264 |
| Counted ordering assertions | 6,339,840 |
| Positive witness replays | 1,661,963 |
| Replayed transition steps | 1,991,716 |
| Fixed-point reference comparisons | 780 |

Each orientation contains 4,096 graph pairs. Some graph pairs coincide across orientations. Every incompatible initial mask is combined with every subset of initial locked bits and absent forbidden bits, then five cardinality regimes. Counts are matched context evaluations, not independent samples. The exact-cardinality regime accounts for every joint-versus-single gap. All other regimes have at least one unit of slack for the incompatible nonempty nonfull initial states. The observed exchange connectivity agrees with the theorem. Reverse orientation has 299,008 unbounded lock/forbid cases versus 123,648 in the common orientation, so aggregate comparisons are not equally weighted orientation averages.

## B. Heterogeneous resource and coverage constraints

| Measure | Count |
|---|---:|
| Deterministic fixtures | 1,024 |
| Old-valid, new-invalid initial-state visits | 7,387 |
| Matched constraint contexts | 118,192 |
| Path searches across four arities | 472,768 |
| New-only atomic endpoint feasible | 64,059 |
| Joint endpoint feasible | 50,723 |
| Single-item path feasible | 34,803 |
| At most two changed bits feasible | 49,995 |
| At most three changed bits feasible | 50,518 |
| At most five changed bits feasible | 50,723 |
| Atomic endpoint but no joint endpoint | 13,336 |
| Two-bit moves rescue single-bit failure | 15,192 |
| Three-bit moves rescue two-bit failure | 523 |
| Larger moves rescue three-bit failure | 205 |
| Joint endpoint but no two-bit path | 728 |
| Joint endpoint but no three-bit path | 205 |
| Counted ordering assertions | 590,960 |
| Positive witness replays | 186,039 |
| Replayed transition steps | 199,027 |
| Fixed-point reference comparisons | 1,872 |

Every fixture combines seed, orientation, eligible initial mask, two lock constructions, two forbidden constructions and four slack settings. All executed checks passed. The largest observed shortest single-item path length is eight; the largest shortest path with at most two changes per step is three. The model intentionally treats multi-bit changes as atomic, and checks no intermediate states within them. Hence those paths establish only a relaxed transition architecture, not feasible clinical operations.

## Interpretation

The two calculations total 2,231,472 matched context evaluations, 4,699,328 searches and 1,848,002 positive witness replays. Their different assumptions prevent pooling as a comparative risk estimate. The main structural result is that old/new endpoint feasibility, joint validity and reachability under actual resource and coverage constraints must be checked separately. Neither simulated frequency nor a path length estimates real patient harm, service interruption, cost or clinical effectiveness.
