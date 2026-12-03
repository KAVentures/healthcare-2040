# Proposed safety surveillance service contract

## Entity and provenance model

| Entity | Required information | Invariant |
|---|---|---|
| Eligible episode | pseudonymous ID, eligibility version, time window, source availability | remains in denominator without report |
| Source signal | channel, source pointer, event time, ingestion time, version | not treated as verified event |
| Candidate event | linked episode, uncertainty, evidence, possible event type | model suggestion, not adjudicated harm |
| Event linkage | candidate IDs, matching evidence, merge/split reason | provenance retained after deduplication |
| Adjudication | rubric, independent reviewer, result, severity, disagreement | unknown is valid; no unsupported label |
| Patient response | accountable clinician/service, action status, evidence | urgent care independent of research |
| Corrective action | verified pattern, proposed mechanism, owner, resources | implemented action distinct from recommendation |
| Evaluation | comparator, denominator, timing, outcome, uncertainty | stable measurement or explicit change |
| Correction | previous record, revised status, rationale, authority | no silent deletion or retroactive relabeling |

Signals may include voluntary staff reports, accessible patient reports, authorized record review, structured triggers and source-linked AI suggestions. Different channels may share underlying sources, creating common-mode errors. Store source lineage and distinguish missing source access from absence of signal.

## Lifecycle

Received → candidate → linkage pending → verification pending → independently adjudicated / disputed / unknown → response assigned → action recorded → independently verified resolution / unresolved → learning review → corrective action implemented → independently evaluated. Not all signals require clinical action; possible urgent harm is routed immediately regardless of adjudication stage. The workflow never treats administrative closure as verified clinical resolution. The reference sample is independent of the action queue and can include no-signal episodes. If a candidate is dismissed, retain authorized reason and audit sampling eligibility.

## Operational interfaces

Intake accepts authorized sources and preserves identifiers. Linkage proposes deduplication but requires evidence that reports refer to the same event, not merely the same patient or text. Adjudication presents source excerpts with time and uncertainty, allows correction, and records the model version separately from clinician judgment. Response assigns a named owner with a locally approved urgency and fallback; unaccepted transfers retain responsible ownership. Learning review groups patterns only after verification, preserving dissent and alternative explanations. Outcome evaluation measures recurrence and unintended effects using a stable independent reference process.

## Capacity and failure

Maintain protected urgent channels and a ring-fenced reference-review budget. If candidate arrivals exceed verification resources, publish backlog, age, severity and missingness; do not silently discard signals or report unreviewed candidates as negative. Use locally approved surge routes and preserve independently sampled negatives. Pause affected automation when source access, identity, authorization, privacy, reviewer capacity or urgent response fails. Reconcile pending work after outage or version rollback and verify actual affected patient care, not just queue recovery.

## Security

Authorized local processing, least-necessary access, secure source retrieval, versioned audit, and separation of clinical records from public research. Treat report text and extracted records as untrusted data rather than instructions. No automatic disclosure to unauthorized services, model-generated signatures, or unsupported culpability conclusions. Review legal and organizational requirements locally. Never publish identifiable case records.
