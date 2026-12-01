# Federated context and semantic exchange: standards orientation

30 November 2026. Targeted official HTML pages and indexed excerpts; no systematic review, legal opinion, conformance claim or independent appraisal. No PDF examined.

- HL7 FHIR R4 ConceptMap, https://www.hl7.org/fhir/R4/conceptmap.html : mapping is directional and may depend on context. Equivalence vocabulary, https://www.hl7.org/fhir/R4/codesystem-concept-map-equivalence.html , distinguishes different relationships, including broader and narrower target meaning. A toy finite-set representation does not implement these standards. [^hc-local-001][^hc-local-002]
- HL7 International Patient Summary implementation guide v2.0.1 (STU 2, FHIR R4), https://www.hl7.org/fhir/uv/ips/en/Structure-of-the-International-Patient-Summary.html and https://hl7.org/fhir/uv/ips/en/Empty-Sections-and-Missing-Data.html : the guide describes summary structure and handling of empty sections and missing data. A summary is not a comprehensive record or permission to infer absence. [^hc-local-003][^hc-local-004]
- European Commission EHDS implementation overview, https://health.ec.europa.eu/ehealth-digital-health-and-care/european-health-data-space-regulation-ehds_en : key primary-use exchange categories are phased for March 2029 (patient summaries, electronic prescriptions and dispensations) and March 2031 (imaging, laboratory results and discharge reports). Check applicable exceptions, implementing acts and local requirements. Existing EHDS source family; not new independent evidence. [^hc-e047]
- US ASTP/ONC TEFCA, https://healthit.gov/policy/tefca/ : exchange purposes are identified in requests. Applicable obligations and authority depend on the actual arrangement. Not unrestricted access or a clinical AI permission. [^hc-local-005]

Existing FHIR, SMART App Launch, EHDS and portability evidence families remain relevant. Supplemental references require canonical deduplication and formal extraction. Standards support technical design, not proof of clinical benefit.

## References

Registered source identities and supplemental locators are reproduced from the existing text. Supplemental references retain their existing access limitations; they have not been independently reverified or automatically promoted into the canonical ledger. Distinct locators can refer to the same study. This structural migration is not a new appraisal or a complete audit of uncited prose.

[^hc-e047]: European Commission, European Health Data Space Regulation. https://health.ec.europa.eu/ehealth-digital-health-and-care/european-health-data-space-regulation-ehds_en [Source record E047](../../evidence/SOURCES.md#e047).

[^hc-local-001]: HL7 FHIR R4 ConceptMap. Supplemental source locator reproduced from this review: <https://www.hl7.org/fhir/R4/conceptmap.html>. Canonical identity, bibliographic metadata and independent appraisal pending; not counted as a new independent study.

[^hc-local-002]: HL7 FHIR R4 ConceptMap, https://www.hl7.org/fhir/R4/conceptmap.html : mapping is directional and may depend on context. Equivalence vocabulary. Supplemental source locator reproduced from this review: <https://www.hl7.org/fhir/R4/codesystem-concept-map-equivalence.html>. Canonical identity, bibliographic metadata and independent appraisal pending; not counted as a new independent study.

[^hc-local-003]: HL7 International Patient Summary implementation guide v2.0.1 (STU 2, FHIR R4). Supplemental source locator reproduced from this review: <https://www.hl7.org/fhir/uv/ips/en/Structure-of-the-International-Patient-Summary.html>. Canonical identity, bibliographic metadata and independent appraisal pending; not counted as a new independent study.

[^hc-local-004]: Supplemental source locator reproduced from this review: <https://hl7.org/fhir/uv/ips/en/Empty-Sections-and-Missing-Data.html>. Canonical identity, bibliographic metadata and independent appraisal pending; not counted as a new independent study.

[^hc-local-005]: US ASTP/ONC TEFCA. Supplemental source locator reproduced from this review: <https://healthit.gov/policy/tefca/>. Canonical identity, bibliographic metadata and independent appraisal pending; not counted as a new independent study.
