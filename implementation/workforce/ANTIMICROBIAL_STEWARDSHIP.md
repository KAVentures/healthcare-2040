# Antimicrobial stewardship: appropriate treatment, evidence-linked review and follow-through

Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance. 6 December 2026. Proposed evaluation and implementation framework. Not antibiotic prescribing advice, treatment thresholds, a clinical protocol or authorization.

## 1. The opportunity and the correct outcome

A health system should help patients receive timely, appropriate treatment while avoiding unnecessary antimicrobial exposure. A reduction in prescribing is not inherently a clinical improvement; inadequate treatment, delay, inappropriate spectrum and unresolved infection can cause harm. The objective includes both access to needed treatment and avoidance of low-value exposure. This guide concerns accountable decision support rather than automated order changes.

## 2. Evidence from a large stewardship programme

The INSPIRE reports concern risk estimates integrated into computerized order entry, education and feedback, not autonomous prescribing or a trial isolating a general-purpose LLM.

| Report | Hospital programme | Adjusted relative rate of empiric extended-spectrum days |
|---|---|---:|
| Pneumonia, 2024 | 59 hospitals; 44,780 intervention-period admissions | 0.72 (95% CI 0.66–0.78) [^hc-e733] |
| UTI, 2024 | Same 59-hospital programme; 55,412 intervention-period admissions | 0.83 (0.77–0.89) [^hc-e734] |
| Skin/soft tissue, 2025 | 92 hospitals; selected antibiotic spectrum | 0.72 (0.67–0.79) [^hc-e735] |
| Abdominal infection, 2025 | Same 92-hospital programme; 105,004 intervention-period admissions | 0.65 (0.60–0.71) [^hc-e736] |

The reports describe selected noncritically ill hospitalized adults. Baseline and intervention periods differ from a simple parallel patient-randomized comparison; analyses account for clustering. Related reports share hospitals, calendar periods and potentially patients, so their counts cannot be added as independent clinical trials. The spectrum definitions are not interchangeable. None of these prescribing outcomes directly measures a long-term change in antimicrobial resistance.

### Preserve safety uncertainty

The abdominal report is especially instructive. Its length-of-stay analysis met the prespecified noninferiority criterion, while the abstract Results describe time to ICU transfer as indeterminate. The reported ICU-transfer HR is 1.10 (90% CI 0.99–1.23), with margin 1.1. The less cautious overall wording in the paper does not remove this uncertainty. Time to transfer among transferred patients is not equivalent to the incidence of ICU admission or the rate of all adverse outcomes. Evaluate actual patient outcomes and safety denominators independently.[^hc-e736]

A secondary 2026 analysis of 36,861 patients with cancer from all four trials found lower extended-spectrum use with the original intervention and no observed differences in the studied safety measures. It is not a fifth randomized replication or evidence that the intervention is appropriate for every immunocompromised person, critically ill patient or different local population.[^hc-e738]

### Preserve correction history

A 9 November 2026 correction to the SSTI article changes a monitoring numerator to 9,219 and adds figure P values. The correction concerns the same trial, not additional evidence. The corrected full article and supplement still require independent appraisal; no invented correction to the primary effect is made.[^hc-e737]

## 3. Service architecture

| State | Required evidence or accountable role |
|---|---|
| Clinical assessment | Current patient and episode, qualified assessment and urgency, applicable local scope |
| Knowledge and data | Versioned local reference, provenance, coverage, relevant microbiology and clinical context |
| Advisory support | Explicit purpose and uncertainty, proposed rationale, ability to ignore or escalate |
| Clinical decision | Authorized clinician, meaningful patient communication as appropriate, decision and context |
| Delivery | Valid order and evidence of actual execution, not just generated recommendation |
| Reassessment | Accountable review of evolving clinical status and available diagnostic evidence |
| Transition | Receiving clinical team, pending results, appropriate follow-up and documented resolution |

