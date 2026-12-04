# Security, privacy and integrity boundaries

The synthetic model validates a narrow event shape and restricts identifiers. It does not authenticate actors, encrypt storage, authorize access or prove evidence integrity. It assumes trusted event content, a unique sequence authority and a faithful atomic store.

A real implementation needs independently reviewed least-privilege access, authenticated service identity, protected evidence references, version integrity, secure key lifecycle, tamper detection, audit access restrictions, deletion/retention policies and incident response. Distinguish event authenticity from clinical correctness: a validly signed event can still be wrong.

FHIR R5 Provenance describes resources and agents involved in creation and revision; applicable local profiles, resource references, authorization and transaction semantics require separate implementation validation.[^hc-e599] No FHIR compliance is asserted.

Do not place real patient records, credentials, secret tokens or identifiable event payloads in the public repository. Use synthetic fault fixtures. Independent review must assess security, data protection and clinical consequences before any real integration.

## References

[^hc-e599]: HL7 International. FHIR Release 5, version 5.0.0: Provenance resource. https://hl7.org/fhir/R5/provenance.html [E599](../../../../evidence/SOURCES.md#e599).
