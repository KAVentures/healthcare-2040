# Oral healthcare, prevention and appropriately supported dental decisions

Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance. 6 December 2026. Proposed service design and comparative evaluation, not dental treatment advice, reimbursement entitlement, clinical deployment or authorization for autonomous treatment.

## 1. Why oral health belongs in a health-system blueprint

The goal of improving health throughout life is incomplete if oral health is treated only as a privately purchased add-on. The WHO March 2025 fact sheet estimates nearly 3.7 billion people affected by oral diseases and identifies major access barriers including out-of-pocket cost and service availability.[^hc-e703] This approximate global estimate is not a forecast of the burden in 2040 or a measure of the number of cases technology could prevent.

The proposal is to include oral prevention, timely assessment, appropriate treatment, continuity and referral in the broader health-system transition. The mix of financing, professional authority, public provision and private providers will differ by country. Technology can potentially help extend access to appropriate expertise and reduce unnecessary information work, but physical examination and treatment capacity remain essential components.

## 2. Evidence: sensitivity is not a treatment decision

| Evidence | Observed findings | Boundary |
|---|---|---|
| 2021 randomized crossover reader trial | AI-assisted bitewing sensitivity 0.81 versus 0.72; invasive and noninvasive proposed treatment decisions increased.[^hc-e704] | 22 dentists; principally enamel sensitivity gain; no actual procedures or health outcomes. |
| 2026 systematic review | 28 unique studies; five independently externally validated; authors judged certainty very low.[^hc-e705] | Mertens is included; no pooled clinical operating point; screening and evidence limitations. |
| 2026 multicentre panoramic reader study | Assisted tooth-level sensitivity 82.4% versus 67.4%; specificity 97.4% versus 97.2%; mean interpretation 50.37 versus 65.12 seconds.[^hc-e706] | Expert image reference, no delivered treatment or clinical outcome; reporting discrepancy described below. |

These studies cannot be pooled into one general accuracy figure: imaging modalities, thresholds, reference units, lesion characteristics and reader designs differ. A tooth, surface, image and patient are not interchangeable units. Multiple observations from a patient or reader can be correlated. An image annotation is not automatically a confirmed disease state, a finding needing operative treatment, or a patient's informed preference.

The 2021 study demonstrates why proposed treatment intensity must be measured independently of image discrimination. An increase in invasive decisions may reflect appropriate treatment of missed disease, unnecessary intervention, or both. The abstract alone cannot establish the proportions. Similarly, a nonsignificant change in specificity does not establish equivalence.

The September 2026 review classified risk of bias as high for all 28 numerical estimates and judged certainty very low. It deliberately avoided pooling dissimilar tasks. Its own screening process also deserves scrutiny: 130,245 of 137,274 retrieved records were excluded by rule-based preprocessing with no retained validation sample. This is roughly 94.9% of the retrieved records. The remaining records underwent other selection steps; the number of genuinely eligible studies missed is unknown. The review should therefore be treated as a transparent but incomplete evidence synthesis rather than a definitive inventory of the field.[^hc-e705]

### Reporting discrepancy

The 2026 panoramic reader study's PubMed abstract reports standalone specificity 98.4% with an interval of 76.0–82.4%, which cannot contain its point estimate. That interval duplicates the printed sensitivity interval. Indexed primary article Results now reports the standalone tooth-level specificity interval as 98.1–98.7% (95% CI); this is an article-section reconciliation, not a verified publisher correction or an independent recalculation. Do not use the contradictory abstract interval, infer underlying data error, or equate standalone tooth-level accuracy with patient outcomes. Direct full-text opening remains challenged; three listed authors have company affiliations although the abstract declares no relevant conflicts.[^hc-e706]

## 3. Proposed service and information architecture

| Component | Proposal | Accountability and evidence |
|---|---|---|
| Prevention and access | Accessible information and appropriate locally approved preventive pathways | Population reach, coverage, affordability and local professional review |
| First contact | Help arrange assessment and identify service access needs | Responsible receiving service, non-digital alternatives and urgent local routes |
| Image interpretation | Source-linked advisory findings with modality, patient identity, tooth/surface, timestamp and uncertainty | Validated scope, image quality, independent review and correction |
| Treatment planning | Separate finding, clinical assessment, options, patient preferences and authorized decision | Appropriate clinical authority, information and informed choice |
| Delivery | Confirm actual care and referral completion | Capacity, traceable responsibility, no silent closure |
| Longitudinal follow-up | Retain unresolved obligations and monitor meaningful outcomes | Appropriate recall/assessment by qualified services, access and patient burden |

