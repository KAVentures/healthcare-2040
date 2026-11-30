# A portable context manifest

A context package is a bounded response to a specific authorized request, not a complete patient record. Its declared scope, source identity, actual versions and limitations should remain available when a different model consumes it.

## Proposed record families

| Family | Required distinction |
|---|---|
| Request | Purpose, permitted scope, identity and decision cutoff |
| Source | Authoritative system and version, retrieval outcome |
| Coverage | Requested categories versus available records |
| Observation | Original and derived representation, provenance, time |
| Mapping | Code-system version, direction, relationship and limitations |
| Exceptions | Conflicts, missing data, restrictions, failures and unresolved questions |
| Receipt | Actual delivery and completeness of the particular response |

A source saying it has no recorded item within a defined scope differs from a source that is unreachable, restricted or unable to establish completeness. An empty bundle or an empty section is not proof of absence. A summary is not the complete longitudinal record.

Separate source data from model-generated summaries and external references. Do not treat an interpretation as a newly observed fact. A receiver must be able to inspect material provenance without being granted unrelated access. A context manifest itself may be sensitive; apply appropriate minimization, purpose and access restrictions.

The proposed manifest is not a FHIR profile. Implement actual jurisdictional profiles and validate semantics independently. Do not publish patient manifests in this repository.
