# Real implementation verification plan

The prototype's authoritative check is assumed atomic. A real implementation must demonstrate its actual semantics rather than infer them from this experiment.

| Test family | Required observation |
|---|---|
| Concurrent claim acquisition | One valid claim under actual storage semantics |
| Lease expiry and clock skew | Bounded stale-worker authority under documented clocks |
| Correction between check and effect | No unauthorized effect or independently reconciled uncertainty |
| Delayed old worker | Receiver does not accept a forbidden effect |
| Unknown acknowledgement | Actual effect reconciled without unauthorized repetition |
| Receiver restart | Durable key and revision history preserved |
| Network partition | Defined behavior and staffed independent fallback |
| Conflict after dispatch | Affected earlier effects identified and reconciled |
| Multi-obligation traffic | Correct scope and no cross-patient key collision |
| Schema migration | Reproducible interpretation of historical revisions |
| Compromised actor | Authorization boundaries and incident response |
| Clinical withdrawal | Actual unresolved obligations remain owned |

Test against actual infrastructure with independent observation of side effects, not only log acknowledgements. A single remote authority read followed by an unrelated external write leaves a race; test and document it explicitly. If a necessary atomic contract cannot be achieved, limit automation and use appropriate human reconciliation.

Measure recovery duration, false blocks, unresolved work, throughput, rework, accessibility and ordinary-care displacement. Report failures and model mismatch. Independent security, clinical, operational, privacy, patient and statistical review remain necessary.