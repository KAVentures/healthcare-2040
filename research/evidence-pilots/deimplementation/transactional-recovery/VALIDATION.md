# Independent implementation validation plan

Before considering actual clinical integration, implement and independently evaluate a separate durable system under an approved test environment.

| Test family | Required observation |
|---|---|
| Crash before/after commit | Durable journal, projection and outbox agree |
| Concurrent writers | No lost update, stale writer blocked |
| Concurrent delivery | No unauthorized duplicate external effect |
| Unknown acknowledgement | Independently reconciled effect |
| Missing/late event | No gap bypass, accountable unresolved work |
| Identity/sequence collision | Original conflicting evidence retained |
| Restore from backup | Verified consistent history and pending obligations |
| Schema migration | Reproducible versioned replay |
| Receiver unavailable | Staffed human alternative and clinical ownership |
| Security compromise | Approved incident response and bounded authority |

Use actual database and sink configuration, process termination and independent observer records. Measure throughput, resource contention, recovery delay, unresolved work and ordinary-care displacement. The abstract model does not validate any of those implementation properties.

Report every injected failure, whether it was detected, actual effects, residual uncertainty and recovery evidence. A successful replay does not establish that the patient's care was completed. Independent clinical, security, service, privacy and statistical review remains necessary.