A finding from an algorithm is not an instruction to perform a procedure. Maintain a distinct record of the source image, original and revised interpretation, uncertainty, relevant history, appropriate clinical assessment, proposed options, actual authorized decision and completed treatment. Do not generate reassuring normal results when image quality or input coverage is inadequate. A model version change warrants scope-specific evaluation.

The service should not acquire additional imaging merely to satisfy software requirements unless clinically appropriate under the locally applicable rules. Protect sensitive images and metadata, authorized access, retention, versioning and portability. Avoid sending commercial referrals or ranking treatment based on undisclosed financial incentives. People should retain access to a qualified dental professional regardless of digital participation.

## 4. Comparative programme

A meaningful comparison should test four alternatives: optimized conventional dental service; conventional service plus structured image access and referral support; scoped AI-assisted interpretation with accountable review; and combined prevention, access and decision-support redesign. For a reader study, hold the available image and context, lesion definition, reference and intended task constant where feasible. For a service evaluation, include real workflow and financing differences rather than attributing a bundle's effect to the model alone.

Pre-register the unit of analysis, patient and reader allocation, lesion threshold, image modality, reference standard, indeterminate and excluded findings, outcome timing, subgroup hypotheses, clinical severity and analysis plan. Report clustered uncertainty rather than treating every tooth or repeated reader judgement as independent. Where suitable, blinded expert adjudication may assess imaging and clinical decisions; record disagreements and incomplete reference data. Do not seek invasive procedures solely to confirm a research reference if they are not otherwise appropriate.

Distinguish image-level accuracy from case-level referral and patient-level clinical outcomes. Measure actual changes in planned and delivered intervention, clinically appropriate preventive treatment, unnecessary intervention, delayed necessary care, pain, function, repeat procedures, satisfaction, time and costs. Preserve a comparator that receives adequate ordinary-care resources. Do not let a threshold optimized for finding lesions automatically control decisions involving irreversible procedures.

## 5. Synthetic decision illustration

Suppose a fictional validation set contains 1,000 eligible image-level observations, of which 100 meet a defined reference condition. Two configurations have fixed performance: A sensitivity 0.70/specificity 0.95 and B sensitivity 0.90/specificity 0.90.

| Fictional metric | A | B |
|---|---:|---:|
| True positives | 70 | 90 |
| False negatives | 30 | 10 |
| False positives | 45 | 90 |
| True negatives | 855 | 810 |
| Overall accuracy | 92.5% | 90.0% |

B detects 20 additional positive observations but produces 45 additional false positive observations. A loss function assigning each missed positive weight 1 and each false positive weight k gives A loss 30 + 45k and B loss 10 + 90k. They tie at k = 20/45 = 4/9. Under this deliberately simplified algebra, B minimizes that loss only for k below 4/9, A for k above. Neither weight is a recommended clinical value; actual harms vary by lesion, patient, downstream verification, treatment and missed opportunities. The illustration shows why detection thresholds cannot be selected solely from sensitivity or overall accuracy. The fictional counts do not represent any of the cited studies.

For economics, measure total clinical examination, interpretation, consultation, review and correction time; equipment, training and maintenance; patient travel and cost; conventional care capacity; and downstream treatment. A 15-second reading-time reduction per image cannot directly establish appointment throughput or cost savings. In a separate fictional service, 400 images save 100 minutes of reading time at 15 seconds each, but 70 minutes of review and 40 minutes of added administration would increase net labor by ten minutes before any other benefit. These are illustrative mechanisms, not study estimates.

## 6. Implementation and acceptance

Days 1–30: map oral-health access, affordability, prevention, referral and treatment pathways; include public and dental professional representatives; identify local service needs and conventional improvements. Days 31–60: specify approved indication, imaging quality, privacy, reference standard, review, escalation and financing. Days 61–100: exercise controlled workflows, independently evaluate representative cases and assess receiving capacity; only consider live evaluation under the relevant authorization. Months 4–12: reassess actual clinical outcomes and service access, with transparent null or adverse findings.

