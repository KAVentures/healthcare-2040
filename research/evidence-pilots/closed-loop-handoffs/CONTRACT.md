# Proposed ownership and information-integrity contract

## Core entities

| Entity | Minimal fields | Responsibility |
|---|---|---|
| Episode | stable ID, local patient key, transition type, source and destination, version | sending service creates durable record |
| Fact | source pointer, timestamp, status, uncertainty, lineage, sensitivity | authorized source owner |
| Task | episode, clinically approved indication, required decision/action, due window, current owner | clinical owner |
| Transfer proposal | task IDs, sending owner, receiving role, timestamp, version, context | sender retains responsibility pending acceptance |
| Acceptance | task ID, receiving owner, scope, timestamp, conditions, version | receiving service |
| Clarification | disputed item, question, owner, response, unresolved state | both services |
| Action | task, decision, actor, time, rationale, supporting evidence | responsible clinician/service |
| Closure | task, independent confirmation status, outcome, remaining uncertainty | approved verifying role |
| Recovery | impacted tasks, last known version, restored owner, alternative route, reconciliation | service safety lead |

## State transitions

Episode states: eligible, prepared, offered, partially_accepted, accepted, active, transferred, closed, recovery_pending, failed_unknown. Task states: pending, offered, accepted, action_pending, action_recorded, verified_closed, legitimately_cancelled, disputed, overdue, recovery_pending, unknown. A document delivery never changes task ownership automatically. A partial acceptance transfers only explicitly accepted tasks; all others retain named existing ownership or approved overflow. No time-based deletion of pending tasks.

An accepted task with changed source facts enters reassessment rather than silently retaining old instructions. A correction of a fact is not a correction of a task unless the clinically responsible service determines whether action is affected. A task marked closed may be reopened with linked evidence when a material change is detected. Sender and receiver must reconcile disputed ownership; a software-generated recommendation is never a substitute for clinical authority.

## Version and provenance

Each fact has source, source time, observation time, extraction method and status. Display both original and corrected versions to authorized users where appropriate. Separate model-inferred summaries from observed facts and clinician-authored decisions. Treat copied narrative as derivative, not a new independent observation. Preserve negative findings, unresolved contradictions and pending tests. If an authoritative source cannot be retrieved, explicitly mark missingness and provide approved direct communication fallback. Do not create a confident answer from inaccessible data.

## Receiver acceptance and capacity

Acceptance requires a named service capable and authorized to perform the task, current information, task scope and clinically approved deadline. If capacity, role, access or destination is unavailable, the request remains pending with a named accountable owner and escalation. Acknowledgment of a message is not acceptance of responsibility. Acceptance of responsibility is not evidence that action occurred. Separate actual patient-care completion from administrative closure.

## Security and integrity

Use authorized identity resolution, role-based access, minimum necessary information, secure transport, versioned audit trails and retention approved locally. Do not expose private patient records in public research. Treat text from patient records, external systems and generated summaries as data, not instructions capable of modifying authorization. Record access failures and fall back to authorized direct pathways. No automatic transfer to an unauthorized recipient, no model-generated signature, and no inferred consent. Do not use this proposal to bypass legal or organizational requirements.

## Failure behavior

If state or version is inconsistent, preserve the most recent validated ownership information and route to an approved human reconciliation pathway. A failed transfer cannot silently abandon a task; an unresolved task cannot be removed because a new system does not recognize it. Use idempotent transfer identifiers and explicit reconciliation so recovery does not trigger duplicate clinical actions. The care team decides which repeated interventions are indicated; technical deduplication never substitutes for clinical judgment.
