# Local field dictionary and traceability

| Field | Required meaning | Failure handling |
|---|---|---|
| roster_version | frozen source and eligibility snapshot | record corrections |
| episode_key | pseudonymous eligible unit | reconcile duplicates |
| stratum_id | exclusive predeclared group | reject overlap |
| original_label | positive, negative, unknown | retain if access-priority |
| access_group | approved design category | accessible process |
| stratum_N | full eligible count | reconcile denominator |
| minimum_n | protected audit floor | do not reduce silently |
| maximum_n | feasible cap | document reason |
| unit_cost | normalized planning cost | validate actual resource units |
| prior_risk | predeclared planning input | not an observed result |
| uncertainty_interval | prespecified range | review misspecification |
| allocated_n | integer plan | verify against budget |
| selected_n | actual randomized sample size | retain deviations |
| outcome_status | event, no event, unresolved | never impute silence |
| outcome_definition | independent clinical rubric | version and review |
| evidence_time | follow-up maturity | preserve unknown |
| review_minutes | actual role-specific cost | monitor displacement |
| receiving_owner | accountable service | escalate unresolved |
| completion_evidence | actual care delivered | administrative status insufficient |

The schema is a proposed study contract, not a patient-record format or clinical authorization. Record plan, selection, observed outcomes and corrections as separate layers. Do not overwrite predeclared assumptions after seeing results.
