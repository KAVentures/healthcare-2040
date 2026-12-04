# Targeted evidence review: first-contact triage and access

4 December 2026. Searches covered symptom-checker triage accuracy, historical standardized cases, follow-up vignette evaluation, systematic reviews, Finnish Omaolo real-world validation, patient-entered ED data with older LLM versions, and the ESTEEM randomized trial. Indexed primary records, publisher results and accessible PMC full text were examined. The direct PubMed opening of the earlier ED observational study returned only a challenge/limited page; no numerical claim from that report is added. This is not a systematic review or independent appraisal.

| Claim | Design | Finding | Limitation |
|---|---|---|---|
| C284 | vignette audit | Across 532 vignette-tool triage evaluations, appropriate triage advice was reported in 57% (95% CI 52–61%); the reported proportions for emergent, non-emergent and self-care cases were 80%, 55% and 33%.[^hc-e589] | Evaluations are not unique patients; vignette distribution artificial; no clinical outcomes. |
| C285 | follow-up vignette audit | Using the same 45 vignettes, 22 tools evaluated in 2020 had median triage accuracy 55.8% (IQR 15.1%) compared with the 2015 index study's median 59.1% (IQR 15.5%).[^hc-e590] | Median across tools differs from E589 pooled evaluation percentage; tool composition and versions changed; related vignette family. |
| C286 | systematic review | A systematic review included 14 studies; nine of 13 studies assessing triage were described as suboptimal overall, and every included study had at least one unclear risk-of-bias domain.[^hc-e591] | Study counts, not patient risks or pooled accuracy; heterogeneous reference standards and overlapping reports. |
| C287 | real-world instrument validation | In 877 Finnish walk-in primary-care assessments, exact agreement with nurse triage was 471/877 (53.7%); the study-defined safe category included 856/877 (97.6%). Exact agreement among nurse-urgent cases was 244/344 (70.9%).[^hc-e592] | Safe definition permits up to one urgency level below nurse assessment; not an observed no-harm rate; already presenting patients, not home self-triage. |
| C288 | instrument validation | The Omaolo study identified 21 critical assessments for further review; its authors reported no indication of compromised patient safety on that review.[^hc-e592] | Review group included tool developers; no age/sex data collected; no independent prospective patient-harm comparison. |
| C289 | retrospective clinical data analysis | On 37 reused ED patient-input cases, triage agreement with at least two of three physician reviewers was 23/37 Ada, 22/37 ChatGPT 3.5, 28/37 ChatGPT 4.0, and 26/37 WebMD; ratings of unsafe triage were respectively 5, 15, 8 and 7.[^hc-e593] | Not actual care outcomes, independent sample or current model performance; 37 selected cases. |
| C290 | cluster randomized trial | In the ESTEEM cluster trial, 42 practices enrolled 20,990 patients and 16,211 provided primary outcome data. GP telephone triage increased 28-day contacts versus usual care (rate ratio 1.33, 95% CI 1.30–1.36), as did nurse triage (1.48, 1.44–1.52).[^hc-e594] | Non-AI intervention; contacts are not total minutes or clinical harm; 23% missing primary data. |
| C291 | systematic review | Ten studies met inclusion criteria; six assessed triage accuracy and reported a range of approximately 49–90% across study estimates.[^hc-e595] | Not pooled estimate or current performance; half of included studies used real patients; overlap with E591 unresolved. |

## Distinct evidence families

E589 and E590 reuse the same 45 standardized cases. Their summary metrics differ: a pooled evaluation percentage and a median of tool accuracies. Do not compare them as identical estimands or count both as independent patient cohorts. The studies are historical, not benchmarks for current tools.[^hc-e589][^hc-e590]

E591 and E595 overlap in time and scope; the selected reviews report heterogeneous studies and reference methods. Do not pool ranges, study counts or individual reports without mapping inclusion and outcome definitions.[^hc-e591][^hc-e595]

The Finnish study compared Omaolo with nurses after patients arrived at walk-in centers. Its safety criterion allowed a one-level lower urgency recommendation; the critical-case review involved developers. No age or sex data were collected, and observed outcomes after autonomous home use were not measured. The 97.6% result cannot be called a 97.6% chance of safe care. Exact agreement, urgency-specific agreement, potential critical cases and actual outcomes are different quantities.[^hc-e592]

