# Proposed coordination contract and restoration ledger

This is an implementation proposal for evaluation, not an operational clinical protocol or authorization.

## Before the outage

Define the network boundary, resource owner, participating services and qualified resource units. Create separate records for shared preparation, maintenance, actually available runtime capacity, existing obligations, protected ordinary-service commitments and independent escalation. Name the responsible service for each obligation and the receiving owner for each handoff.

Record the observation channel's scope, version, freshness, delivery semantics, availability and ambiguity. Declare whether one common signal reaches every participating service before the decision. If this is not assured, the public-signal abstraction is invalid. The field model must represent joint combinations of inconsistent site signals rather than assuming they agree.

For each alternative document the preparation modules, training, authorization, ordinary workload impact and receiving-service dependency. A prepared option is not a permission to execute a clinical task. Maintain an independent conventional fallback and clinical decision owner.

## At an outage

- Confirm the outage declaration with the accountable capacity source.
- Record time, version and possible true outage states; never substitute an unknown state with the best case.
- Verify actual protected ordinary-care obligations and current capacity, not merely a nominal schedule.
- Evaluate the complete joint demand set under the compatible state set; do not check sites or pairs in isolation.
- Confirm that every contemplated alternative is already prepared and authorized for its local scope.
- Record the decision, who has authority, validity interval and unresolved dependencies.
- Where no feasible plan exists, route the unresolved obligation through the locally approved escalation process; the abstract model must not instruct clinicians to defer necessary care.

## During recovery

Do not mark an obligation completed because an outage message was cleared, a reservation was acknowledged or software restarted. Distinguish technical recovery, actual qualified receiving capacity, clinical or service completion, and verification of all affected obligations. Record cancelled or revised commitments and require confirmation from the accountable receiving service.

Reconcile obligations originating during the outage, obligations inherited from ordinary care, and deferred work. Preserve version history so a stale signal cannot overwrite a later correction. If a coordination channel and clinical service share a dependency, investigate common-mode failure rather than assuming the signal remains available.

## Blank operational research ledger

| Field | Required information |
|---|---|
| Episode | Frozen identifier, network boundary, decision time, owner |
| Resource | Qualified role or asset, unit, interval, actual available capacity |
| Reserve | Ordinary obligations, actual owner and source of verification |
| Fault support | Included and excluded states, dependence rationale, reviewer |
| Signal | Version, timestamp, delivery status, ambiguity, consistency across sites |
| Alternatives | Common preparation, eligibility and actual receiving dependency |
| Feasibility | Complete concurrent demand and per-resource comparison |
| Decision | Named authority, version, validity interval, unresolved constraints |
| Escalation | Conventional route, receiving owner, independently confirmed acceptance |
| Recovery | Actual service completion, residual obligations, independent verification |
| Correction | Revision, cause, impacted records, follow-up owner |

The ledger does not establish a legal requirement or confirm clinical safety. No identifiable patient records belong in this public repository.
