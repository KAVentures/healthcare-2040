# Interoperability and semantic integrity

**Initial design checklist.** Use jurisdiction-specific implementation guides and terminology requirements; examples are not certified FHIR mappings.

## Exchange is not understanding

A system can receive syntactically valid records yet misinterpret units, dates, status, patient identity, negation, provenance or terminology. Clinical workflows require a reliable semantic layer and explicit handling of unavailable or uncertain information.

| Concept | Candidate interoperability representation | Required validation |
|---|---|---|
| Identity | Local master patient index, Patient and related identifiers | Match authorized identifiers; detect conflicts; no guessed merges |
| Encounter/context | Encounter and locally defined service context | Current episode, care setting, dates, responsible team |
| Results | Observation and DiagnosticReport where appropriate | Units, reference ranges, timing, amended/canceled status, source |
| Clinical documents | DocumentReference/Composition as applicable | Document type, author, revision, availability, provenance |
| Medication | MedicationRequest, MedicationStatement or locally applicable resource | Distinguish prescribed, dispensed, reported, active and stopped |
| Orders and referrals | ServiceRequest and associated workflow records | Correct scope, recipient, status, urgency authority and completion |
| Work tracking | Task and local business-state mapping | Ownership, acceptance, deadline, exception and acknowledgment |
| Data origin | Provenance and source references | Version, author, transformation and timestamp |
| Security events | AuditEvent or equivalent protected logging | Access purpose, actor, action, scope and outcome |

FHIR resources and exact profiles vary. Version-specific standards E067, E068, E081 and E082 are source anchors, not a substitute for conformance implementation and testing. An application must not silently translate a local field into a clinically different meaning.

## Context assembly

Build a context manifest that lists authorized records actually used, source/version, retrieval time, freshness, availability and unresolved conflicts. A missing lab result is not normal. An absent medication list is not proof of no medications. Preserve contradictory records and route unresolved identity or context conflicts to the responsible workflow. Never guess a patient's identity from a name alone.

Provide source-linked summaries that make it possible to review important assertions and see what the tool did not access. Respect purpose limitation, access rules, data minimization, sensitive-record protections, applicable patient rights and role restrictions.

## Integration choices

Use existing national and local profiles where supported; validate local code systems, mappings, units, timestamps and language. Avoid unnecessary data replication. Prefer a documented adapter for each data source with versioned contract tests rather than making the model infer semantics from arbitrary payloads. Validate resource operations separately from clinical rules.

When local systems do not expose suitable APIs, compare workflow redesign, structured exchange and a constrained read-only approach. Do not treat fragile interface automation as reliable clinical integration without explicit evaluation, change monitoring and fallback.

## Conformance tests

- Known patient identity and deliberately conflicting identifiers.
- Missing, stale, amended and canceled records; duplicated results.
- Unit and terminology mapping, reference range and local profile differences.
- Concurrent updates, version mismatch, repeated requests and partial failures.
- Role/purpose-based access, revoked privileges, wrong-patient context and expired sessions.
- Sensitive fields, minimum necessary data, logging and safe error messages.
- Event ordering, acknowledgment, downtime synchronization and manual reconciliation.
- Source citation and provenance after summarization and transformation.

Use synthetic fixtures and authorized local test data. A successful test suite provides technical evidence only; it does not establish clinical safety.
