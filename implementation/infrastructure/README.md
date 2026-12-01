# Reference infrastructure for AI-native healthcare

**Working architecture — #3, #19, #18.** November 2026. Conceptual infrastructure, not an operational clinical system, certification, or legal opinion.

## Design premise

The intelligence layer should be replaceable. The durable assets are trustworthy patient context, standardized interfaces, task contracts, local evaluation, permissions, workflow ownership, provenance, incident learning and resilient services. Build these regardless of which foundation model leads today.

Do not require every institution to adopt one EHR or centralize every patient record. Local, regional and national architecture may differ. Reuse existing infrastructure, preserve lawful purpose-specific access, and establish common semantic and workflow contracts. Model routing, on-premises inference or cloud services are implementation choices subject to risk, latency, cost, data protection and resilience.

## Proposed logical architecture

```mermaid
flowchart TD
    P[Patient and workforce interfaces] --> W[Workflow orchestration]
    W --> G[Policy and authorization gateway]
    G --> C[Context and terminology services]
    C --> R[Authorized health records and data sources]
    G --> M[Replaceable intelligence services]
    M --> V[Independent validation and rule checks]
    V --> D[Decision or action policy]
    D --> H[Accountable human or approved bounded execution]
    H --> A[Authorized record and workflow adapters]
    A --> R
    H --> E[Evidence and outcome monitoring]
    E --> W
    G --> L[Protected audit and provenance]
    V --> L
    A --> L
```

The diagram is a separation-of-responsibilities design. A model may propose an action but does not confer authority on itself. Validating a schema does not establish clinical correctness. Independent validation is one layer; it must not be assumed perfect or independent merely because it uses another model.

## Reusable layers

| Layer | Responsibility | Required evidence or check |
|---|---|---|
| Experience | Patient choice, clinician interface, accessibility, clear action state | Usability and comprehension, non-digital access |
| Workflow | Persistent task ownership, acknowledgments, deadlines, idempotency, recovery | No unowned exceptions; verify receiving capacity |
| Authorization | Identity, role, purpose, scope, consent/legal basis, least privilege | Enforced permissions and access review |
| Context | Correct patient/episode, versioned data, freshness, terminology, missingness | Identity and semantic conformance; distinguish unavailable data |
| Intelligence | Model adapters, retrieval, constrained outputs, tool mediation | Intended-use evaluation with versions and latency |
| Verification | Rules, sources, independent review, uncertainty and error detection | Conditional detection and false-alarm testing |
| Execution | Specific approved actions, validation, transactions, acknowledgments | Authorized scope, duplicate prevention, rollback and reconciliation |
| Learning | Monitoring, outcomes, drift, corrective actions and evaluation | Reliable denominators, privacy-preserving analytics and review |
| Continuity | Downtime and degraded operation, manual recovery, backups | Tested restoration and safe clinical operations |

## Why standards matter

FHIR and SMART App Launch are existing standards, not Healthcare 2040 inventions. SMART App Launch 2.2 uses OAuth-based authorization and scopes (E081). FHIR R4 Task represents workflow activity and status (E082); Provenance represents information about origins (E067); security and audit guidance is provided in FHIR specifications (E068). The WHO SMART Guidelines provide a method for computable guidance (E075). Implement the version and profiles used by the target system, not an arbitrary newest release. FHIR exchange alone does not ensure semantic agreement, legal compliance, authorization or clinical effectiveness. [^hc-e067][^hc-e068][^hc-e075][^hc-e081][^hc-e082]

European Health Data Space implementation and national initiatives provide possible interoperability anchors (E047–E059, E077). US CMS and ASTP/ONC rules are relevant within their scope (E054–E055). Local requirements and effective dates must be verified. [^hc-e047][^hc-e048][^hc-e049][^hc-e050][^hc-e051][^hc-e052][^hc-e053][^hc-e054][^hc-e055][^hc-e056][^hc-e057][^hc-e058][^hc-e059][^hc-e077]

## Deployment patterns

**Assistive overlay:** authenticated read-only access plus source-linked drafts, no automatic record changes. Useful where integration maturity is limited; avoid excessive copy/paste and unmanaged shadow IT.

**Integrated workflow:** event-driven task coordination, bounded write access through a gateway, explicit approvals and acknowledgments, monitoring and recovery. Suitable only for validated, authorized uses.

**Shared service infrastructure:** common identity, profiles, terminology, test suites, evaluation registry and vendor-neutral adapters across participating providers, with local control of authorization and data. Avoid assuming that interoperability implies a single unrestricted data pool.

**Local or offline-capable service:** minimum authorized cached data, secure synchronization and conflict handling; safe operation during outages; explicit expiration and local support. Do not use stale data silently.

## Procurement and governance

Maintain documented interface versions, mapping and tests, separation of clinical and operational permissions, exportability and vendor exit. Use proportionate independent evaluation, deployment register, protected logs and incident response. Prevent model upgrades from bypassing reassessment. Apply healthcare cybersecurity frameworks and the NIST AI RMF generative AI profile as relevant, without claiming conformance from reading them.

## Read next

- [Interoperability and semantic integrity](INTEROPERABILITY.md)
- [Action and exception lifecycle](ACTION_LIFECYCLE.md)
- [Threat model and continuity](SECURITY_CONTINUITY.md)
- [Local versus cloud deployment](DEPLOYMENT_PATTERNS.md)
- [Architecture acceptance checks](ACCEPTANCE.md)
- [Deployment playbook](../deployment/README.md)


