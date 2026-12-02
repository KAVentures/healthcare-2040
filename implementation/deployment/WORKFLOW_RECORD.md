# Workflow and action contract

A proposed action contract specifies the task that a system is allowed to perform. Avoid broad permission to "manage patient care."

## Task contract fields

| Field | Required information |
|---|---|
| Identity | Workflow ID, version, approved service, owner |
| Trigger | Event that begins an instance, duplicate-handling rule |
| Inputs | Authorized sources, freshness, identity matching, missing information |
| Population | Inclusion, exclusions and routes for out-of-scope cases |
| Task | Exact objective, completion condition, expected output |
| Allowed actions | Read, draft, suggest, request approval, execute specifically authorized action |
| Forbidden actions | Out-of-scope changes, clinical actions without authorization, access outside role |
| Approval | Human or other required verification, sign-off point, evidence for delegation |
| Escalation | Recipient, timeout, backup, acknowledgment and resolution |
| Safety | Failure modes, severity, checks, stop conditions, fallback |
| Audit | Provenance, model/version, decision, action status, logs and access rules |
| Recovery | Retry limits, idempotency, cancellation, reconciliation and manual process |
| Measurement | Denominator, benefit, quality, harm, burden, equity and cost |
| Change control | Material version changes and reassessment conditions |

## Example: administrative reminder

A proposed bounded workflow sends an approved appointment reminder to an eligible patient using verified contact information and the patient's communication preferences. It cannot change the appointment, infer a clinical urgency, disclose sensitive details to an unauthorized recipient, or send advice. If identity or communication authorization is unclear, stop and route to the responsible administrative team. A send acknowledgment is not proof the patient received or understood the message. Validate delivery, privacy, duplicates, staff burden, accessibility and fallback.

This is an illustrative architecture, not proof of compliance or permission to send reminders in any jurisdiction.

## Example: result follow-up coordination

A system may identify an outstanding acknowledgment and create a draft task for the responsible care team. A clinical interpretation, urgency change or patient-specific treatment decision is a separate task and requires separate evidence and authorization. A closed administrative task must not be mistaken for clinical resolution. Monitor time to acknowledgment and appropriate action, unresolved cases, escalation and harm. Do not rely on an unmonitored message to close the loop.

## Version-bound closed-loop research prototype

The [closed-loop contracts package](closed-loop-contracts/README.md) refines these two examples into distinct fictional contract versions, exact draft and approval binding, event replay, independent receiving and closure states, patient choice and escalation. Its [data contract](closed-loop-contracts/DATA.md) specifies limitations and its [local dossier](closed-loop-contracts/LOCAL_DOSSIER.md) leaves every real gate blocked. No actual permission or clinical timing follows.
