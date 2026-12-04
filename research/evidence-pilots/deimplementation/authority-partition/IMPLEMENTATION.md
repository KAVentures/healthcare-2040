# Independent implementation contract

The preceding prototypes make assumptions about authoritative sequencing, atomic persistence and effect-time validation. This package intentionally removes the last guarantee for remote-check comparators. A real implementation must state which guarantees it actually supplies and demonstrate them under approved tests.

## Authority and effect boundaries

Document authoritative source, revision identity, authenticated actor, evidence locator, actual resource/version semantics, transaction boundary and external effect owner. Distinguish source-read success from effect-time authority. If a claimed atomic contract spans two systems, demonstrate the actual mechanism, isolation, recovery and behavior under partition; a successful integration test is not a proof of all schedules.

## Suggested technical test families

| Test | Required observation |
|---|---|
| Correction between read and effect | Old effect blocked or independently detected/reconciled |
| Correction after valid effect | Affected downstream state and actual obligations identified |
| Asymmetric request/response failure | Unknown versus successful check explicit |
| Delayed invalidation | Receiver does not claim unsupported freshness |
| Repair channel shares outage | Independent fallback availability tested |
| Duplicate and reordered update | Version and effect integrity maintained |
| Clock discontinuity | Expiry semantics documented and tested |
| Restart and cache loss | Durable provenance and unresolved work retained |
| Partial external action | Actual effect independently reconciled |
| Receiver overload | Necessary ordinary care and human review maintained |

Test actual infrastructure with independent effect observations, not just application logs. Include concurrent writes, authentication, compromised actors, dependency failures, clock uncertainty, durable state restoration and schema version changes. Use synthetic or authorized non-live materials. No real patient records belong in this repository.

## Limits of this package

No database, network sockets, real clocks, transactions, locks, FHIR resources, delivery clients or external actions exist in the code. The atomic-reference policy is an assumed benchmark. A real system lacking that property must not represent remote checking as equivalent. Choose a lower-consequence workflow and appropriately staffed reconciliation when necessary.