## Vendor exit and dependency-aware fallback

[Portability programme](portability/README.md) provides exit acceptance, dependency inventory, migration and procurement research methods. The synthetic model distinguishes shared prerequisites from independent fallback capacity. No certification or clinical authorization.

## Federated longitudinal context

The [federated-context companion](federated-context/README.md) develops source-aware manifests, directional semantic transformations, cross-institutional exchange and replaceable model interfaces. [WP042](../../research/working-papers/042-federated-context.md) and its two synthetic audits distinguish exact endpoint content from intermediate semantic fidelity and complete source coverage. They are not real FHIR conformance or clinical software.

## References

Registered source identities and existing supplemental locators are reproduced from the project records. No new independent appraisal or complete uncited-prose audit is implied. Local references are provisional remediation items; exact identity and claim support must be checked before release.

[^hc-e047]: European Commission, European Health Data Space Regulation. https://health.ec.europa.eu/ehealth-digital-health-and-care/european-health-data-space-regulation-ehds_en [Source record E047](../../evidence/SOURCES.md#e047).

[^hc-e048]: European Commission, Navigating the AI Act. https://digital-strategy.ec.europa.eu/en/faqs/navigating-ai-act [Source record E048](../../evidence/SOURCES.md#e048).

[^hc-e049]: E-hälsomyndigheten, Etableringen av en nationell digital infrastruktur i hälso- och sjukvården. https://www.ehalsomyndigheten.se/om-ehalsomyndigheten/om-oss/regeringsuppdrag/etableringen-av-en-nationell-digital-infrastruktur-i-halso--och-sjukvarden/ [Source record E049](../../evidence/SOURCES.md#e049).

[^hc-e050]: E-hälsomyndigheten, Utveckla arbetet med nationell vårdförmedling. https://www.ehalsomyndigheten.se/om-ehalsomyndigheten/om-oss/regeringsuppdrag/utveckla-arbetet-med-nationell-vardformedling/ [Source record E050](../../evidence/SOURCES.md#e050).

[^hc-e051]: Socialstyrelsen, Lägesbild och statistik – tillgänglighet, väntetider och vårdgaranti. https://www.socialstyrelsen.se/statistik-och-data/statistik/alla-statistikamnen/lagesbild-och-statistik-tillganglighet-vantetider-och-vardgaranti-i-halso-och-sjukvard/ [Source record E051](../../evidence/SOURCES.md#e051).

[^hc-e052]: NHS England, NHS accelerates artificial intelligence rollout to cut waiting times and improve care for millions. https://www.england.nhs.uk/2026/07/nhs-accelerates-artificial-intelligence-rollout-to-cut-waiting-times-and-improve-care-for-millions/ [Source record E052](../../evidence/SOURCES.md#e052).

[^hc-e053]: NHS England, Medium Term Planning Framework – delivering change together 2026/27 to 2028/29. https://www.england.nhs.uk/long-read/medium-term-planning-framework-delivering-change-together-2026-27-to-2028-29/ [Source record E053](../../evidence/SOURCES.md#e053).

[^hc-e054]: CMS, Interoperability and Prior Authorization Final Rule CMS-0057-F. https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-prior-authorization-final-rule-cms-0057-f [Source record E054](../../evidence/SOURCES.md#e054).

[^hc-e055]: ASTP/ONC, HTI-1 Final Rule. https://healthit.gov/regulations/hti-rules/hti-1-final-rule [Source record E055](../../evidence/SOURCES.md#e055).

[^hc-e056]: German Federal Ministry of Health, Die ePA für alle. https://www.bundesgesundheitsministerium.de/themen/digitalisierung/elektronische-patientenakte/epa-fuer-alle [Source record E056](../../evidence/SOURCES.md#e056).

[^hc-e057]: Singapore Ministry of Health, Health Information Act. https://www.moh.gov.sg/others/health-regulation/health-information-protection/ [Source record E057](../../evidence/SOURCES.md#e057).

[^hc-e058]: Singapore Ministry of Health, Becoming a healthier population. https://www.moh.gov.sg/newsroom/becoming-a-healthier-population/ [Source record E058](../../evidence/SOURCES.md#e058).

[^hc-e059]: Japan Digital Agency, Healthcare DX Dashboard. https://www.digital.go.jp/en/resources/govdashboard/healthcare-dx [Source record E059](../../evidence/SOURCES.md#e059).

[^hc-e067]: HL7, FHIR R4 Provenance resource. https://hl7.org/fhir/R4/provenance.html [Source record E067](../../evidence/SOURCES.md#e067).

[^hc-e068]: HL7, FHIR R5 Security. https://hl7.org/fhir/security.html [Source record E068](../../evidence/SOURCES.md#e068).

[^hc-e075]: WHO SMART Guidelines. https://www.who.int/teams/digital-health-and-innovation/smart-guidelines/ [Source record E075](../../evidence/SOURCES.md#e075).

[^hc-e077]: European Commission, Certification of EHR systems. https://health.ec.europa.eu/ehealth-digital-health-and-care/certification-ehr-systems_en [Source record E077](../../evidence/SOURCES.md#e077).

[^hc-e081]: HL7, SMART App Launch v2.2.0 scopes and launch context. https://hl7.org/fhir/smart-app-launch/scopes-and-launch-context.html [Source record E081](../../evidence/SOURCES.md#e081).

[^hc-e082]: HL7, FHIR R4 Task resource. https://hl7.org/fhir/R4/task.html [Source record E082](../../evidence/SOURCES.md#e082).
