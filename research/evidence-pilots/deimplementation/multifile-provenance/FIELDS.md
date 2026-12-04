# Proposed field dictionary

| Field | Meaning |
|---|---|
| obligation_definition | Prespecified original clinical unit and cutoff |
| source_file | Actual collection process and version |
| local_record_key | Protected local record identity |
| origin_family | Reviewed underlying evidence family |
| derivation_reference | Copied or derived assertion provenance |
| within_file_uniqueness | Independently assessed assumption |
| allowed_pair | Candidate identity |
| confirmed_pair | Asserted independently reviewed identity |
| observed_status | N, A, R or U under explicit semantics |
| evidence_locator | Authorized underlying clinical evidence |
| pair_error_budget | Bound on missing or broken pair assertions |
| record_error_budget | Bound on affected/recovery assertion errors |
| family_error_budget | Bound on distinct erroneous declared families |
| universe_version | Independently established inside scope |
| outside_limit | Externally justified upper or unknown |
| actual_care | Independently verified necessary service |
| accountable_owner | Current responsible clinician/service |
| unresolved_reason | Identity, evidence, scope, access or capacity barrier |
| correction | Authorized append-only provenance |

Conceptual fields, not a patient-record standard or production schema. No identifying data belong in the repository.