A risk estimate is not a diagnosis or permission to withhold treatment. Ensure that missing microbiology and clinical data remain visible. Use jurisdiction-specific approved knowledge sources and local stewardship policy; do not import historical trial thresholds. Preserve urgent conventional routes and the ability to seek specialist input. Clinical authority cannot be transferred by an alert acknowledgment.

## 4. Comparative evaluation

Compare routine stewardship, optimized conventional stewardship, deterministic/contextual electronic support, and locally authorized predictive or AI-assisted support. Include education, feedback and receiving capacity in all relevant arms, and measure differences in actual exposure. If the intervention bundles multiple elements, describe the effect as bundled.

Prespecify eligible population, indication, assignment unit, reference standard, analysis windows, severity outcomes, missingness and patient-level/cluster structure. Distinguish total antibiotic days, spectrum, appropriateness, escalation, delays, adverse events and clinical outcomes. Measure antimicrobial resistance over an appropriate horizon with a valid denominator and account for changing ascertainment and other interventions. Do not equate absence of documented escalation with successful treatment. Evaluate actual access and underserved populations, including people who might not receive timely initial treatment.

Assess both failure directions: unnecessary treatment and failure to deliver needed treatment. A prespecified safety endpoint must not disappear behind a favorable consumption metric. An absence of significant harm is not an equivalence or noninferiority finding without the appropriate design, margin and analysis.

## 5. Economics and capacity

Fictional example: a service has 2,000 eligible episodes and 6,000 initial antibiotic days, including 1,800 extended-spectrum days. Suppose an intervention reduces the latter to 1,350 with unchanged total days. The result is a 25% relative reduction in the selected exposure and a reduction from 30% to 22.5% of initial days. It does not show fewer antibiotic courses, lower patient harm or a 25% reduction in total spending. If additional review creates a new workload, measure it and include it in the budget.

Collect drug acquisition and administration, clinical review, microbiology testing, pharmacy and specialist time, integration, training, surveillance, patient burden, support and clinical outcomes. Compare the total incremental service with a strengthened conventional alternative. Finance needed access and treatment; do not impose an indiscriminate consumption quota or reward denial of necessary care.

## 6. Proposed acceptance exercises

Twenty prospective scenarios, not tests already passed: incorrect patient identity; wrong encounter; obsolete local reference; unknown resistance data; missing clinical context; severe illness outside scope; unsupported indication; erroneous low-risk estimate; unnecessary warning; warning unseen; inappropriate recommendation accepted; appropriate concern missed; diagnostic result delayed; corrected result overlooked; order not executed; previous execution uncertain; specialist unavailable; patient unable to access explanation; cross-setting handoff failure; system or knowledge version change. Use controlled or silent environments for unsafe scenarios; never introduce erroneous recommendations into live care for testing.

## 7. First-100-days implementation

Days 1–30: observe actual care and stewardship work, access gaps, laboratory turnaround, local authority and service capacity. Days 31–60: agree comparators, licensed knowledge, governance, outcome and safety definitions, review resources and fallback. Days 61–100: exercise authorized technical and workflow configurations, independently review errors and begin clinical evaluation only with proper approval. Months 4–12: reassess appropriate treatment, missed care, adverse outcomes, actual resource use and subgroup uncertainty; retain negative findings and correction history.

By 2040, the aim is continuously improving access to appropriate treatment and reducing unnecessary exposure through reliable information and accountable services, not maximizing automated decisions.

## References

[^hc-e733]: Gohil SK, Septimus E, Kleinman K, et al. Stewardship Prompts to Improve Antibiotic Selection for Pneumonia: The INSPIRE Randomized Clinical Trial. JAMA. 2024;331(23):2007–2017. https://doi.org/10.1001/jama.2024.6248 ; https://pubmed.ncbi.nlm.nih.gov/38639729/. [Canonical E733](../../evidence/SOURCES.md#e733). Direct PubMed primary abstract, figures and disclosures checked 2026-12-06. Cluster-randomized 59 hospitals, non-ICU adult population, bundle of order-entry risk prompts, education and feedback, distinct baseline and intervention periods. Contemporaneous UTI trial used same hospital network and periods. Process outcome, not resistance or clinical safety equivalence.

