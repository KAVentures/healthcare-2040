# Action lifecycle: an accountable system, not an unrestricted agent

This is a conceptual state machine for locally authorized workflows. It is not a clinical task authorization or an interoperable implementation guide.

## State model

| State | Meaning |
|---|---|
| Created | A defined trigger creates an instance with an owner and purpose |
| Context checked | Identity, scope, freshness and required inputs are validated |
| Proposed | A structured draft or action proposal exists; nothing executed |
| Verified | Required checks completed; uncertainty and exceptions recorded |
| Authorized | Applicable human or approved delegated policy authorizes exact action |
| Submitted | Execution request sent with a unique idempotency key and version guard |
| Acknowledged | Receiving system confirms acceptance; not necessarily clinical completion |
| Resolved | Defined task completion is independently confirmed |
| Escalated | A named responsible person/team must assess an exception |
| Failed/canceled | Safe terminal or recoverable state with reason, continuity and record |

Transitions may vary by task. A submitted request may be ambiguous after timeout; reconcile with the receiver before retrying. Do not turn an ambiguous status into success or issue duplicate clinical actions.

## Action contract

An action request should carry: workflow and action identifiers, intended-use and policy versions, authorized actor and purpose, verified local patient/episode context, allowed operation, recipient, input data references and freshness, structured parameters, risk classification, required checks and approvals, time window, idempotency key, expected version, escalation owner, and audit reference. The model must not create or alter its own permission scope.

A policy gateway should deny unauthorized operations, validate deterministic constraints, verify identity and context, enforce expiry and approval, mediate access, and handle errors. Model output is untrusted until checks pass. Even passing checks cannot prove a clinical decision is correct.

## Exception patterns

Missing context: stop the affected action and route to the designated owner. Do not fill the gap with speculation.

Conflicting context: preserve conflicting versions, prevent execution where ambiguity matters, request reconciliation.

Unavailable receiving service: do not mark the handoff complete. Notify the appropriate responsible team and follow the approved backup pathway.

Uncertain execution after timeout: use receiver status and idempotency controls, prevent unsafe duplication, document manual recovery where necessary.

Policy or model version change: apply material-change assessment; do not silently expand scope or reuse invalid approvals.

Urgency and clinical safety: follow locally approved clinical pathways; this technical specification does not define urgency classification or clinical thresholds.

## Monitoring

Track proposed, verified, authorized, submitted, acknowledged, resolved, failed, and escalated instances separately. Record delays, unresolved exceptions, duplicate requests prevented, actual completion, false alarms, inappropriate actions, and patient outcomes. A higher automated completion rate is not a success metric if care quality or access declines.
