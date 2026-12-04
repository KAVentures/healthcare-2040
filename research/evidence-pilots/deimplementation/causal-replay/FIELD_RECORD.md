# Proposed local data contract

| Field | Meaning |
|---|---|
| obligation_key | Original eligible clinical obligation |
| authority | Independently verified sequence issuer |
| event_id | Immutable unique event identity |
| sequence | Contiguous authoritative order within obligation |
| attempt | Transfer attempt identity |
| revision | Explicit correction revision |
| event_type | State transition and scope |
| event_time | Source timestamp distinct from receipt time |
| received_time | Actual reception and journal order |
| destination | Proposed or confirmed receiving service |
| evidence_reference | Authenticated independent evidence locator |
| evidence_version | Version of the evidence or clinical record |
| actor | Authorized responsible actor |
| correction_reference | Exact prior completion under review |
| conflict_reason | Gap, ID collision, sequence collision, invalid transition |
| current_owner | Independently reconciled responsibility |
| actual_care | Verified necessary service completed |
| unresolved_reason | Remaining evidence, access or service barrier |

The code uses a simplified proof boolean and a single obligation per instance; this table is a proposed real-world contract, not implemented schema. No identifying data belong in the repository. Preserve conflicting payloads and original journal history. Do not substitute administrative records for clinical evidence.