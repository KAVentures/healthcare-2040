# Targeted evidence recheck

Search date: 4 December 2026. Searches: hospital adverse event patient interview compared with record review; Swedish Global Trigger Tool voluntary reports; comparative systematic review of incident reporting; randomized patient-feedback PRASE; automated trigger tools and predictive values; 2026 LLM clinical chart safety-event detection. Sources accessed via PubMed-indexed records, publisher HTML and abstracts. Included directly relevant comparator or surveillance-method studies and selected syntheses; excluded unverified numerical claims and marketing. This is not a systematic review, comprehensive search or independent appraisal.

| Claim | Design | Finding | Limitation |
|---|---|---|---|
| C259 | comparative random-sample survey | Among 998 hospitalized adults who could be interviewed, physician-reviewed interviews identified at least one adverse event in 23% of patients, compared with 11% by medical record review; agreement for any event was κ=0.20 (95% CI 0.03–0.27).[^hc-e560] | Selection and 6–12 month interview delay; neither source a gold standard; rounded patient proportions. |
| C260 | comparative random-sample survey | Record review identified 11 serious preventable events, and interviews identified 21 additional serious preventable events not in the medical record (12 before discharge and nine after discharge).[^hc-e560] | Events not necessarily unique patients; additional detections do not establish completeness. |
| C261 | retrospective record review | Among 960 sampled records, 271 adverse events were found by the Global Trigger Tool (33.2 per 1,000 patient-days); 20.5% of patients had an event, and 6.3% of the detected events appeared in voluntary reporting.[^hc-e561] | Different denominators; single historical site; overlap conditional on trigger-tool detection; not a current Swedish national rate. |
| C262 | systematic review | Across 14 comparative studies and 22,589 reviewed records, 7,166 events were found using the Global Trigger Tool. The mean study-level proportion also captured by incident reporting was 7.0% (range 0–37.4%; median 3.9%); 12 of 14 studies had overlap below 10%.[^hc-e562] | Study-average not patient-weighted pooled sensitivity; overlap with E561 unresolved; reference method incomplete. |
| C263 | cluster randomized trial | In the PRASE trial, 33 wards across five hospitals were randomized; the adjusted ward-level harm-free-care difference at 12 months was −0.03 percentage points (95% CI −3.59 to 3.53; P=0.99).[^hc-e563] | Poor action-plan implementation; no significant primary effect; not proof of equivalence or AI effectiveness. |
| C264 | cluster randomized trial | Patient participation in PRASE was 86%, and ward uptake and retention were 100%; no significant intervention effect on measured outcomes was reported at six or 12 months.[^hc-e563] | Participation does not prove prevention; adherence and endpoint sensitivity limitations; same trial family. |
| C265 | systematic review | A review of 11 automated trigger-tool studies found median reported trigger positive predictive value of 40%, with range 0–100%; only two studies evaluated diagnostic test accuracy.[^hc-e564] | Heterogeneity and incomplete reporting; trigger-level PPV is not patient-level sensitivity; no LLM-specific inference. |
| C266 | systematic review | A 2025 review included 100 studies in 37 countries, 34 reporting predictive values; for the Global Trigger Tool the reported arithmetic averages included sensitivity 86.6% and specificity 68.2%.[^hc-e565] | Unweighted study averages; different samples, outcome definitions and reference methods; no local predictive values or direct AI effects. |
| C267 | retrospective validation | In the 300-chart pediatric EMS evaluation, the SAFE-AI framework achieved reported accuracy of 97.9% for epinephrine overdose detection and 91.6% for administration-delay detection against expert labels.[^hc-e566] | Specialized two-event evaluation; accuracy not sensitivity, PPV, prevention or general safety; no prospective outcomes; preprint related. |

## Evidence interpretation and counterevidence

The interviews and record reviews in E560 were reviewed by physicians and showed limited agreement. Their difference identifies complementary detection possibilities, not a definitive total number of harms.[^hc-e560] E561 reports a historical Swedish single-site sample, distinguishing event counts, patient proportions and patient-day rates. Its 6.3% overlap refers to trigger-tool events, not sensitivity against an independently complete truth set.[^hc-e561] E562 likewise reports directional overlap. Do not combine 7,166 events with the E561 counts; the review may include related studies and has heterogeneous definitions and ascertainment.[^hc-e562]

The PRASE randomized trial reports participation and retention but no significant effect on measured outcomes at either time point. The ward-level harm-free-care interval includes meaningful benefit and harm; it is not an equivalence finding. Poor implementation of action plans is an important limitation and does not justify a causal claim from more compliant wards alone.[^hc-e563]

