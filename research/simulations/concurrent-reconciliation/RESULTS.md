# Executed bounded-state results

## Experiment A: concurrency, cancellation and retention

| Quantity | Count |
|---|---:|
| Declared configuration graphs | 144 |
| Reachable state visits across graphs | 53,268 |
| Enabled transition visits | 142,372 |
| Counted invariants and witness assertions | 303,954 |

Full stress configuration: two attempts per actor, two grants, before-effect drop enabled, reply loss enabled, cancellation enabled, lease expiry enabled where applicable. Counts below are unique reachable states **within each graph**, not histories, incident frequencies or probabilities. A missing predicate count in JSON represents zero.

| Design | States | Duplicate states | After-cancel states | Unowned-effect states | False closure states | Unconfirmed states |
|---|---:|---:|---:|---:|---:|---:|
| Snapshot | 564 | 279 | 164 | N/A | 0 | 324 |
| Optimistic dispatch | 48 | 0 | 8 | N/A | 16 | 0 |
| Lease only | 3,598 | 2,082 | 1,044 | 1,620 | 0 | 2,182 |
| Ledger only | 3,750 | 2,082 | 1,084 | 1,692 | 0 | 2,182 |
| Fence only | 2,086 | 908 | 0 | 0 | 0 | 1,132 |
| Fence + epoch key | 1,762 | 432 | 0 | 0 | 0 | 956 |
| Stable key only | 1,884 | 0 | 510 | 786 | 0 | 1,070 |
| Fence + stable key | 1,274 | 0 | 0 | 0 | 0 | 592 |
| Fence + expiring key | 2,724 | 594 | 0 | 0 | 0 | 1,568 |

Unconfirmed states can be transient and are not automatically safety violations. Different designs have different reachable state spaces; comparing percentages of these states would not estimate actual relative failure risk. Predicates can overlap. Terminal means no further modeled event is enabled, not that a real obligation is resolved. With cancellation enabled, cancellation remains enabled until taken, so terminal graphs have cancellation; do not infer liveness from that terminal summary.

### Selected shortest counterexamples

- **Epoch key:** actor 0 claims, dispatches and produces effect; lease expires; actor 1 claims, dispatches and produces a second effect under the new key.
- **Expiring key:** actor 0 claims, dispatches and produces effect; receipt key is forgotten; response lost; actor retries and produces another effect.
- **Optimistic closure:** observe incomplete, dispatch, record already closed even though effect count is zero. Before-effect drop can preserve that gap.

Every reachable counterexample's selected shortest trace was replayed. The durable stable-key invariant, current receiver gate and receipt-closure invariant were asserted for applicable designs across all graphs.

## Experiment B: effect/receipt crash windows

| Quantity | Count |
|---|---:|
| Declared configuration graphs | 180 |
| Reachable state visits across graphs | 2,858 |
| Enabled transition visits | 2,898 |
| Counted assertions | 8,968 |
| Small configurations cross-checked by nonmemoized trace enumeration | 80 |
| Reference trace-node visits | 1,020 |

Full stress configuration: three attempts, two crashes, request drop and response loss enabled.

| Design | States | Duplicate states | False closure states | Unconfirmed states | Terminal states with effect but no closure |
|---|---:|---:|---:|---:|---:|
| Prewrite success | 46 | 0 | 2 | 20 | 2 |
| Prewrite unknown | 44 | 0 | 0 | 21 | 3 |
| Postwrite | 48 | 19 | 0 | 34 | 5 |
| Atomic | 20 | 0 | 0 | 9 | 1 |
| Authoritative status | 37 | 0 | 0 | 24 | 3 |

The prewrite false-closure witness is send, persist reservation, crash before reply, send, return existing reservation, receive response. The postwrite duplicate witness is send, perform external effect, crash before reply, send, perform external effect. Both are abstract digital examples. Atomic and authoritative-status architectures avoid the checked duplicate and false-closure predicates only under their stronger assumptions.

## Combined computational accounting

| Quantity | Count |
|---|---:|
| Configuration graphs | 324 |
| Reachable state visits | 56,126 |
| Enabled transition visits | 145,270 |
| Counted assertions | 312,922 |
| Nonmemoized reference graph comparisons | 80 |

Assertion counters include bounds, monotonic transition checks, invariants and witness replay; the final top-level expected-counterexample checks are not added to these counters. The graphs overlap across parameter settings and are not independent samples. This is a different research method from the preceding optimization grids, so counts are not a like-for-like measure of development effort.

All executed assertions passed in the authoring runtime. The committed Node entry points were not separately executed under Node and repository CI was not awaited. No independent mathematical, distributed-system, clinical, economic or security appraisal is claimed.
