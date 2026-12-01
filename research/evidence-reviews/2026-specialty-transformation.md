# Specialty transformation: clinical capability and service design — review 12

30 November 2026. Targeted discovery and limited extraction, not a systematic review, formal appraisal, or clinical recommendation. AI-assisted research draft.

## Thesis

The most plausible route to AI-native medicine is not a single general-purpose physician replacement. It is the progressive redesign of particular clinical tasks and pathways, making full use of increasingly capable models and purpose-built systems, then testing where capabilities can be combined. Evidence already includes diagnostic accuracy studies, randomized workflow evaluations and selected patient-relevant outcomes. These support more ambitious service designs than passive note-writing alone, but evidence is uneven across specialties.

A specialty is not a risk category. Reading an image, obtaining it, communicating a finding, selecting treatment, scheduling a procedure and performing it have different inputs, consequences and resource constraints. The task is the unit of evidence and authority; the pathway is the unit of benefit. Neither a very strong benchmark nor one successful trial authorizes unrelated uses.

## Imaging and pathology

The Swedish MASAI programme already appears in the shared register. Its interval-cancer publication is particularly important because it moves beyond reading workload and screen-detected cancer counts. Do not mix different MASAI reports as independent trials.

A separate 2026 paired mammography/digital tomosynthesis evaluation (E186) reported a 63.6% lower reader workload in its partially automated strategy and a relative cancer-detection increase of 15.2% (95% CI 6.6–24.4%). Recall was higher by 14.8% (95% CI 9.0–20.6%), and recall noninferiority was not met. The indexed publisher record provides these findings; direct full-text access was blocked. The paired design, device, screening programme, decision thresholds and patient population matter. A reduction in reader workload is not the same as a reduction in total radiology cost, and increased recall can create additional diagnostic work and distress. [^hc-e186]

The Articulate Pro prospective multicentre pathology evaluation (E193) reports that a staged second-read workflow prompted changes to initial diagnosis or grade group in 21/386 cases (5.4%), with five (1.3%) judged potentially relevant to management. The study is not randomized and these are changed decisions, not proven improvements in treatment or survival. CONFIDENT P (E194) asks a different question about immunohistochemistry use and diagnostic safety. Extract discordance, independent reference, workflow time and downstream outcomes separately. [^hc-e193][^hc-e194]

The opportunity is to design specialist reading and verification around actual strengths: image acquisition and quality control, uncertainty-aware reading, second assessment, discordance adjudication and appropriate follow-up. Compare independent parallel reading with sequential review; a reviewer exposed to an AI finding may not be independent.

## Cardiology and acute care

A pragmatic randomized ECG-alert study (E187) included 15,965 patients and 39 physicians. Its intervention linked a defined predictive tool to clinician response. This is stronger evidence about an actual workflow than a static ECG classification benchmark. ARISE (E188) studied a different ECG use and did not report a significant all-cause mortality difference. Do not generalize across endpoints or alert designs. [^hc-e187][^hc-e188]

The adult intensive-care RCT review E199 reports that most studies did not show consistent clinical outcome effects, while two reported mortality reductions. It includes heterogeneous AI and computerized decision support systems. Prospective emergency-department LLM work E200 explicitly cautions against treating its findings as sufficient for clinical deployment. The central question is whether a correct signal reliably produces an appropriate and timely action, without displacing other necessary care. [^hc-e199][^hc-e200]

## Obstetrics and access to diagnostic expertise

Stringer et al. (E191, Table 2) evaluated 400 pregnant participants at sites in Zambia and North Carolina; 399 had paired results in the primary window. At 14–27 weeks, the AI-assisted novice acquisition/interpretation pathway had mean absolute gestational-age error of 3.19 days, versus 3.03 for conventional expert biometry, a difference of 0.16 days (95% CI −0.14 to 0.45), meeting the predefined equivalence margin for that study. The enrolled pregnancies were selected, and the task was gestational-age estimation, not full fetal anatomical examination. Later windows, participant characteristics, unavailable results and site differences require attention. E192 investigates generalization. [^hc-e191][^hc-e192]

The implication is unusually important for the blueprint: a low-cost instrument combined with intelligence can potentially make a specific diagnostic capability available where an expert operator or high-end machine is scarce. Validate the entire acquisition, interpretation, referral and follow-up pathway. Do not describe the result as universal sonographer equivalence or maternal outcome evidence.

## Psychiatry and mental health

The 2025 Therabot randomized trial E189 assigned 210 adults with clinically significant symptoms or high risk of specified conditions to a four-week intervention or waitlist. For the depression symptom subgroup, reported mean changes at four weeks were −6.13 versus −2.63. Follow-up was eight weeks. The intervention is a particular expert-fine-tuned system, not a general chatbot. A waitlist comparison cannot establish equivalence to psychotherapy or sustained clinical benefit; assessment of adverse events, monitoring, exclusions, and active comparators is essential. E190, a newer review of generative behavioral interventions, identifies substantial methodological limitations. [^hc-e189][^hc-e190]

