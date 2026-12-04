# Gap and conflict resolution

A buffered gap is not proof that the missing event never happened. Keep the affected obligation visible with the last verified clinical owner and escalate through an appropriate independent human route. Never fabricate a missing sequence to allow the projection to advance.

## Proposed workflow

1. Identify obligation, missing sequence or conflicting identity and affected version.
2. Preserve original received messages and source locators, including conflicting payloads.
3. Independently confirm actual location, clinical responsibility and care evidence.
4. Escalate serious or time-critical possible failures without waiting for software reconciliation.
5. Obtain an authorized correction or recovery decision from the source-of-truth process.
6. Reconcile downstream actions, patient communication, receiving responsibility and actual care.
7. Record decision, reviewer, evidence, uncertainty, residual obligations and any revised analysis.

The model's freeze is terminal for automatic projection. No administrative unfreeze, gap timeout, forced skip or conflict winner is implemented. A production recovery procedure must specify who may reconcile the conflict, how evidence is authenticated and how a new authoritative journal is derived without destroying prior history. The automatic system must not decide that a disputed completion means the patient needs no further care.

## Liveness versus safety

Fail-closed handling can block work when evidence is missing. Measure unresolved duration, missed care, human reconciliation workload, and access barriers. Do not optimize software convergence at the expense of clinical correctness. Eventual completion is guaranteed only in the narrowly specified complete, valid, conflict-free sequence model.