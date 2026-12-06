# Dermatology: accessible assessment, accountable triage and equitable diagnosis

Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance. 6 December 2026. Proposed implementation and evaluation guide. Not individual medical advice, a diagnostic rule, authorization to discharge patients, or clinical approval.

## 1. Evidence in context

The objective is timely, appropriate skin care, not maximum automated discharge. Imaging may help a service prioritize assessments and direct specialist capacity, but a classification and a completed care episode are different outcomes.

The Swedish multicentre prospective study evaluated a smartphone-operated dermoscopic tool on 253 selected lesions in 228 patients from 36 primary-care centres. Twenty-one lesions were melanomas. Reported AUROC was 0.960 (95% CI 0.928–0.980); the abstract gives maximum sensitivity 95.2% and specificity 84.5%. All lesions proceeded to standard investigation irrespective of the app result. One author disclosed cofounding the evaluated tool. This is relevant evidence for primary-care assistance but does not demonstrate that omitting referral or investigation is safe.[^hc-e720]

The 2026 AI-SCSS article (December issue, first published August 27) assessed referred lesions with retrospective, blinded DermDx classification and one-year notes review. It reports high combined malignant/premalignant sensitivity, but the selected population, image exclusions, reference process, single centre, and disclosed manufacturer interests require independent appraisal.[^hc-e719]

### Reconcile the classification denominator

| Reference category | High risk | Low risk | Total |
|---|---:|---:|---:|
| Malignant or premalignant | 558 | 11 | 569 |
| Benign | 193 | 262 | 455 |
| Total | 751 | 273 | 1,024 |

The table reconstructs the published abstract counts: sensitivity 558/569 = 98.1%, specificity 262/455 = 57.6%, low-risk fraction 273/1024 = 26.7%. Eleven of 273 low-risk lesions (4.0%) were in the combined target category. Separately, two of 298 malignant lesions were missed by AI, compared with five by dermatologists; the reported P value of 0.25 is not evidence of equivalence. The study's 26.7% proposed consultation reduction is counterfactual, not a measured reduction in appointments. The combined target must not be relabeled as cancer-only sensitivity. Lesions are not necessarily unique patients. These calculations are specific to this sample, not the risk for a future patient.[^hc-e719]

A review of 11 prospective dermoscopy studies (>2,500 patients) reports pooled sensitivity and specificity of 80.9% and 75.6% for AI alone and 78.6% and 75.2% for dermatologists. Intervals were wide; studies often had selection and index-test bias, and one included study evaluated assisted dermatologist performance. These aggregates are not proof that AI and human services are equivalent or that an unselected population can be managed autonomously.[^hc-e195]

## 2. A conditional implementation precedent

NICE HTG746 concerns DERM, a different product from DermDx and the Swedish tool. It supports use in the specified NHS teledermatology pathway during evidence generation subject to conditions, including regulatory requirements, monitoring and professional review for people with black or brown skin. The evidence-generation period is three years; this is not blanket permission for AI skin diagnosis. Apply the actual guidance and local law in the relevant jurisdiction, not a generalized threshold or imported rule.[^hc-e721]

## 3. Service architecture

| State | Required evidence | Failure handling |
|---|---|---|
| Referral accepted | Patient and lesion identity, reason, accountable service, time | Maintain ownership if routing fails |
| Image acquisition | Authorized image, modality/device, location, quality and provenance | Retake or conventional assessment; do not count unusable images as negative |
| Advisory classification | Version, intended use, category, confidence/uncertainty | Escalate unsupported inputs or uncertain result |
| Qualified review | Relevant clinical history and examination, independent judgment as required | Resolve disagreements and use approved conventional route |
| Decision and communication | Authorized clinical plan, accessible explanation, documented next steps | Retain unresolved concern and contact routes |
| Receiving assessment | Verified appointment, appropriate examination and diagnostic workup where indicated | Reconcile missing handoff |
| Follow-up | Clinical outcome, further action and accountable owner | Preserve uncertain and incomplete cases for review |

Do not treat low-risk classification as confirmation of benign disease. Do not silently substitute consumer photographs for the validated modality or broaden anatomical, age, or population scope. Preserve the actual lesion identity across multiple lesions and visits. Provide a practicable route for people unable to supply adequate images or use digital services.

## 4. Compare clinical service alternatives

Arm A: improved conventional primary-care assessment and specialist referral. Arm B: optimized teledermatology with qualified human review. Arm C: approved AI advisory support alongside the same receiving service. Arm D: a separately authorized triage configuration with explicit review and follow-up boundaries. Do not assume one product's evidence transfers to another. In resource-limited settings, first determine whether acquisition, connectivity, clinical assessment, biopsy/pathology or receiving capacity is the binding constraint.

Start with prospective silent evaluation on consecutive eligible referrals; retain excluded and unusable images, uncertainty and unavailable outcomes. Register lesion-level and patient-level endpoints separately, clustering multiple lesions within patients. Establish reference standards and independent ascertainment; negative cases need credible follow-up, and verification only of positive classifications risks biased estimates. Define relevant subgroup measures and uncertainty without inferring personal characteristics from photographs or imputing individual ethnicity. Missing subgroup membership is a distinct category.

In any authorized clinical comparative study, measure appropriate care and diagnostic delay, actual missed diagnoses, unnecessary intervention, patient access, service workload and total incremental costs. Compare all eligible patients, not just technically successful cases. Report actual referral and appointment completions rather than intended or hypothetical changes. A safety gate must not be replaced by an aggregate throughput metric.

