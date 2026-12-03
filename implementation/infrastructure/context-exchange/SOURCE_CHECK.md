# Official version-specific standards orientation

Checked 3 December 2026. Purposive web discovery and selected official HTML inspection. The study deliberately pins FHIR R4 4.0.1; it does not assert that R4 is the latest or correct version for a particular site. Other versions, national profiles, implementation guides, terminology releases and access-control requirements need separate review. No PDF examined, no conformance package downloaded, no formal standards audit or clinical/legal review.

## Retrieval record

General-web queries used combinations of:
- HL7 FHIR R4 provenance, consent, versionId, Bundle transaction and OperationOutcome;
- FHIR R4 HTTP conditional/version-aware update, If-Match;
- FHIR R4 security labels and consent enforcement;
- FHIR R4 ConceptMap equivalence;
- FHIR R4 Observation dataAbsentReason;
- FHIR R4 CapabilityStatement version and format;
- FHIR R4 references, version-specific references.

Opened official R4 HTML pages for HTTP, ConceptMap, Provenance, Bundle, Consent, CapabilityStatement, Observation, security labels and references. In-page inspection included the HTTP version-aware update section, ConceptMap directional mapping note, Observation obs-6 invariant, the Bundle reference resolution and endpoint sections, the Provenance REST version-reference discussion and canonical reference distinction. Search results for R5, R4B and later drafts were not treated as R4 requirements.

## Source-to-design crosswalk

| R4 technical anchor | Narrow observed content | Research design response | What it does not establish |
|---|---|---|---|
| CapabilityStatement [^r4-cap] | Describes version-specific advertised capabilities, with fhirVersion and supported formats | Freeze the actual declared version and negotiated local profile before exchange | Actual support, complete data, semantic correctness or safety |
| HTTP [^r4-http] | Version-aware update uses If-Match with an ETag; mismatch returns 412; version identifiers are server-generated | Preserve version identity and reject stale approval or mutation assumptions | Real idempotency, exact-once delivery or business-level closure |
| Bundle [^r4-bundle] | Version-specific reference resolution considers the resource version; storing a Bundle at the resource endpoint differs from processing a transaction | Keep response identity and record versions separate; do not equate transport/storage with application | Atomicity of this toy system or real application behavior |
| References [^r4-refs] | A versioned canonical URL identifies a business version of a conformance artifact, distinct from resource meta.versionId | Keep mapping-set revision distinct from source resource revision | Actual identity match or a valid reference resolution in a local server |
| Provenance [^r4-prov] | The REST-oriented discussion recommends version-specific target references and describes challenges around creation/update | Retain source reference, actor, activity and observation/recording history | Authenticity, integrity, authorization or clinical correctness |
| ConceptMap [^r4-map] [^r4-equivalence] | R4 mappings are directional; reverse mapping cannot be assumed; the equivalence vocabulary separates relationships | Preserve source code/version and mapping direction; accept only declared reviewed equality in the toy contract | Real code equivalence, unit conversion or terminology certification |
| Observation [^r4-obs] | Invariant obs-6 separates a value from a dataAbsentReason | Represent explicit absence separately from a zero or coded value | A comprehensive observation profile or clinical interpretation |
| Consent [^r4-consent] | Whether a represented consent directive is enforceable depends on applicable policy-domain conditions | Distinguish declared grant evidence from actual permission or consent | Lawful access, valid consent, actual enforcement or emergency access |
| Security labels [^r4-label] | Labels convey handling information and rely on appropriate policy, authorization and access controls | Preserve exact declared label set and reject label scope mismatch in the prototype | Authentication, encryption, safe downstream reuse or real emergency access |

The local research terms, fictional code systems, binary grant chain and integer time/quantity representation are **not** HL7 constructs or profiles. In particular, the toy relation "related" is not a claim about a FHIR R4 code; the toy grant record is not a FHIR Consent resource; the toy exports are not Bundles. No real FHIR server, schema/profile validator, terminology server, authorization service, audit service or cryptography is exercised.

## Required independent work

Verify actual supported release, local implementation guide/package version, CapabilityStatement, authorization and identity mechanism, actual resource cardinality and constraints, terminology bindings and versions, unit semantics, missing-data behavior, access controls, permitted use, source provenance and workflow transactions in an authorized test environment. Reuse appropriate existing validators and test suites; do not certify a real implementation using the fictional fixture. Local clinical and legal reviewers determine which information is needed and what may be processed.

## References

Existing canonical source records are linked where already identified. The six additional exact R4 pages were reconciled to E469–E474 on 3 December 2026 after official version-pinned HTML recheck. They are companion technical pages, not independent clinical evidence. Independent appraisal and real conformance remain outstanding.

[^r4-cap]: HL7. FHIR R4 (4.0.1), CapabilityStatement. https://hl7.org/fhir/R4/capabilitystatement.html [Source record E377](../../../evidence/SOURCES.md#e377).
[^r4-http]: HL7. FHIR R4 (4.0.1), RESTful API, version-aware update. https://hl7.org/fhir/R4/http.html [Source record E469](../../../evidence/SOURCES.md#e469).
[^r4-bundle]: HL7. FHIR R4 (4.0.1), Bundle. https://hl7.org/fhir/R4/bundle.html [Source record E470](../../../evidence/SOURCES.md#e470).
[^r4-refs]: HL7. FHIR R4 (4.0.1), References. https://hl7.org/fhir/R4/references.html [Source record E471](../../../evidence/SOURCES.md#e471).
[^r4-prov]: HL7. FHIR R4 (4.0.1), Provenance. https://hl7.org/fhir/R4/provenance.html [Source record E067](../../../evidence/SOURCES.md#e067).
[^r4-map]: HL7. FHIR R4 (4.0.1), ConceptMap. https://hl7.org/fhir/R4/conceptmap.html [Source record E382](../../../evidence/SOURCES.md#e382).
[^r4-equivalence]: HL7. FHIR R4 (4.0.1), ConceptMapEquivalence. https://www.hl7.org/fhir/R4/codesystem-concept-map-equivalence.html [Source record E383](../../../evidence/SOURCES.md#e383).
[^r4-obs]: HL7. FHIR R4 (4.0.1), Observation, invariant obs-6. https://hl7.org/fhir/R4/observation.html [Source record E472](../../../evidence/SOURCES.md#e472).
[^r4-consent]: HL7. FHIR R4 (4.0.1), Consent. https://hl7.org/fhir/R4/consent.html [Source record E473](../../../evidence/SOURCES.md#e473).
[^r4-label]: HL7. FHIR R4 (4.0.1), Security Labels. https://hl7.org/fhir/R4/security-labels.html [Source record E474](../../../evidence/SOURCES.md#e474).
