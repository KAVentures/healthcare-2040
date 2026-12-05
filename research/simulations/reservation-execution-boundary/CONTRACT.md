# Proposed resource reservation, execution and recovery contract

This is an implementation research proposal, not a distributed-systems implementation, clinical protocol, legal opinion or authorization.

## Separate lifecycle boundaries

A resource proposal is not an admission. An admission is not a durable physical reservation. A reservation is not necessarily still valid at execution. Execution is not independently confirmed completed care. Confirmation may later be corrected. A research system should represent each transition separately and preserve unresolved work.

| Boundary | Proposed evidence |
|---|---|
| Obligation creation | Stable opaque identifier, accountable owner, source, eligibility and time window |
| Proposal | Version, alternative, visible information, preparation and dependency requirements |
| Admission | All concurrent proposals, verified qualified capacity, ordinary-care commitments and decision owner |
| Reservation | Resource owner, actual commitment, units, validity interval, conflict/release rules |
| Execution check | Current resource availability, authorization, reservation status and observed change |
| Execution | Actual start/end, recorded work, deviation and responsible service |
| Confirmation | Independent evidence of completed obligation or unresolved discrepancy |
| Expiry or cancellation | Reason, time, affected obligation, continuing accountable owner and recovery route |
| Reconciliation | Pending, unconfirmed, expired and confirmed obligation ledger |
| Correction | Revision, prior evidence, affected obligations, reviewer and new follow-up |

The mathematical reservation in the experiment means only that demand fits every modeled capacity vector. It does not implement an exclusive hold, transaction, synchronized time, fencing protocol, reliable communication, legally authorized clinical scope, or access control. A physical reservation must be verified with the actual resource owner.

## Changes between check and use

For research, record the gap between the last verified state and actual execution. Distinguish capacity withdrawal, authorization expiry, eligibility change, overlapping commitments, receiving-service refusal and stale information. If any requirement cannot be verified, retain the unresolved obligation and route it to the locally approved clinical or operational process. An abstract infeasible mask is not an instruction to delay necessary care.

A model of renewable admission must include the cost and time of obtaining updated information, possible missed deadlines, qualified human oversight and the impact on existing services. The synthetic recheck model gives the verifier idealized current information without overhead; this is a strong comparator, not a demonstrated capability.

## Recovery

Before a pilot, define independent outcome ascertainment, local stop authority, conventional alternatives and a complete affected-obligation roster. Preserve each obligation's status when a message expires, an alternative is declined or an operation is interrupted. Record actual capacity and receiving ownership for the next period. Do not equate release of a reservation with closure of the underlying need.

When an execution is unconfirmed, the research ledger must distinguish it from not executed. Investigate discrepancy and possible duplicate work before considering repeat action. A missing confirmation does not by itself imply an obligation was not performed. When a deadline passes, preserve the unresolved record and responsible owner rather than removing it from the evaluation denominator.

## Review checklist

- All eligible obligations reconciled, including unknown and expired status.
- Resource units, qualified availability, time windows and ordinary commitments independently verified.
- No use of future capacity or outcome knowledge before its recorded availability.
- Separate current authorization from earlier admission or technical acknowledgement.
- No duplicate execution credit or silent substitution.
- Confirmed completion distinguished from modeled execution and from receipt of a status message.
- Capacity-withdrawal and missing-confirmation scenarios replayed with frozen policies.
- Prospective independent clinical, legal, privacy, security, workforce and statistical review before actual exposure.

The contract is intentionally incomplete for production use. Real local architecture, identity linkage, correction workflows, security and clinical governance need their own independent evaluations. No identifiable patient records belong in this public repository.