These findings justify research into scalable evidence-based support, not replacement of mental health services. High-risk symptoms, crisis, medication and diagnostic decisions require appropriate human pathways and independent evidence. Do not assume people will choose, trust or benefit from automated interactions equally.

## Oncology, dermatology and surgery

E197 describes a modular hematological decision support agent grounded in guidelines and more than 2,000 prior tumor-board cases. This is a relevant example of combining retrieval, structured context and specialized reasoning. It does not by itself establish appropriate treatment, prospective patient outcomes, or transportability to other malignancies. Evaluate source versioning, mutation and staging interpretation, clinical trial availability, and the difference between plausible and actually feasible choices. [^hc-e197]

Prospective melanoma diagnostic review E195 reports promising performance relative to dermatologists. E196 identifies reduced performance in darker skin tones and nonspecialist settings. Acquisition conditions, skin characteristics, lesion selection and reference verification matter. A smartphone image does not represent every skin disease or an adequate examination. Track false reassurance, unnecessary biopsy, referral and treatment completion. [^hc-e195][^hc-e196]

Intraoperative visual guidance is another distinct class. E198 evaluates an anatomical navigation adjunct in a multicentre randomized trial. Process, operator recognition and patient outcomes are different endpoints; full extraction is outstanding. Do not extrapolate to independent surgical execution. [^hc-e198]

## Pediatrics, rehabilitation and pharmacy

E201 is an observational pediatric ED triage comparison; not an authorization for autonomous triage. Children are not smaller adults for purposes of evidence, development, vital signs, safeguarding or communication. Pediatric-specific validation and meaningful patient and caregiver outcomes are necessary. [^hc-e201]

E202 studied AI-driven cognitive telerehabilitation in 63 stroke participants; its indexed abstract describes a noninferiority trial. E205 concerns telerehabilitation more generally and reports very-low-certainty motor and daily-living outcome evidence. Compare equivalent treatment intensity and access, not an enhanced remote intervention against an under-resourced comparator. Assess falls, fatigue, disability access, adherence and physical support. [^hc-e202][^hc-e205]

Pharmacy order verification simulation E203 and recent EHR-alert trial E204 illustrate that review architecture, workload and actual response matter. In E204, a pharmacist referral was requested through the alert on 14 of 385 occasions in the arm offering that link. This is one implementation measure, not a claim that pharmacist involvement lacks benefit. Medication authority and actual harm need separate evaluation. [^hc-e203][^hc-e204]

## Conclusion

The evidence supports an ambitious, heterogeneous transition. Some image tasks have stronger prospective foundations than open-ended clinical agents. Some narrow physical-acquisition tools can democratize expertise; some coordination interventions may yield little if downstream capacity is absent. New clinical capability should be tested promptly against the best feasible workflow, including more ambitious architectures where appropriate. Safety engineering is a mechanism for accelerating useful delegation, not an assumption that all future risks will vanish.

## Search and limitations

Targeted web discovery on 30 November 2026 covered mammography, ECG, mental health, gestational-age ultrasound, pathology, melanoma, oncology agents, surgery, ICU, emergency medicine, pediatrics, rehabilitation and pharmacy. E191 full article and E189 primary abstract were opened. Several publisher pages were blocked; E186, E193 and E197 rely on indexed primary records. Other sources were consulted as indexed abstracts or article excerpts. No comprehensive search, duplicate-cohort adjudication, independent appraisal, systematic synthesis or new empirical analysis. Exact evidence IDs should be reviewed against existing records, including overlapping trials. See E186–E205. [^hc-e186][^hc-e187][^hc-e188][^hc-e189][^hc-e190][^hc-e191][^hc-e192][^hc-e193][^hc-e194][^hc-e195][^hc-e196][^hc-e197][^hc-e198][^hc-e199][^hc-e200][^hc-e201][^hc-e202][^hc-e203][^hc-e204][^hc-e205]

## References

Source identities are reproduced from the canonical evidence register. Existing access and appraisal limitations are unchanged; this structural migration is not a new appraisal or a complete audit of uncited prose.

[^hc-e186]: AI-based triage and decision support in mammography and digital tomosynthesis for breast cancer screening: a paired, noninferiority trial (2026). https://doi.org/10.1038/s41591-026-04277-x [Source record E186](../../evidence/SOURCES.md#e186).

[^hc-e187]: AI-enabled electrocardiography alert intervention and all-cause mortality: a pragmatic randomized clinical trial (2024). https://pubmed.ncbi.nlm.nih.gov/38684860/ [Source record E187](../../evidence/SOURCES.md#e187).

[^hc-e188]: Artificial Intelligence-Powered Rapid Identification of ST-Elevation Myocardial Infarction via Electrocardiogram (ARISE): A Pragmatic Randomized Controlled Trial. https://pubmed.ncbi.nlm.nih.gov/42932488/ [Source record E188](../../evidence/SOURCES.md#e188).

