# Action contracts and verified completion

A proposed software and evaluation contract, not an actual authorization or clinical action specification.

## Required fields

- Stable episode, patient and task identifiers; verified source and context version.
- Intended action type and exact resource scope; permitted operations and explicit prohibited operations.
- Accountable service owner, authorization evidence and expiry or reassessment conditions.
- Preconditions, immutable request identifier, idempotency key and dependency state.
- Expected postcondition and authoritative source from which it is verified.
- Timeout, unavailable service and conflict behavior; safe manual recovery and reconciliation.
- Patient communication, accessibility and receiving capacity as applicable.
- Model, tool, policy and schema version; protected provenance.

## State model

A proposal may be rejected or authorized. An authorized request may be dispatched; a dispatched request may be acknowledged or become uncertain. Completion requires an independently checked postcondition. A failed or uncertain action may be reconciled, with an explicit owner. No free-text note changes the state to complete.

| State | Meaning |
|---|---|
| Proposed | Candidate intent only |
| Authorized | Applicable authority and preconditions checked |
| Dispatched | Request issued; outcome may still be unknown |
| Acknowledged | Recipient acknowledges specified request |
| Completed | Authoritative postcondition verified |
| Uncertain | Unknown outcome; no blind retry |
| Rejected or cancelled | No new execution allowed; prior side effects require reconciliation |

A timeout does not establish that an operation did not happen. Retries need actual idempotency semantics and reconciliation. Acknowledgment can indicate receipt without completion. A completed administrative action is not a completed clinical episode.

## Implementation boundary

The model produces a candidate. Trusted middleware determines whether the action is allowed and whether data and version are current. Do not accept the model's claim that authorization occurred. External responses may contain text but must not be interpreted as permission. A trusted tool result still needs patient and operation binding.

For irreversible or high-consequence tasks, define separate authority, evidence, human/clinical oversight and recovery requirements. A technical transaction cannot prove the care was appropriate. No actual medical action is specified in this public prototype.
