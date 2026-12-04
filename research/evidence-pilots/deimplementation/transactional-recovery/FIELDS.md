# Proposed field contract

| Field | Meaning |
|---|---|
| obligation_key | Stable original clinical obligation |
| event_id / sequence | Immutable scoped identity and authoritative order |
| event_type | Explicit state transition |
| evidence_reference | Authenticated independent evidence locator |
| correction_reference | Exact prior completion under review |
| store_version | Durable concurrency token |
| receipt_time | Actual receipt distinct from clinical time |
| conflict_record | Original disputed payload and reason |
| projection_version | Applied contiguous prefix and revision |
| notification_key | Stable logical administrative effect identity |
| delivery_attempt | Each actual attempt and outcome |
| acknowledgement | Delivery response, including unknown |
| downstream_evidence | Independently confirmed actual effect |
| current_clinical_owner | Actual accountable service |
| unresolved_reason | Remaining evidence or care barrier |
| correction_history | Authorized append-only record |

The code uses a simplified synthetic schema and is not a patient-record standard. Keep local identifiable information protected. Never substitute event delivery for actual necessary care.