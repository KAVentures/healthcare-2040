# Local field dictionary

| Field | Meaning |
|---|---|
| obligation_key | Original eligible obligation, stable across attempts |
| origin_service | Original attribution |
| current_location | Independently verified location |
| accountable_owner | Current responsible clinician/service |
| attempt_id | Monotonic unique attempt within obligation |
| event_id | Stable idempotency key |
| event_type | Accepted, departed, arrived, cancelled, interrupted, reconciled, completed |
| event_time | Source time and received time separately |
| destination | Actual proposed/receiving service |
| provenance | Authorized source and evidence locator |
| clinical_status | Current independently reviewed indication/urgency |
| patient_preference | Confirmed and updated preference, uncertainty explicit |
| access_need | Appropriate locally verified support |
| transport_status | Actual stage and unresolved reason |
| capacity_version | Current staffed receiving capacity and dependencies |
| service_evidence | Actual necessary care delivered |
| conflict_status | Duplicate, stale, contradictory or unresolved |
| correction | Append-only authorized change and review |

The proposed schema is not a patient-record format or production security model. Keep identifiable data in approved local systems. The study records aggregate outcomes only. Do not equate event arrival time with clinical event time or administrative completion with actual care.
