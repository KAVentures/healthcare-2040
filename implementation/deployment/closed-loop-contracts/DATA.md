# Data contract and explicit limitations

This is a fictional event ledger for research. No real data or clinical record import is supported. See [contracts](CONTRACTS.md) and [protocol](PROTOCOL.md).

## Identity and time

The roster has unique ID, site, group, assigned arm, contract ID and version, declared opening and maturity clock values, and synthetic=true. Assignment labels are descriptive; no randomization is generated or verified. The abstract clock uses nonnegative safe integers; no clinical timing recommendation follows. The roster defines included cases, not completeness of actual eligibility. The ascertainment model separately addresses a declared source roster with unknown eligibility.

Every event has a unique ID, roster case ID, event type, observed and recorded timestamps, actor, role, declared reference and synthetic=true. Observed time cannot precede roster opening; recorded time cannot precede observed time. All events are structurally checked even if they occur after a requested cutoff. For a valid history, replay uses only recorded time at or before the cutoff. Equal timestamps are ordered by observed time and lexicographic ID; production causal ordering and distributed transaction semantics are not implemented. Reference strings are placeholders, not actual authenticated provenance.

## Event-specific fields

| Event | Required declared fields | State meaning and rejection |
|---|---|---|
| input | input, revision, status, validUntil | Required input fact; missing, conflict, stale or revoked states block new decisions; revision must increase |
| draft | action, draftId, contract | Binds exact version and required current input revisions; duplicate or prohibited draft blocked |
| approval | draftId, action, contract, status, expires | Requires exact draft, distinct declared reviewer, current input and epoch; denial does not allow execution |
| action-attempt | draftId, action, contract, operationId | Requires current exact approval, current input, allowed execution role, no unresolved prior operation |
| action-outcome | operationId, status | Separates accepted, rejected, unknown and administrative delivery; no direct clinical completion |
| receiver | operationId, status | Declared receiving-role record for accepted clinical coordination; rejection/unavailability/withdrawal preserved |
| service | operationId, status | Clinical service declaration requires accepting receiver; incomplete or unknown service retracts current closure |
| closure | operationId, status | Distinct declared review actor and complete chain; retraction removes current recorded closure |
| decline | status | Confirmed or retracted choice; epoch change invalidates prior approvals |
| withdrawal | status | Confirmed or retracted withdrawal; no automatic recovery of approval |
| escalation | ticket, toRole, ackDue | Declared ticket and expected acknowledgment; recipient must be permitted |
| escalation-ack | ticket, status | Separate matched accepting or rejecting response; late acknowledgment remains late |
| fallback | ticket, status | Backup role records start, completion or unavailability; not clinical closure |
| invalidate | reason | Material change, outage, correction, security or authority invalidates instance; no automatic recovery |

The structural vocabulary is deliberately narrow; action names and clinical completion logic are specialized to the two contracts. An invalid business transition is recorded as a blocked event without changing the permitted state; an invalid structural record rejects the replay. A blocked event is not a real-world adverse event or evidence that software prevented harm. Time ordering and version scope do not authenticate the actor, evidence or authority. Real systems need secure identity, permissions, transaction handling, identity matching, consent/choice rules, operational monitoring and independently verified service facts.

## Report contract

Each case retains site, group and assigned arm; declared maturity; status; epoch; accepted, delivered, receiver and service markers; distinct administrative and clinical recorded completion; decline, withdrawal and invalidation markers; operation counts and unresolved operations; escalation acknowledgment and fallback counts; blocked transitions and trace.

Current recorded completion can change after correction, withdrawal or invalidation. The report is not a historical incidence measure: preserve event history and distinguish previously recorded closure from present state. Some intermediate markers can refer to an older operation, so do not sum stage counts into clinical closure. The mature denominator is every included case with declared maturity no later than cutoff; it includes declined and withdrawn cases, not just reachable or participating cases. A real estimand may handle these intercurrent events differently, with prespecified clinical justification.

Clinical and administrative fractions are deliberately separate. They are descriptive proportions of recorded events over mature declared cases, not actual clinical rates. Pairwise comparison ranges treat all unverified states as unknown, conditional on known positives being correct. The separate ascertainment model also includes unknown eligibility. Neither gives confidence intervals or causal effects.

## Retention and change control

Do not upload local data or sensitive operational identifiers. Keep source records under authorized local governance. Freeze the version and evaluation scope before analysis; document material changes, retractions, service capacity and correction. Preserve historical snapshots as-of their cutoff rather than rewriting the past. Independent reviewers must inspect the real meaning, quality and completeness of source data.

## References

Project-derived design: [workflow record](../WORKFLOW_RECORD.md), [outcome ledger](../outcome-accountability/README.md), [scope audit](../../responsibility-2040/scope-audit/README.md), [ascertainment model](ASCERTAINMENT.md). No new empirical or legal claims.
