# Field record and review contract

| Field | Definition | Failure handling |
|---|---|---|
| roster_version | frozen eligibility snapshot | log and review corrections |
| episode_key | pseudonymous eligible unit | reconcile duplicates |
| assigned_arm | frozen study assignment | report deviations separately |
| actual_exposure | version, configuration, policy | separate from assignment |
| recorded_label | positive, negative or unknown | preserve original stratum |
| stratum_size | full frozen denominator | no sample-only analysis |
| sample_selected | randomized selected status | never replace silently |
| selection_seed_ref | approved reproducible sample record | protected local provenance |
| outcome_reference | independent clinical rubric version | reject ambiguous endpoint |
| verified_outcome | yes, no, unresolved | unresolved stays unknown |
| disagreement | independent assessor discrepancy | adjudicate transparently |
| evidence_time | follow-up and source maturity | retain incomplete status |
| audit_cost | role and time | separate from clinical care cost |
| service_key | fixed site | identify shared dependencies |
| dependency_key | shared system, policy or resource | unknown edge investigated |
| component_version | predeclared graph snapshot | record changes |
| recovery_owner | accountable receiving service | no unowned obligation |
| patient_choice | accepted, declined, unknown | preserve accessible alternatives |
| completion_evidence | actual care delivered | administrative closure insufficient |
| ordinary_displaced | workload and missed ordinary care | report separately |

## Release record

Provide the roster freeze, sample plan, actual selection and verification counts, alpha allocation, endpoint definition, dependencies, methodologist opinion, source check, clinical and operational sign-offs, dissent, decision and expiry. Record what could not be verified and why. Preserve privacy and small-cell protection without erasing internal safety obligations.
