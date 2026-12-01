# Federated context and semantic exchange: standards orientation

30 November 2026. Targeted official HTML pages and indexed excerpts; no systematic review, legal opinion, conformance claim or independent appraisal. No PDF examined.

- HL7 FHIR R4 ConceptMap, https://www.hl7.org/fhir/R4/conceptmap.html : mapping is directional and may depend on context. Equivalence vocabulary, https://www.hl7.org/fhir/R4/codesystem-concept-map-equivalence.html , distinguishes different relationships, including broader and narrower target meaning. A toy finite-set representation does not implement these standards. [^hc-e382][^hc-e383]
- HL7 International Patient Summary implementation guide v2.0.1 (STU 2, FHIR R4), https://www.hl7.org/fhir/uv/ips/en/Structure-of-the-International-Patient-Summary.html and https://hl7.org/fhir/uv/ips/en/Empty-Sections-and-Missing-Data.html : the guide describes summary structure and handling of empty sections and missing data. A summary is not a comprehensive record or permission to infer absence. [^hc-e384][^hc-e385]
- European Commission EHDS implementation overview, https://health.ec.europa.eu/ehealth-digital-health-and-care/european-health-data-space-regulation-ehds_en : key primary-use exchange categories are phased for March 2029 (patient summaries, electronic prescriptions and dispensations) and March 2031 (imaging, laboratory results and discharge reports). Check applicable exceptions, implementing acts and local requirements. Existing EHDS source family; not new independent evidence. [^hc-e047]
- US ASTP/ONC TEFCA, https://healthit.gov/policy/tefca/ : exchange purposes are identified in requests. Applicable obligations and authority depend on the actual arrangement. Not unrestricted access or a clinical AI permission. [^hc-e386]

Existing FHIR, SMART App Launch, EHDS and portability evidence families remain relevant. Supplemental references require canonical deduplication and formal extraction. Standards support technical design, not proof of clinical benefit.

## References

Registered source identities and supplemental locators are reproduced from the existing text. Previously supplemental locators have now been reconciled to canonical source identities; the source register records exactly what was accessed. Independent appraisal and legal or clinical applicability review remain pending. Distinct locators can refer to the same study. This structural migration is not a new appraisal or a complete audit of uncited prose.

[^hc-e047]: European Commission, European Health Data Space Regulation. https://health.ec.europa.eu/ehealth-digital-health-and-care/european-health-data-space-regulation-ehds_en [Source record E047](../../evidence/SOURCES.md#e047).

[^hc-e382]: HL7. FHIR R4 (4.0.1): ConceptMap. https://www.hl7.org/fhir/R4/conceptmap.html [Source record E382](../../evidence/SOURCES.md#e382).

[^hc-e383]: HL7. FHIR R4 (4.0.1): ConceptMapEquivalence code system. https://www.hl7.org/fhir/R4/codesystem-concept-map-equivalence.html [Source record E383](../../evidence/SOURCES.md#e383).

[^hc-e384]: HL7. International Patient Summary Implementation Guide v2.0.1 (STU 2, FHIR R4): Structure of the International Patient Summary. https://www.hl7.org/fhir/uv/ips/en/Structure-of-the-International-Patient-Summary.html [Source record E384](../../evidence/SOURCES.md#e384).

[^hc-e385]: HL7. International Patient Summary Implementation Guide v2.0.1 (STU 2, FHIR R4): Empty Sections and Missing Data. https://hl7.org/fhir/uv/ips/en/Empty-Sections-and-Missing-Data.html [Source record E385](../../evidence/SOURCES.md#e385).

[^hc-e386]: ASTP/ONC. Trusted Exchange Framework and Common Agreement (TEFCA). https://healthit.gov/policy/tefca/ [Source record E386](../../evidence/SOURCES.md#e386).