The ED LLM comparison analyzed previously collected patient-entered data, with only 37 cases suitable for triage. Agreement and unsafe ratings were not complements because a separate too-cautious category existed. The same cases were used across tools; no clinical action was taken on the tested responses as part of this comparison. Historical version comparisons must not be generalized to current models. Inspect the paired analysis before reproducing significance claims; none is extracted here.[^hc-e593]

ESTEEM tested non-AI telephone triage and measured contacts over 28 days, not isolated digital intake time. The increased contacts motivate a whole-pathway workload endpoint; they do not prove increased clinician minutes or poorer outcomes.[^hc-e594]

## Independent appraisal queue

Retrieve complete primary reports and supplements, verify authors and bibliographic details for title-only records, map the 2015/2020 vignette family, review overlap across systematic reviews and the previous ED source dataset, inspect reference-label reliability, missingness and selection, and independently assess conflict of interest. Review intervention fidelity, clustering, patient outcomes and contact-cost definitions in ESTEEM. Search separately for current, prospective patient-facing AI versus optimized conventional access, including unsuccessful trials and independent follow-up. Do not assign a pooled effect, outcome certainty grade, or deployment recommendation based on this targeted increment.

## References

[^hc-e589]: Semigran HL, Linder JA, Gidengil C, Mehrotra A. Evaluation of symptom checkers for self diagnosis and triage: audit study. BMJ. 2015;351:h3480. https://doi.org/10.1136/bmj.h3480 ; https://pubmed.ncbi.nlm.nih.gov/26157077/ [Source record E589](../../../evidence/SOURCES.md#e589).

[^hc-e590]: Triage Accuracy of Symptom Checker Apps: 5-Year Follow-up Evaluation. J Med Internet Res. 2022;24:e31810. https://doi.org/10.2196/31810 ; https://pubmed.ncbi.nlm.nih.gov/35536633/ [Source record E590](../../../evidence/SOURCES.md#e590).

[^hc-e591]: Riboli-Sasco E, El-Osta A, Alaa A et al. Triage and Diagnostic Accuracy of Online Symptom Checkers: Systematic Review. J Med Internet Res. 2023;25:e43803. https://doi.org/10.2196/43803 ; https://pubmed.ncbi.nlm.nih.gov/37266983/ [Source record E591](../../../evidence/SOURCES.md#e591).

[^hc-e592]: Liu V, Kaila M, Koskela T. Triage Accuracy and the Safety of User-Initiated Symptom Assessment With an Electronic Symptom Checker in a Real-Life Setting: Instrument Validation Study. JMIR Hum Factors. 2024;11:e55099. https://doi.org/10.2196/55099 ; https://pubmed.ncbi.nlm.nih.gov/39326038/ [Source record E592](../../../evidence/SOURCES.md#e592).

[^hc-e593]: Comparison of Diagnostic and Triage Accuracy of Ada Health and WebMD Symptom Checkers, ChatGPT, and Physicians for Patients in an Emergency Department: Clinical Data Analysis Study. J Med Internet Res. 2023. https://pmc.ncbi.nlm.nih.gov/articles/PMC10582809/ [Source record E593](../../../evidence/SOURCES.md#e593).

[^hc-e594]: Campbell JL, Fletcher E, Britten N et al. Telephone triage for management of same-day consultation requests in general practice (the ESTEEM trial): a cluster-randomised controlled trial and cost-consequence analysis. Lancet. 2014;384:1859–1868. https://doi.org/10.1016/S0140-6736(14)61058-8 ; https://pubmed.ncbi.nlm.nih.gov/25098487/ [Source record E594](../../../evidence/SOURCES.md#e594).

[^hc-e595]: The diagnostic and triage accuracy of digital and online symptom checker tools: a systematic review. npj Digit Med. 2022;5:118. https://doi.org/10.1038/s41746-022-00667-w ; https://pubmed.ncbi.nlm.nih.gov/35977992/ [Source record E595](../../../evidence/SOURCES.md#e595).
