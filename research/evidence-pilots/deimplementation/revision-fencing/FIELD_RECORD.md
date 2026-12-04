# Proposed field contract

| Field | Meaning |
|---|---|
| obligation_key | Original eligible clinical obligation |
| source_revision | Authoritative record version |
| notification_key | Stable scoped administrative effect identity |
| worker_id | Authenticated authorized worker |
| fence | Monotonic claim authority token |
| lease_start / expiry | Approved authoritative clock semantics |
| captured_revision | Snapshot the worker intends to deliver |
| receiver_revision | Last independently verified receiver state |
| effect_time | Actual effect timestamp and source |
| acknowledgement | Confirmed, failed or unknown response |
| effect_evidence | Independent actual downstream evidence |
| correction_ref | Prior clinical record or completion under review |
| conflict | Disputed evidence and affected scope |
| actual_care | Independently verified necessary service |
| accountable_owner | Current responsible clinician/service |
| unresolved_reason | Remaining evidence or care barrier |
| correction_history | Authorized append-only amendment record |

These fields are conceptual. The code uses synthetic integers and flags, not authenticated clinical records. Protect identifiers and evidence under applicable local requirements. No real patient information belongs in this repository.