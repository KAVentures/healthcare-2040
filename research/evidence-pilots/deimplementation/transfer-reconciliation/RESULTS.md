# Reproducible fictional results

The model varies capacity, ordinary and recovery demand, audit, surge, shared loss and outage, transport, travel, cancellation, interruption, reconciliation delay, access restriction, receiver reserve and due window. Redundant zero-transport settings and zero-outage loss settings are filtered using fixed rules; other duplicate traces may remain. The grid is unweighted.

| Metric | Count |
|---|---:|
| Matched contexts | 123,840 |
| Network policy simulations | 495,360 |
| Six accounting checks per simulation | 2,972,160 |
| Focused checks | 384 |
| Event-order permutations | 50,400 |
| Ledger applications including duplicate/conflict injections | 1,179,360 |

| Policy | Clinical-clear | Clinical late | Clinical open | Receiver late | Receiver open |
|---|---:|---:|---:|---:|---:|
| local | 80754 | 118422 | 193500 | 14448 | 4128 |
| single | 78548 | 140288 | 129652 | 20076 | 29072 |
| alternate | 78890 | 134292 | 104080 | 20246 | 24636 |
| protected-alternate | 83972 | 107575 | 149144 | 14448 | 4640 |

| Policy | Accepted attempts | Cancelled | Interrupted | Reconciled | Transferred completions |
|---|---:|---:|---:|---:|---:|
| local | 0 | 0 | 0 | 0 | 0 |
| single | 170736 | 27424 | 16072 | 6700 | 124308 |
| alternate | 195504 | 32360 | 19200 | 8736 | 141840 |
| protected-alternate | 87372 | 14854 | 8568 | 3918 | 63950 |

The alternate policy alone cleared the strict fictional clinical gate versus the single-destination policy in 1496 matched settings. The protected-alternate policy increased receiver-origin late-plus-open accounting burden relative to local-only in 256 settings. These are model comparisons, not measured clinical effects.

The ledger evaluated 50400 orders of three small event sets, with 393120 exact replay rejections as duplicates and 393120 conflicting identities detected. 176 sequences reached a terminal completion. Low completion under arbitrary ordering is not necessarily a failure of state safety: this fail-closed prototype intentionally does not recover rejected out-of-order events. Liveness and production durability remain separate.

All executed accounting checks completed. No empirical rates, real clinical effects, or patient data. Repository CI was not awaited.
