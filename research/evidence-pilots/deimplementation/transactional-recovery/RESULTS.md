# Reproducible synthetic experiment

Two obligations, each with a four-event valid sequence (open, complete, reopen, complete), produce eight input events. Every arrival ordering is crossed with four predetermined failure schedules. Both sinks receive the same logical notifications. Every modeled failure is retried once without a second injected failure.

| Metric | Count |
|---|---:|
| Eight-event orders | 40,320 |
| Paired sink-policy runs | 322,560 |
| Transaction and delivery attempts | 4,596,480 |
| Explicit model invariant assertions | 12,579,840 |
| Additional focused assertions | 87 |

| Sink | Runs | All notifications acknowledged with no missing or duplicate effects | Duplicate effects | Missing effects |
|---|---:|---:|---:|---:|
| idempotent | 161280 | 161280 | 0 | 0 |
| non-idempotent | 161280 | 80640 | 201600 | 0 |

The idempotent sink has no duplicate effects by construction and the finite experiment confirms correct use of stable keys under these schedules. The comparator demonstrates why retry without downstream idempotency can duplicate an administrative effect. These are deterministic computational outcomes, not empirical failure probabilities or clinical results.

The state checks executed during authoring. Repository CI was not awaited. There is no real storage, network, concurrency, clinical action or clinical evidence in this model.