[^hc-e734]: Gohil SK, Septimus E, Kleinman K, et al. Stewardship Prompts to Improve Antibiotic Selection for Urinary Tract Infection: The INSPIRE Randomized Clinical Trial. JAMA. 2024;331(23):2018–2028. https://doi.org/10.1001/jama.2024.6259 ; https://pubmed.ncbi.nlm.nih.gov/38639723/. [Canonical E734](../../evidence/SOURCES.md#e734). Direct PubMed abstract, figure descriptions and disclosures checked 2026-12-06. Contemporaneous pneumonia trial in same 59 hospitals; no simple pooling or independent-cluster assumption. Bundled risk-based decision support, not general-purpose LLM or autonomous antibiotic selection.

[^hc-e735]: Gohil SK, Septimus E, Kleinman K, et al. Improving Empiric Antibiotic Selection for Patients Hospitalized With Skin and Soft Tissue Infection: The INSPIRE 3 Skin and Soft Tissue Randomized Clinical Trial. JAMA Intern Med. 2025;185(6):680–691. https://doi.org/10.1001/jamainternmed.2025.0887 ; https://pubmed.ncbi.nlm.nih.gov/40208610/. [Canonical E735](../../evidence/SOURCES.md#e735). Indexed primary PubMed abstract, PMC and publisher text plus direct correction notice checked 2026-12-06; direct primary PubMed/publisher blocked. Correction E737 changes monitoring numerator and figure P values. Noncritically ill adults, same 92-hospital programme and periods as abdominal report. Exact corrected full article not independently appraised.

[^hc-e736]: Gohil SK, Septimus E, Kleinman K, et al. Improving Empiric Antibiotic Selection for Patients Hospitalized With Abdominal Infection: The INSPIRE 4 Cluster Randomized Clinical Trial. JAMA Surg. 2025;160(7):733–743. https://doi.org/10.1001/jamasurg.2025.1108 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11986832/. [Canonical E736](../../evidence/SOURCES.md#e736). Direct primary PMC HTML, abstract, Methods, Results, Table notes and Discussion checked 2026-12-06. Same 92-hospital programme and periods as SSTI report. Length-of-stay noninferiority reported, ICU-transfer timing indeterminate in abstract Results despite broader wording elsewhere. No proof of overall safety or resistance reduction.

[^hc-e737]: Errors in Text and Figure 3. JAMA Intern Med. Published online November 9, 2026. https://doi.org/10.1001/jamainternmed.2026.6272 ; https://pubmed.ncbi.nlm.nih.gov/43002410/. [Canonical E737](../../evidence/SOURCES.md#e737). Direct JAMA correction HTML and PubMed indexed metadata checked 2026-12-06. Correction to E735 only: corrected monitoring numerator to 9219 for 31.4%, and added P values to Figure 3 panels. Not independent efficacy evidence. Full corrected report review pending.

[^hc-e738]: Improving Empiric Antibiotic Selection for Patients With Cancer Hospitalized With Infection: Secondary Analysis of the INSPIRE Cluster Randomized Trials. JAMA Netw Open. 2026. https://doi.org/10.1001/jamanetworkopen.2026.16611 ; https://pubmed.ncbi.nlm.nih.gov/42268612/. [Canonical E738](../../evidence/SOURCES.md#e738). Direct PubMed primary abstract, figure description, trial registrations and disclosures checked 2026-12-06. Secondary analysis of the four preceding trial populations, not independent replication. Selected noncritically ill adults with cancer; cannot generalize to critical illness, neutropenia or all immunocompromised patients.
