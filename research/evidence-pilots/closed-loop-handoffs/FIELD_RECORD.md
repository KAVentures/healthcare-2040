# Field and reviewer records

Blank proposed local research templates. Do not enter identifiable patient information into this repository.

## Episode-level fields

| Field | Type/meaning |
|---|---|
| episode_key | unique approved pseudonymous key |
| person_key | locally retained repeated-person linkage |
| cluster_key | randomization unit |
| assigned_arm | A/B/C, regardless of use |
| transition_type | ED/ward/shift/discharge/community/other |
| eligibility_at_assignment | eligible/ineligible/uncertain |
| source_service, destination_service | approved role codes |
| transition_decision_time | local timestamp |
| source_snapshot_version | immutable identifier |
| source_access | complete/partial/unavailable/unknown |
| draft_version | generator/retrieval/template/none |
| delivery_status | delivered/failed/unknown/not offered |
| receiver_understanding_status | verified/incorrect/partial/unknown |
| patient_communication | accessible/declined/not offered/unknown |
| observation_window | protocol version |
| patient_outcome_status | independently verified/partial/unknown |
| harm_severity | approved code, possible/confirmed separate |
| access_group | locally approved code, small-cell protection |
| notes | approved local record; no public data |

## Task-level fields

| Field | Type/meaning |
|---|---|
| task_key | stable linked identifier |
| task_indication | independently required/discretionary/not indicated/uncertain |
| source_pointer | authorized local evidence |
| task_present_in_handoff | yes/no/uncertain |
| task_source_version | version and timestamp |
| deadline | clinically approved time/window |
| original_owner | named approved service |
| offered_receiver | service and scope |
| acceptance_status | accepted/declined/partial/pending/unknown |
| acceptance_time | timestamp/unknown |
| current_owner | confirmed service or unresolved |
| clarification_status | resolved/unresolved/not needed/unknown |
| completion_status | timely/late/incomplete/legitimately cancelled/unknown |
| closure_evidence | independent evidence or missing |
| correction_version | lineage |
| restoration_status | not needed/pending/restored/unknown |
| restoration_time | timestamp/unknown |
| review_minutes | by sender and receiver |
| additional_work_minutes | clarification/rework/escalation/restoration by role |
| sample_probability | audit design probability |

## Governance meeting record

Date and versions reviewed; scope and eligible denominator; assigned arms; observed and unobserved outcomes; fact and task errors; severe possible and confirmed events; accepted and unresolved ownership; receiver workload; patient comprehension and contact; unrelated work; equity strata; restoration drill; independent reviewer conclusions; decision, rationale, unresolved dissent, owner and review expiry.

Keep missing records as missing. If local source access cannot verify an outcome, do not upgrade it to verified because an AI summary says so.
