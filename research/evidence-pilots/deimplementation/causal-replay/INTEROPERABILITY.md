# Interoperability boundaries

FHIR R5 Provenance represents activities, agents and entities related to creation or revision of a resource; the specification discusses overlaps with AuditEvent, versioned references and transaction integrity.[^hc-e592] These are relevant design concepts for an accountable clinical record, not a mapping guarantee.

| Prototype field | Proposed design question |
|---|---|
| obligation ID | Which authoritative clinical resource(s) and versions identify the obligation? |
| event ID and sequence | Which system establishes immutable identity and authoritative ordering? |
| owner | Which independently confirmed accountable service/agent is represented? |
| proof flag | Which actual authenticated evidence and reviewer support the assertion? |
| correction reference | Which previous resource version or evidence is superseded or disputed? |
| freeze | Which independent incident and unresolved-work mechanism is activated? |

Do not publish this synthetic event schema as a FHIR profile. It does not map to specific FHIR resources, terminology bindings, operation semantics or security requirements. A real implementation must select applicable FHIR version and local profiles, validate resource references and version integrity, test interoperability with actual systems, and protect clinical data. Patient-identifiable data do not belong in this repository.

## References

[^hc-e592]: HL7 International. FHIR Release 5, version 5.0.0: Provenance resource. https://hl7.org/fhir/R5/provenance.html [E592](../../../../evidence/SOURCES.md#e592).
