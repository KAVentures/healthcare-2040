# Core recheck: accessible communication and accountable test results

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.** 8 December 2026. Targeted source check and proposed service design, not independent appraisal or clinical authorization.

## Scope and evidence boundaries

This increment rechecks the core passages relying on C223–C225, C294–C295 and C300–C301. Existing registered evidence IDs are retained; no certainty rating or deployment status is promoted. The later anxiety survey (E637) was located in indexed primary records, but direct article retrieval was blocked in this session. Its prior extraction is preserved rather than supplemented with new estimates.

| Source | Retrieval in this session | Supported result | Unsupported inference |
|---|---|---|---|
| E527 | PubMed identity; indexed primary abstract and publisher results | Differences across languages and units of analysis | Injury incidence, universal ranking of languages, effectiveness of current models |
| E528 | Direct PubMed identity; indexed primary PMC results | Professional versus machine section-rating differences | Safety equivalence, actual patient comprehension |
| E529 | Direct PubMed identity; prior registered extraction retained | Different study setting, margin and tested configuration | Temporal improvement inferred by comparing incompatible studies |
| E635 | Direct primary PMC abstract, Results, Table 1, Discussion | Preferences among responding prior portal users | Universal preferences or causal benefit of immediate release |
| E636 | Direct primary PMC Methods and Results | Observed messaging and viewing rates | Staff time, patient comprehension, causal generative AI effect |

## Translation

C223 is supported by the 50-document, 316-sentence evaluation. The Spanish GPT-4 sentence accuracy was 97%, yet 16% of Spanish instruction sets contained errors; for Russian the corresponding values were 89% and 56%. A document can contain multiple sentences and multiple opportunities for consequential mistakes. Do not derive a document-level error probability from the rounded sentence accuracy by assuming independent sentences. No observed patient injury rate follows from these estimates.[^hc-e527]

C224 concerns a distinct 2025 paired evaluation of 148 sections from 34 pediatric discharge instructions. Differences in rated adequacy, fluency, meaning and error severity were generally unfavorable to the tested machine system, with exceptions in Spanish. A 0.2-point noninferiority margin on a rubric is not a clinical safety threshold. The later study (C225) used a 0.5-point margin and a different set of source texts, translation tools, languages and evaluators. Its more favorable reported domain comparisons cannot be used to calculate improvement over the 2025 study. Preserve the uncertainty about Spanish meaning scores near the rounded noninferiority boundary in E528.[^hc-e528][^hc-e529]

## Result access

C294 is supported by 7,520/7,859 respondents preferring immediate release and a response rate of 8,139/43,380 delivered surveys. Preferences of nonrespondents are unknown. The source also reports higher worry associated with abnormal results, and the pooled association between precounseling and worry was uncertain. The displayed worry denominators differ by analysis; do not aggregate those counts or assume a causal effect of counseling.[^hc-e635]

C295 and C300–C301 are supported by the direct primary HTML. The educational-display study covered 1,012,972 released results, 829,902 viewed results and 205,139 patients who viewed results. Its primary outcome was a message within 24 hours of release among viewed results. The overall unadjusted comparison was 87,038/497,651 before and 57,585/332,251 after implementation (17.5% and 17.3%, P=.22). The adjusted associations varied by test and ordering context. Neither the unadjusted result nor the adjusted strata constitute evidence of a universal workload reduction. One person can have multiple results, and one result can require several professional actions. The study did not evaluate a generative AI explanation service.[^hc-e636]

## Proposed commissioning and workflow specification

Treat language support and result communication as part of the clinical service, not an isolated output-generation product. The following is an original design proposal, requiring local clinical, legal and patient appraisal.

| Stage | Required information | Completion evidence | Failure response |
|---|---|---|---|
| Source authoring | Authoritative result or instructions, intended language, action and owner | Versioned approved source | Resolve clinical ambiguity before generating patient text |
| Translation/explanation | Source version, language, tool configuration, uncertainty, intended audience | Linked draft and required qualified review | Route unresolved or safety-critical content to qualified language and clinical support |
| Delivery | Patient preference, accessible route, appropriate consent/authorization | Evidence of attempted and successful delivery distinguished | Provide accessible alternative; preserve pending obligation |
| Understanding | Opportunity for questions, appropriate explanation and language support | Documented understanding assessment when clinically needed | Re-explain; involve qualified support; do not infer understanding from views |
| Clinical action | Named responsible service, urgency, necessary follow-up | Evidence of actual appropriate action or clinically documented resolution | Escalate unresolved responsibility according to locally approved pathway |

Evaluate at the eligible-document, patient and result levels separately. A dashboard should show missing language preference, unreviewed safety-critical text, unreachable recipients, unanswered questions, unreviewed results, and outstanding clinical obligations. Do not suppress legitimate requests to improve a messaging metric. Evaluate the workload of staff and families and potential displaced care. Compare against a properly resourced conventional service, and specify safety, equity and accessibility stopping conditions before deployment. Review changes in model version, language coverage and source data as distinct configurations.

No universal turnaround interval, legal rule or autonomous delegation authority is asserted. The service must set clinically appropriate time limits locally. Do not withhold access solely to reduce staff workload; applicable legal and institutional requirements govern result release.

## References

[^hc-e527]: Kong M, Fernandez A, Bains J, et al. Evaluation of the accuracy and safety of machine translation of patient-specific discharge instructions: a comparative analysis. BMJ Qual Saf. 2026;35(3):150–158. https://doi.org/10.1136/bmjqs-2024-018384 ; https://pubmed.ncbi.nlm.nih.gov/40633961/ [Source record E527](../../evidence/SOURCES.md#e527).

[^hc-e528]: Martos M, Fields B, Finlayson SG, et al. Accuracy of Artificial Intelligence vs Professionally Translated Discharge Instructions. JAMA Netw Open. 2025;8(9):e2532312. https://doi.org/10.1001/jamanetworkopen.2025.32312 ; https://pubmed.ncbi.nlm.nih.gov/40960827/ [Source record E528](../../evidence/SOURCES.md#e528).

[^hc-e529]: Rodriguez G, Hernández P, Kirwan C, Dunham L, Dutta S. Comparative Evaluation of Machine Translation Accuracy of Emergency Department Discharge Instructions: A Non-Inferiority Study. Acad Emerg Med. 2026;33(4):e70289. https://doi.org/10.1111/acem.70289 ; https://pubmed.ncbi.nlm.nih.gov/41989065/ [Source record E529](../../evidence/SOURCES.md#e529).

[^hc-e635]: Steitz BD, Turer RW, Lin CT, et al. Perspectives of Patients About Immediate Access to Test Results Through an Online Patient Portal. JAMA Netw Open. 2023;6(3):e233572. https://doi.org/10.1001/jamanetworkopen.2023.3572 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC10028486/ [Source record E635](../../evidence/SOURCES.md#e635).

[^hc-e636]: Steitz BD, Guide A, Rodriguez K, et al. Patient-Friendly Test Results and Patient-Initiated Messaging Among Adult Outpatients. JAMA Netw Open. 2025;8(11):e2543879. https://doi.org/10.1001/jamanetworkopen.2025.43879 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12625389/ [Source record E636](../../evidence/SOURCES.md#e636).