Proposed acceptance scenarios (not executed): wrong patient or tooth mapping; mixed image modality; uncertain lesion classification; poor image quality; previous treatment mistaken for new disease; low-prevalence deployment; unsupported claim of treatment necessity; urgent referral fails; unavailable dental capacity; patient cannot afford recommended follow-up; no digital access; patient declines automated assistance; financial conflict in referral; incomplete reference; new version changes false-positive burden; outdated image; duplicated procedure request; transfer to another provider; incorrect closure; ordinary-care delay.

Require each case to record expected behavior, independent evidence, appropriate authority, response time, patient burden, unresolved responsibilities and fallback. Do not represent tabletop specification as clinical validation.

## 7. Outcomes and strategic decision

Report appropriate prevention and care received among eligible people, time to appropriate treatment, meaningful functional and patient-reported outcomes, independently assessed unnecessary or delayed interventions, costs, accessibility, and continuity. Evaluate the contribution of the software to the actual clinical service. Fund evidence generation and appropriate physical care capacity together; do not make payment contingent on generating more findings or procedures.

The longer-term vision is a system in which useful oral-health expertise is more accessible and preventable illness is addressed earlier. The evidence reviewed here supports targeted investigation and carefully designed assistive workflows, not unrestricted clinical replacement or automatic invasive treatment.

## References

[^hc-e703]: World Health Organization. Oral health. Fact sheet, 17 March 2025. https://www.who.int/news-room/fact-sheets/detail/oral-health. [Canonical E703](../../evidence/SOURCES.md#e703). Direct official WHO HTML Key facts, Access and policy sections opened 2026-12-06. Approximate global burden as reported in 2025 fact sheet, not a 2026 count or attributable AI-preventable fraction; national costs, prevalence and UHC coverage differ.

[^hc-e704]: Mertens S, Krois J, Garcia Cantu A, Arsiwala LT, Schwendicke F. Artificial intelligence for caries detection: Randomized trial. J Dent. 2021;115:103849. https://doi.org/10.1016/j.jdent.2021.103849 ; https://pubmed.ncbi.nlm.nih.gov/34656656/. [Canonical E704](../../evidence/SOURCES.md#e704). Indexed primary PubMed and publisher abstracts and bibliographic record checked 2026-12-06; direct access blocked. Randomized crossover reader study, 22 dentists, bitewing task; includes treatment decisions but not actual delivered treatment or patient outcomes. Included in E705; full-text appraisal pending.

[^hc-e705]: Chaple Gil AM, Suazo Galdames IC, Pereda Vázquez L, Santiesteban Velázquez M, Menendez JJ. Diagnostic Accuracy of Artificial Intelligence for Dental Caries Detection Across Clinical Imaging Modalities: A Systematic Review and Descriptive Synthesis. Diagnostics (Basel). 2026;16(18):2995. https://doi.org/10.3390/diagnostics16182995 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13605960/. [Canonical E705](../../evidence/SOURCES.md#e705). Direct PMC HTML metadata, Methods sections 2.3–2.7, Results, Table 1 and Discussion opened 2026-12-06. 29 reports/28 studies, five independent external datasets, very-low-certainty judgments by review authors. Unvalidated bulk exclusion of 130,245 records and incomplete audit trail; no pooled estimate. Includes Mertens; full supplementary and independent appraisal pending.

[^hc-e706]: Wu Y, Hou X, Ding P, et al. Multicentre Evaluation of AI-Assisted Caries Detection on Panoramic Radiographs Among Early-Career Dentists. Int Dent J. 2026;76(6):109812. https://doi.org/10.1016/j.identj.2026.109812 ; https://pubmed.ncbi.nlm.nih.gov/42710159/. [Canonical E706](../../evidence/SOURCES.md#e706). PubMed abstract, affiliations and conflict statement opened 2026-12-06; indexed primary article Results, PMC13579388, rechecked 2026-12-09 (https://pmc.ncbi.nlm.nih.gov/articles/PMC13579388/). Multi-reader comparison on 402 anonymized images. Abstract standalone tooth-level specificity 98.4% has an incompatible 76.0–82.4% interval; indexed article Results reports 98.4% (95% CI 98.1–98.7%). The abstract discrepancy persists; not a verified publisher correction or independently recalculated interval. Tooth-level and case-level results differ; no patient-outcome evidence. Three authors affiliated with DeepCare; declared no relevant conflicts. Direct full-text access challenged; independent appraisal pending.
