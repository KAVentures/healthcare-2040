# Portability and interoperability standards: targeted source update

30 November 2026. Targeted official-source discovery, not systematic review or legal appraisal. Search queries: `site:hl7.org FHIR R4 subscription task provenance capabilitystatement conformance interoperability`; `site:healthit.gov standardized API patient population services FHIR bulk data interoperability certification`; `site:eur-lex.europa.eu Regulation EU 2025 327 European Health Data Space EHR systems interoperability portability`; `site:nist.gov AI 600-1 generative AI profile third party components dependencies`. Included official standard, certification and regulatory pages relevant to portable infrastructure; no exhaustive screening or PDF review.

- HL7 FHIR R4 CapabilityStatement: https://www.hl7.org/fhir/R4/capabilitystatement.html — version 4.0.1 resource describing supported application interactions and capabilities. A declaration is not evidence that local semantics or actual transactions are correct. [^hc-e377]
- US ONC standardized API test method: https://healthit.gov/test-method/standardized-api-for-patient-and-population-services-acb-atl/ — describes specific certification requirements and corrections for bulk data interoperability. Scope is the US certification criterion, not all healthcare workflows. [^hc-e378]
- US ONC Standards Version Advancement Process: https://healthit.gov/certification-health-it/certification-criteria/standards-version-advancement-process-svap/ — indexed official table lists approved standards versions including US Core 9.0.0 (2026) and Bulk Data 2.0.0 (2022). Verify applicable version and adoption context; approval is not mandatory universal use. [^hc-e379]
- US ONC conformance resources: https://healthit.gov/certification-health-it/certification-process/onc-conformance-test-tools/ — identifies Inferno among approved conformance resources for the standardized API criterion. Existing conformance tools should be reused where applicable; they do not establish clinical efficacy. [^hc-e380]
- Regulation (EU) 2025/327: https://eur-lex.europa.eu/eli/reg/2025/327/oj/eng — official text includes harmonized interoperability and logging requirements for covered EHR systems and specific interoperability claims of high-risk AI systems. Exact applicability, timing and obligations require jurisdiction-specific legal review. [^hc-e381]
- NIST AI 600-1: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence — generative AI risk-management profile, not a healthcare certification or legal mandate. [^hc-e084]

These are technical and policy anchors, not intervention trials. Some may already be represented by alternate locators in the canonical bibliography. Do not count as independent evidence or promote claims automatically; canonical deduplication and qualified appraisal pending. The proposed exit and dependency framework is a research design, not a claim that any specific supplier complies.

## References

Registered source identities and supplemental locators are reproduced from the existing review. Previously supplemental locators have now been reconciled to canonical source identities; the source register records exactly what was accessed. Independent appraisal and legal or clinical applicability review remain pending. Distinct locators can refer to the same study. This structural migration is not a new appraisal or a complete audit of uncited prose.

[^hc-e084]: NIST, Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile. https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence [Source record E084](../../evidence/SOURCES.md#e084).

[^hc-e377]: HL7. FHIR R4 (4.0.1): CapabilityStatement. https://www.hl7.org/fhir/R4/capabilitystatement.html [Source record E377](../../evidence/SOURCES.md#e377).

[^hc-e378]: ASTP/ONC. Standardized API for patient and population services, § 170.315(g)(10): certification companion guide and test procedure. https://healthit.gov/test-method/standardized-api-for-patient-and-population-services-acb-atl/ [Source record E378](../../evidence/SOURCES.md#e378).

[^hc-e379]: ASTP/ONC. Standards Version Advancement Process (SVAP). https://healthit.gov/certification-health-it/certification-criteria/standards-version-advancement-process-svap/ [Source record E379](../../evidence/SOURCES.md#e379).

[^hc-e380]: ASTP/ONC. ONC Conformance Test Tools. https://healthit.gov/certification-health-it/certification-process/onc-conformance-test-tools/ [Source record E380](../../evidence/SOURCES.md#e380).

[^hc-e381]: European Parliament and Council. Regulation (EU) 2025/327 of 11 February 2025 on the European Health Data Space. OJ L, 2025/327, 5 March 2025. https://eur-lex.europa.eu/eli/reg/2025/327/oj/eng [Source record E381](../../evidence/SOURCES.md#e381).
