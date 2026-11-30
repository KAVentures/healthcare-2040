# State transition contract and conformance boundaries

This contract uses fictional operational obligations. It is an educational example of event-sourced accounting, not an actual hospital data standard or permission system.

| Event | Prior state | Result | Important condition |
|---|---|---|---|
| open | nonexistent | open | kind and declared owner |
| transfer_proposed | open | open, pending transfer | current owner and distinct receiver |
| transfer_acknowledged | open, pending transfer | acknowledgment recorded | expected receiver and transfer ID |
| transfer_committed | acknowledged transfer | open, new owner | matching acknowledgment and current owner |
| transfer_cancelled | pending transfer | open, original owner | current owner and reason |
| attempted | open, no active transfer | attempted | unique attempt and declared authority |
| unknown | attempted | unknown | same pending attempt |
| confirmed | attempted or unknown | confirmed | distinct completion reference |
| attempt_resolved_failed | attempted or unknown | open | distinct reconciliation reference |
| corrected | confirmed | open | current completion reference |

The original event stream retains historical confirmations and corrections. The current report does not count a corrected obligation as confirmed. No new attempt is accepted while a prior attempt is pending or uncertain. Reconciliation may establish completion or failure as declared in the fixture; it does not imply actual external state. Attempt, transfer and completion identifiers are globally unique inside a stream. The synthetic ordering convention is strict; a production integration would need authoritative ordering and conflict resolution rather than assume that arrival order is correct.

## Worked fixture

There are five abstract obligations in three fictional episodes. A result is attempted, becomes unknown, receives a declared confirmation and is then corrected. A handoff is transferred through a declared receiving acknowledgment and committed by its prior owner. An administrative operation becomes unknown, is reconciled as failed, and is subsequently attempted and confirmed. Another handoff remains merely proposed. A further result remains unknown. The expected current state is two confirmed, two open and one unknown; there is one pending transfer and one corrected obligation. One exact duplicate event is replayed without counting it twice.

The audit is intentionally conservative about declaring completion. This may leave more outstanding items visible. An actual service must investigate whether the additional flags are useful or excessive and ensure the recovery process has an accountable human or otherwise authorized owner.

## External evidence and limits

A separate reference string is not proof of independent authoritative evidence. A valid event can contain false assertions. Actual authentication, source integrity, legal authority, clinical semantics, access controls, retention, privacy and reconciliation need separate verification. The system does not establish that an action was appropriate, or that care was delivered. Never replace an actual safety response with this read-only report.