[^hc-e189]: Heinz et al. Randomized Trial of a Generative AI Chatbot for Mental Health Treatment (2025). https://doi.org/10.1056/AIoa2400802 [Source record E189](../../evidence/SOURCES.md#e189).

[^hc-e190]: Effectiveness of Generative AI–Based Interventions in Behavioral Medicine: Systematic Review and Meta-Analysis of Randomized Controlled Trials (2026). https://www.jmir.org/2026/1/e108789/ [Source record E190](../../evidence/SOURCES.md#e190).

[^hc-e191]: Stringer et al. Diagnostic Accuracy of an Integrated AI Tool to Estimate Gestational Age From Blind Ultrasound Sweeps (2024). https://doi.org/10.1001/jama.2024.10770 [Source record E191](../../evidence/SOURCES.md#e191).

[^hc-e192]: Generalization of AI-Based Gestational Age Assessment Using Blind Sweep Ultrasonography (2026). https://pubmed.ncbi.nlm.nih.gov/42424080/ [Source record E192](../../evidence/SOURCES.md#e192).

[^hc-e193]: An evaluation of artificial intelligence assisted prostate biopsy reporting in the Articulate Pro study (2026). https://doi.org/10.1038/s41746-026-02592-8 [Source record E193](../../evidence/SOURCES.md#e193).

[^hc-e194]: Prospective Clinical Implementation of Paige Prostate Detect Artificial Intelligence Assistance in the Detection of Prostate Cancer in Prostate Biopsies: CONFIDENT P Trial (2025). https://doi.org/10.1200/CCI-24-00193 [Source record E194](../../evidence/SOURCES.md#e194).

[^hc-e195]: Prospective Evidence on Artificial Intelligence-Assisted Melanoma Diagnostics: A Systematic Review and Meta-Analysis (2026). https://pubmed.ncbi.nlm.nih.gov/41879756/ [Source record E195](../../evidence/SOURCES.md#e195).

[^hc-e196]: Equity and Generalizability of Artificial Intelligence for Skin-Lesion Diagnosis Using Clinical, Dermoscopic, and Smartphone Images: A Systematic Review and Meta-Analysis (2025). https://pubmed.ncbi.nlm.nih.gov/41470188/ [Source record E196](../../evidence/SOURCES.md#e196).

[^hc-e197]: Clinical decision support in hematological malignancies using a case-grounded AI agent (2026). https://doi.org/10.1038/s41591-026-04494-4 [Source record E197](../../evidence/SOURCES.md#e197).

[^hc-e198]: A multicentre randomized controlled trial exploring the clinical usefulness of the intraoperative use of an artificial intelligence–based anatomical navigation system (2025). https://doi.org/10.1093/bjs/znaf121 [Source record E198](../../evidence/SOURCES.md#e198).

[^hc-e199]: Artificial intelligence and computerized decision support in adult intensive care: A systematic review of randomized controlled trials (2026). https://pubmed.ncbi.nlm.nih.gov/42048766/ [Source record E199](../../evidence/SOURCES.md#e199).

[^hc-e200]: Prospective evaluation of a large language model clinical decision support system in the emergency department (2026). https://pubmed.ncbi.nlm.nih.gov/42618632/ [Source record E200](../../evidence/SOURCES.md#e200).

[^hc-e201]: Comparison of the performance of ChatGPT Plus, Gemini Pro, and experienced nurses in pediatric emergency triage using physician reference assessment: A prospective observational study (2026). https://pubmed.ncbi.nlm.nih.gov/42269186/ [Source record E201](../../evidence/SOURCES.md#e201).

[^hc-e202]: AI-driven cognitive telerehabilitation for stroke: a randomized controlled trial (2025). https://pubmed.ncbi.nlm.nih.gov/40895105/ [Source record E202](../../evidence/SOURCES.md#e202).

[^hc-e203]: Impact of AI assistance on pharmacist and pharmacy trainee accuracy and automation bias during medication order verification: A randomized simulation trial (2026). https://doi.org/10.1093/ajhp/zxag259 [Source record E203](../../evidence/SOURCES.md#e203).

[^hc-e204]: Use of Synchronous, Interruptive Electronic Health Record–Embedded Medication Alerts to Improve Evidence-Based Medication Prescribing: Randomized Comparative Effectiveness Trial of Two Prescriber Alerts (2026). https://www.jmir.org/2026/1/e101057/ [Source record E204](../../evidence/SOURCES.md#e204).

[^hc-e205]: Effectiveness of Telerehabilitation Versus Conventional Rehabilitation on Motor Function and Activities of Daily Living After Stroke: A Systematic Review of Randomized Controlled Trials (2026). https://pubmed.ncbi.nlm.nih.gov/42610950/ [Source record E205](../../evidence/SOURCES.md#e205).
