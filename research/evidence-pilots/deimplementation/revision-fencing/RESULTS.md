# Reproducible synthetic findings

All inputs are invented. The experiment exhaustively enumerates eight-operation orders and crosses them with 24 parameter settings; every context is evaluated using four policies.

| Metric | Count |
|---|---:|
| Eight-operation orders | 40,320 |
| Matched schedule/parameter contexts | 967,680 |
| Policy runs | 3,870,720 |
| State-check calls | 32,901,120 |
| Additional focused assertions | 11 |

| Policy | Applied effects | Suppressed duplicate attempts | Stale effects | Expired/superseded claim effects | Regressions |
|---|---:|---:|---:|---:|---:|
| blind | 1865088 | 0 | 631728 | 975168 | 32016 |
| dedup | 1184760 | 680328 | 274608 | 466128 | 12096 |
| monotone | 1172664 | 674088 | 262512 | 454032 | 0 |
| authoritative | 675288 | 221040 | 0 | 0 | 0 |

| Policy | Runs | Final match | Conflict-free final match | Blocked attempts | Unknown acknowledgements |
|---|---:|---:|---:|---:|---:|
| blind | 967680 | 560520 | 483840 | 0 | 230208 |
| dedup | 967680 | 559080 | 479520 | 0 | 132348 |
| monotone | 967680 | 565992 | 483840 | 18336 | 130332 |
| authoritative | 967680 | 507816 | 483840 | 968760 | 39772 |

The monotone policy never regressed the receiver revision, but accepted stale effects in 254,736 matched contexts where the authoritative policy did not. The latter also prevented effects from expired or superseded claims by its stipulated atomic check. All conflict-free authoritative runs matched after the idealized final reconciliation.

This demonstrates the distinction between receiver monotonicity, idempotency and authoritative freshness in the model. The zero authoritative stale/expired effect result follows from its assumed atomic predicate; it is not evidence that an actual distributed system can enforce it. Final match does not erase prior effects. No clinical safety rates or actual patient outcomes are inferred.

The authoring runtime executed the grid and focused assertions. Repository CI was not awaited.