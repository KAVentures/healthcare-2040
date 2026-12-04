# First-contact access and triage: from advice to completed care

Research increment, 4 December 2026. A proposal for independent research and clinical governance; not a triage algorithm, clinical guidance, or authorization to deploy autonomous patient-facing advice.

A health system can offer immediate digital contact without delivering appropriate care. An apparently correct routing suggestion can fail when a receiving service is unavailable, the patient cannot use the route, or important changes in symptoms are not recognized. Conservative routing may reduce some missed urgent opportunities but consume capacity needed by other patients. The relevant endpoint is clinically appropriate completed access, including those who never complete a digital interaction.

Historical symptom-checker audits and reviews report variable agreement; a Finnish validation illustrates why a study-defined safety category must be distinguished from observed harm. An older LLM comparison on actual patient-entered symptoms reported both substantial agreement and unsafe ratings. Telephone triage can change downstream workload in unexpected ways.[^hc-e589][^hc-e590][^hc-e591][^hc-e592][^hc-e593][^hc-e594][^hc-e595] These findings motivate direct comparison of a conventional pathway and a supervised AI increment, not a conclusion that any tool is ready for unrestricted use.

## Package

- [Evidence and extraction](EVIDENCE.md), [claims](extraction.json)
- [Prospective protocol](PROTOCOL.md), [estimands](ESTIMANDS.md), [independent review](REVIEW.md)
- [Operational contract](CONTRACT.md), [patient accessibility](ACCESS.md), [receiving capacity](CAPACITY.md)
- [Implementation roadmap](IMPLEMENTATION.md), [Swedish pilot](SWEDEN_PILOT.md), [economics](ECONOMICS.md)
- [Field records](FIELD_RECORD.md), [worked scenarios](SCENARIOS.md), [model](MODEL.md), [code](model.mjs), [tests](test_model.mjs), [results](summary.json)

Complements [attention budgets](../attention-budget/README.md), [closed-loop handoffs](../closed-loop-handoffs/README.md), [language access](../language-access/README.md), and [lifecycle assurance](../lifecycle-assurance/README.md). Local clinical authority determines escalation, clinical urgency, safety thresholds and access requirements.

## References

[^hc-e589]: Semigran HL, Linder JA, Gidengil C, Mehrotra A. Evaluation of symptom checkers for self diagnosis and triage: audit study. BMJ. 2015;351:h3480. https://doi.org/10.1136/bmj.h3480 ; https://pubmed.ncbi.nlm.nih.gov/26157077/ [Source record E589](../../../evidence/SOURCES.md#e589).

[^hc-e590]: Triage Accuracy of Symptom Checker Apps: 5-Year Follow-up Evaluation. J Med Internet Res. 2022;24:e31810. https://doi.org/10.2196/31810 ; https://pubmed.ncbi.nlm.nih.gov/35536633/ [Source record E590](../../../evidence/SOURCES.md#e590).

[^hc-e591]: Riboli-Sasco E, El-Osta A, Alaa A et al. Triage and Diagnostic Accuracy of Online Symptom Checkers: Systematic Review. J Med Internet Res. 2023;25:e43803. https://doi.org/10.2196/43803 ; https://pubmed.ncbi.nlm.nih.gov/37266983/ [Source record E591](../../../evidence/SOURCES.md#e591).

[^hc-e592]: Liu V, Kaila M, Koskela T. Triage Accuracy and the Safety of User-Initiated Symptom Assessment With an Electronic Symptom Checker in a Real-Life Setting: Instrument Validation Study. JMIR Hum Factors. 2024;11:e55099. https://doi.org/10.2196/55099 ; https://pubmed.ncbi.nlm.nih.gov/39326038/ [Source record E592](../../../evidence/SOURCES.md#e592).

[^hc-e593]: Comparison of Diagnostic and Triage Accuracy of Ada Health and WebMD Symptom Checkers, ChatGPT, and Physicians for Patients in an Emergency Department: Clinical Data Analysis Study. J Med Internet Res. 2023. https://pmc.ncbi.nlm.nih.gov/articles/PMC10582809/ [Source record E593](../../../evidence/SOURCES.md#e593).

[^hc-e594]: Campbell JL, Fletcher E, Britten N et al. Telephone triage for management of same-day consultation requests in general practice (the ESTEEM trial): a cluster-randomised controlled trial and cost-consequence analysis. Lancet. 2014;384:1859–1868. https://doi.org/10.1016/S0140-6736(14)61058-8 ; https://pubmed.ncbi.nlm.nih.gov/25098487/ [Source record E594](../../../evidence/SOURCES.md#e594).

[^hc-e595]: The diagnostic and triage accuracy of digital and online symptom checker tools: a systematic review. npj Digit Med. 2022;5:118. https://doi.org/10.1038/s41746-022-00667-w ; https://pubmed.ncbi.nlm.nih.gov/35977992/ [Source record E595](../../../evidence/SOURCES.md#e595).
