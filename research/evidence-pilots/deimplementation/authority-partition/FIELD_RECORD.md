# Proposed field dictionary

| Field | Meaning |
|---|---|
| obligation_key | Original eligible clinical obligation |
| source_service | Authoritative source and version |
| captured_revision | Snapshot intended for administrative effect |
| source_event_time | Actual source event time, distinct from receipt |
| request_time | Validation request initiation |
| read_time | Authoritative read or observation time |
| reply_time | Receipt of read result |
| use_time | Actual attempted effect time |
| effect_identity | Stable scoped logical effect |
| check_result | Current at read, obsolete at read, unavailable, unknown |
| source_correction | Authorized revision and provenance |
| invalidation_time | Actual receiver knowledge of correction |
| repair_time | Independently verified downstream update |
| clock_basis | Authoritative clock and uncertainty |
| partition_scope | Affected channel/service/dependency |
| actual_effect | Independent downstream evidence |
| clinical_owner | Named responsible clinical service |
| actual_care | Independently verified necessary service |
| unresolved_reason | Remaining evidence or care barrier |
| correction_history | Authorized append-only record |

These fields are proposed research requirements, not implemented FHIR elements. Do not infer actual care from status or notification timing. Protect patient data in approved local systems; publish only appropriately governed aggregate research outputs.