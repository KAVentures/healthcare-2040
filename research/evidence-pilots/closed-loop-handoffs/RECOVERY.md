# Recovery and rollback playbook

Operational proposal for locally approved exercises. In actual clinical emergencies use existing local clinical escalation procedures.

## Before launch

Establish a named sending service, receiving service, escalation route and fallback for each task class. Verify that staff can access necessary source information and that the alternative pathway works during an outage. Define a clinically appropriate deadline and response owner for each category. Test partial acceptance, conflicting updates, unavailable receiver, patient transfer to another organization, stale medication list, missing result, duplicate task, changed indication, wrong patient linkage and network loss. Include night and weekend shifts and staff who were not involved in development.

## Incident sequence

1. Protect patient care: notify the responsible clinical service and escalate possible serious harm through the approved local route.
2. Preserve state: freeze relevant affected versions and record last validated source, task and ownership information without blocking necessary care.
3. Establish scope: identify affected episode IDs, all related tasks, receiving organizations, time windows and version boundary.
4. Reconcile responsibility: obtain confirmed ownership of unresolved tasks; preserve current accountable owner until accepted transfer or approved emergency reassignment.
5. Restore care: clinically assess whether action is still indicated, urgent or changed; avoid blindly replaying old instructions.
6. Communicate: inform receiving services and patients as appropriate through approved routes, with understandable status and contact.
7. Verify: independently confirm appropriate action, legitimate cancellation or pending state. Record late completion separately.
8. Investigate: identify whether source, generation, routing, receiver capacity, identity, versioning, human factors or verification failed.
9. Decide: narrow, pause, roll back or resume only with documented authorization and evidence.

## Exercise matrix

| Fault | Detection | Required restoration evidence |
|---|---|---|
| AI service unavailable | health check plus missing draft | conventional handoff available and ownership preserved |
| Source connector stale | version age and source comparison | current authoritative facts obtained or uncertainty explicitly escalated |
| Receiver declines transfer | explicit rejection or expired response | named existing owner and accepted alternative |
| Partial acceptance | task-level reconciliation | accepted and unaccepted tasks separately owned |
| Duplicate replay | repeated idempotency key | no duplicate action, genuine changes retained |
| Wrong identity | mismatched identifiers or clinician concern | immediate clinical triage and corrected linkage |
| Cross-organization access loss | failed authorized retrieval | approved direct communication and documented unknowns |
| Version rollback | pending tasks from removed version | both queues reconciled, affected patients reviewed |
| Patient unreachable | incomplete contact | approved follow-up plan, no false closure |
| New result after closure | material change notification | new linked task or independently documented non-action |

## Review record

Record exercise start/end, fault injected, expected and actual state, detection time, actual patient-care fallback (simulation only in drills), task reconciliation, unresolved items, operational burden, owner, evidence and decision. Never equate restored software availability with restored care. Do not use real patient information in fictional exercises.
