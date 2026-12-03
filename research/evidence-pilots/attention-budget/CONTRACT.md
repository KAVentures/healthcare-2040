# Proposed attention allocation service contract

A system-design specification, not an implemented service or clinical classification standard.

## Required interfaces

| Interface | Input | Output | Invariant |
|---|---|---|---|
| Intake | Versioned source event | Durable episode identity | No silent discard |
| Context | Source-linked facts and timestamps | Evidence bundle plus unknown fields | Unknown is not negative |
| Classification | Evidence bundle, locally approved rule | Priority and reason, or abstention | Protected channel not model-removable |
| Duplicate check | Episode, prior state, new evidence | Link or new episode | Material change creates new work |
| Routing | Priority, ownership, capacity | Named receiving service | Transfer requires accepted ownership |
| Review | Assigned work item | Action, override or escalation | Acknowledgment not completion |
| Resolution | Action and independent evidence | Verified closure or pending | Explicit clinical outcome status |
| Recovery | Failure/rollback record | Reconciled work list | No loss of unresolved tasks |

## State transitions

Proposed states: received, context_pending, eligible, routed, acknowledged, action_pending, action_recorded, independently_verified, closed, escalation_pending, restoration_pending, failed_unknown. A work item may return to context_pending when facts change. A closed item receiving a material update becomes a new version with lineage. An acknowledgment is never a terminal state. An unresolved queue entry cannot expire silently. Every manual exception has an owner and review deadline. Exact local clinical deadlines are set by clinical leadership, not by this document.

## Priority and protected channels

Define priorities by clinical urgency and consequence, not model confidence alone. Protect time-critical tasks and mandated local channels from unvalidated suppression. If urgency or identity cannot be resolved, use an approved human review pathway; do not infer low urgency. Deduplicate only identical clinical context, action and owner within the approved window. Record suppressed events and sample them independently. A new source fact, different patient, different intervention, changed contraindication, changed urgency or unacknowledged transfer invalidates a prior deduplication decision.

## Queue and capacity contract

Publish queue size, age distribution, shift capacity, available reviewers, service-level commitments and escalation owners. Reserve capacity for unrelated necessary tasks; the alert service cannot consume an unlimited fraction of clinical time. Define overflow owner, fallback route and maximum reassessment interval. If protected demand exceeds staffed capacity, report the operational breach, summon approved additional resources and preserve work rather than silently relabeling cases. Patient-facing status should reflect actual ownership and progress, not the presence of a notification.

## Security and versioning

Minimize retained data; use authorized role access and auditable records. Preserve source provenance, event ID, policy and model version, context age, route, acknowledgment, action and independent closure evidence. Ensure the source of a message cannot instruct the system to change priority or bypass policy. Treat external content as untrusted. Do not publish patient-level data. Fail closed on unauthorized action; preserve the clinical fallback even when AI is unavailable.

## Rollback and change control

Every rollout records a last-known-good configuration, migration compatibility, protected channel check and pending-work reconciliation. On interruption, verify both new and old queues, inspect transfers and unacknowledged alerts, avoid double actions, restore the approved deterministic pathway and communicate responsibility. Re-evaluate the exact combined tool, policy, workflow and staffing configuration before resuming.