The automated trigger-tool review found markedly variable predictive values and limited diagnostic-accuracy designs. The later review averaged reported study values arithmetically. It is not valid to combine these averages into a confusion matrix or apply the average specificity to a new hospital's population without local evidence.[^hc-e564][^hc-e565]

The SAFE-AI publication reports specialized EMS chart classification with clinician-defined rules and LLM extraction. It studied two narrowly defined adverse safety events, with expert reference labels and historical chart material. The reported accuracy values do not identify all false negative and false positive rates or establish that a real-time workflow improves patient outcomes. The preprint and journal article should not be counted independently.[^hc-e566]

## Independent review queue

1. Retrieve full texts and supplements, recording access failures, exact study populations, definitions, selection and missingness.
2. Map E561 against E562's included-study list; map E564 and E565 overlap before any synthesis.
3. Independently appraise E560's interview eligibility, recall, adjudicator agreement and sample representativeness.
4. Appraise E563's allocation, outcome measurement, fidelity, ward contamination, and prespecified analysis. Preserve null results.
5. Extract study-level diagnostic estimates and denominators from E564/E565 rather than treating arithmetic averages as universal test performance.
6. Reconcile SAFE-AI preprint and published versions, inspect selection, reference adjudication, confusion matrices, event prevalence, comparison methods, model versions and conflicts. Seek external prospective validation.
7. Search for direct AI-assisted surveillance comparisons with independently measured harms, timeliness, workload and implemented prevention, including negative findings. No outcome-specific certainty grade or causal patient benefit assigned here.

## References

[^hc-e560]: Weissman JS, Schneider EC, Weingart SN et al. Comparing patient-reported hospital adverse events with medical record review: do patients know something that hospitals do not? Ann Intern Med. 2008;149:100–108. https://doi.org/10.7326/0003-4819-149-2-200807150-00006 ; https://pubmed.ncbi.nlm.nih.gov/18626049/ [Source record E560](../../../evidence/SOURCES.md#e560).

[^hc-e561]: Rutberg H, Borgstedt Risberg M, Sjödahl R, Nordqvist P, Valter L, Nilsson L. Characterisations of adverse events detected in a university hospital: a 4-year study using the Global Trigger Tool method. BMJ Open. 2014;4:e004879. https://doi.org/10.1136/bmjopen-2014-004879 ; https://pubmed.ncbi.nlm.nih.gov/24871538/ [Source record E561](../../../evidence/SOURCES.md#e561).

[^hc-e562]: Hibbert PD, Molloy CJ, Schultz TJ, Carson-Stevens A, Braithwaite J. Comparing rates of adverse events detected in incident reporting and the Global Trigger Tool: a systematic review. Int J Qual Health Care. 2023;35:mzad056. https://doi.org/10.1093/intqhc/mzad056 ; https://pubmed.ncbi.nlm.nih.gov/37440353/ [Source record E562](../../../evidence/SOURCES.md#e562).

[^hc-e563]: Lawton R, O'Hara JK, Sheard L et al. Can patient involvement improve patient safety? A cluster randomised control trial of the Patient Reporting and Action for a Safe Environment (PRASE) intervention. BMJ Qual Saf. 2017;26:622–631. https://doi.org/10.1136/bmjqs-2016-005570 ; https://pubmed.ncbi.nlm.nih.gov/28159854/ [Source record E563](../../../evidence/SOURCES.md#e563).

[^hc-e564]: Musy SN, Ausserhofer D, Schwendimann R, Rothen HU, Jeitziner MM, Rutjes AWS, Simon M. Trigger Tool–Based Automated Adverse Event Detection in Electronic Health Records: Systematic Review. J Med Internet Res. 2018;20:e198. https://doi.org/10.2196/jmir.9901 ; https://pubmed.ncbi.nlm.nih.gov/29848467/ [Source record E564](../../../evidence/SOURCES.md#e564).

[^hc-e565]: Gutiérrez-Mendoza LM, Manias E, Nicholson P. Predictive values of trigger tools for identifying adverse events in hospitalized patients using a medical record review: a systematic review. Int J Qual Health Care. 2025;37:mzaf119. https://doi.org/10.1093/intqhc/mzaf119 ; https://pubmed.ncbi.nlm.nih.gov/41206520/ [Source record E565](../../../evidence/SOURCES.md#e565).

[^hc-e566]: Trujillo D, Wang D, Bahr N, Yi-Jin Hsieh T, Cho B, Meckler G et al. A medically grounded LLM agent–based tool to detect patient safety events in medical records. PLOS Digit Health. 2026;5:e0001174. https://doi.org/10.1371/journal.pdig.0001174 ; https://pubmed.ncbi.nlm.nih.gov/42752617/ [Source record E566](../../../evidence/SOURCES.md#e566).
