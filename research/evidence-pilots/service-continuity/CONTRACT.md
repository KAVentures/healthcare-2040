# Fictional reconciliation contract

Scope: an abstract previously approved administrative obligation to deliver an already available result to the responsible receiver and verify its handling. No result interpretation, ordering, clinical prioritization, patient contact, or live interface. All actors, versions, evidence tokens and times are invented.

## Separate states

| Event | Meaning | Not sufficient for |
|---|---|---|
| Source roster | Declared pre-existing obligation | Real-world roster completeness |
| Register | One transport identity | Delivery |
| Send | Attempted handoff | Receipt |
| Receipt | Declared matching receiver evidence | Actual service |
| Handle | Declared receiving-role work | Independent closure |
| Verify | Independent declared matching version | Authentic clinical outcome |
| Revise | New source version, invalidates current evidence | Automatic transfer of prior closure |
| Suspend | Candidate channel is blocked | Actual alternative capacity |
| Restore | Technical channel available | Reopening |
| Reconcile | Independently checked current records | Clinical release |
| Reopen | Structural toy prerequisite satisfied | Real authorization |

The ledger refuses candidate sends while suspended or restored-but-unreconciled. Ordinary sends may be observed in those periods. Attempt identity binds to one obligation and one source revision; exact duplicate send observations are recorded without creating new transport identities, while conflicting reuse is rejected. Receiver evidence must match the declared receiver and attempt. Independent verification binds to handling evidence for the current version. A source revision resets current closure; former observations stay in historical logs. A completed transport does not erase the independent obligation.

A time-stamped snapshot uses recorded time. The model requires a monotonically ordered observed history within that recording order, not a fully general delayed event-sourcing architecture. Late outcome evidence may be recorded later if chronology permits; omitted or ambiguous history remains unresolved. It rejects malformed future inputs on full validation. No real cryptographic identity, data integrity, access authorization or clinical meaning is checked.

## Structural recovery gate

Technical restore, a current matching reconciliation record from a distinct declared reviewer, and a separate declared reopen event are needed. Reconciliation covers the exact current outstanding roster and source versions, including unresolved obligations. It cannot certify care completion merely by enumerating the roster. A new source revision or new obligation version before reopening invalidates reconciliation. The toy gate must not be used for real operation.

## References

[Evidence](EVIDENCE.md), [existing closed-loop contracts](../../../implementation/deployment/closed-loop-contracts/README.md), [existing incident template](../../../governance/assurance/INCIDENT_TEMPLATE.md).