## 5. Economics and capacity exercise

A fictional service receives 1,000 lesions. Suppose 250 are categorized low risk and an approved reviewer needs five minutes per low-risk case. The low-risk review requires 1,250 minutes, or 20.8 hours. If alternative review is ten minutes, the theoretical difference is another 20.8 hours; actual release depends on image preparation, correction, communication, follow-up, clinical staffing and whether time can be reassigned. These are stipulated values, not DermDx or DERM costs, performance or recommendations.

Track imaging equipment, staff time, clinical review, retakes, patient travel, specialty capacity, pathology, coordination, technical support, procurement and safety surveillance. Any potentially freed specialist slots should be assessed against unmet care and other clinical demand. Do not count unperformed appointments as cash savings without an actual budget mechanism. A clinically appropriate service may be valuable even if spending rises.

## 6. Proposed acceptance exercises

Wrong patient or lesion; multiple lesions with inconsistent IDs; inaccessible anatomical site; unsuitable modality; poor image quality; unknown device; missing contextual history; excluded population; unsupported classification; falsely reassuring result; malignant lesion labeled low risk; uncertain reference; subgroup underrepresentation; conventional reviewer unavailable; patient cannot access communication; referral rejected; missed pathology result; new lesion after previous assessment; silent model update; service outage without receiving capacity. These twenty exercises are proposals, not executed tests or clinical validation.

## 7. Implementation horizons

Days 1–30: map referral and assessment pathways, observe actual delays and patient barriers, inventory devices and receiving resources. Days 31–60: agree permitted scope, reference and follow-up methods, accessibility, independent review, comparator, financing and fallback. Days 61–100: exercise controlled and silent workflows; only begin clinically authorized evaluation after local review. Months 4–12: reassess meaningful outcomes, subgroup uncertainty, capacity realization and actual costs. Reassess upon material changes and publish unfavorable findings. No timeline overrides clinical authority or scientific evidence.

## References

[^hc-e719]: Anderson ADG, Morgan H, Kasaravalli N, et al. Performance of the ‘DermDx’ algorithm in triaging suspected skin cancers: results of the AI-SCSS study. Skin Health Dis. 2026;6(6):963–971. https://doi.org/10.1093/skinhd/vzag122 ; https://pubmed.ncbi.nlm.nih.gov/43095093/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13796745/. [Canonical E719](../../evidence/SOURCES.md#e719). Direct PubMed metadata, abstract and disclosures opened 2026-12-06; PMC article identity opened, subsequent full-text passage blocked. December 2026 issue, first published August 27, 2026. Single-centre observational study using retrospectively blinded AI assessment of referred lesion images; excluded inadequate image quality and selected anatomical sites. Model-derived consultation reduction hypothetical, not observed service outcome. Manufacturer cofounder disclosures; independent full-text appraisal pending.

[^hc-e720]: Papachristou P, Söderholm M, Pallon J, et al. Evaluation of an artificial intelligence-based decision support for the detection of cutaneous melanoma in primary care: a prospective real-life clinical trial. Br J Dermatol. 2024;191(1):125–133. https://doi.org/10.1093/bjd/ljae021 ; https://pubmed.ncbi.nlm.nih.gov/38234043/. [Canonical E720](../../evidence/SOURCES.md#e720). Direct PubMed metadata, Methods and Results abstract, author disclosures opened 2026-12-06. Prospective 36 Swedish primary-care centres; all lesions proceeded through conventional diagnostic pathway regardless of app outcome. Small melanoma denominator, reported maximum sensitivity and specificity, not validated universal threshold or effect on patient outcomes. One author is cofounder of evaluated tool. Independent appraisal pending.

[^hc-e721]: National Institute for Health and Care Excellence. Artificial intelligence (AI) technologies for assessing and triaging skin lesions referred to the urgent suspected skin cancer pathway: early value assessment. HTG746 (formerly HTE24), 2025, updated 2026. https://www.nice.org.uk/guidance/htg746. [Canonical E721](../../evidence/SOURCES.md#e721). Indexed official NICE recommendation and evidence-generation HTML sections checked 2026-12-06, direct recommendation opening blocked. Scope: DERM specifically in NHS teledermatology during conditional evidence generation; not DermDx, universal AI authorization or general clinical rule. Evidence-generation plan updated March 2026; local applicability and full text review required.

[^hc-e195]: Laiouar-Pedari S, Kühn A, et al. Prospective Evidence on Artificial Intelligence–Assisted Melanoma Diagnostics: A Systematic Review and Meta-Analysis. JAMA Dermatol. 2026;162(5):478–487. https://pubmed.ncbi.nlm.nih.gov/41879756/ ; https://doi.org/10.1001/jamadermatol.2026.0217 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13019344/. [Canonical E195](../../evidence/SOURCES.md#e195). Direct PMC metadata, Abstract and Methods/Results inspected 2026-12-06. Eleven prospective studies, >2,500 patients; selected dermoscopic lesions, heterogeneous designs, many high risk of bias in patient selection/index test. Only one study reported AI-assisted dermatologist performance. Pooled point estimates not proof of equivalence or clinical outcomes. Includes related primary studies; do not sum overlapping evidence. Independent appraisal pending.
