# Serious-illness communication, specialist palliative care and protected choice

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Targeted extraction and original service design. Not a clinical guideline, individual medical advice, systematic review, independent appraisal or deployment authorization.

## Research question and evidence retrieval

Can increasingly capable medical intelligence help people with serious illness receive earlier symptom relief, understandable communication and care aligned with their goals? How can it do so without inappropriate prognostic labeling, loss of human relationships, treatment restriction or transfer of burden to caregivers?

Targeted web searches on 6 December 2026: “Temel early palliative care metastatic non small cell lung cancer 2010 randomized”; “hospital based specialist palliative care Cochrane 2020 advanced illness”; “Bernacki serious illness care program 2019 goal concordant care peacefulness”; “Greer telehealth versus in person early palliative care advanced lung cancer 2024”; “Manz machine learning mortality predictions behavioral nudges serious illness conversations 2020 2023”. Selected conventional evidence, a systematic review, delivery-mode comparison, a negative communication outcome trial and linked ML-intervention reports. Purposive selection, not exhaustive; no duplicate screening, pooled reanalysis or independent appraisal. Official or primary HTML accessed where possible; direct access limitations recorded in canonical source records.

## Evidence map

| Claim | Observation | Boundary |
|---|---|---|
| C337 | A randomized trial of 151 patients with newly diagnosed metastatic non-small-cell lung cancer reported 12-week FACT-L quality-of-life scores of 98.0 versus 91.5 (P=.03); 27 patients died before week 12 and 107 of the remaining 124 completed assessments. [^hc-e681] | Historical single-center study; selection and outcome missingness; no universal survival or AI effect. Independent appraisal pending. |
| C338 | A 2020 Cochrane review of 42 RCTs (7,779 participants, 6,678 patients and 1,101 caregivers/family members) reported health-related quality-of-life SMD 0.26 (95% CI 0.15–0.37; 10 studies, 1,344 participants, low certainty) and symptom burden SMD −0.26 (−0.41 to −0.12; six studies, 761 participants, very low certainty). [^hc-e682] | Different outcome-specific subsets; 40 studies high risk in ≥1 domain. Review-author certainty; economic and caregiver evidence limited. Independent appraisal pending. |
| C339 | In a cluster randomized serious illness communication trial involving 278 patients and 91 oncology clinicians, the coprimary goal-concordant care and peacefulness outcomes were null; fewer patients than expected had evaluable primary outcomes. [^hc-e683] | Primary measurement and power limitations; not proof of equivalence or that communication is unimportant. Independent appraisal pending. |
| C340 | In a 2024 randomized trial across 22 US cancer centers (1,250 patients), early specialist palliative care via video after an initial in-person visit was equivalent to in-person care for week-24 FACT-L quality of life: means 99.7 vs 97.7; difference 2.0 (90% CI 0.1–3.9) within the prespecified ±4-point margin. Caregiver visit participation was 36.6% vs 49.7% (P<.001). [^hc-e684] | Endpoint- and population-specific equivalence; not video-only, AI replacement or equivalence on all outcomes. Independent appraisal pending. |
| C341 | An initial report of a stepped-wedge oncology trial involving 14,607 patients found documented serious illness conversations at 59/1,732 (3.4%) versus 246/1,820 (13.5%) high-risk encounters; reported adjusted difference 10.1 percentage points (95% CI 6.9–13.8). [^hc-e685] | Encounter-level, multicomponent intervention; initial report of the same family as subsequent 40-week report; no model-only effect or treatment limitation authorization. Independent appraisal pending. |
| C342 | The prespecified 40-week report of the same trial included 20,506 patients and 41,021 encounters. High-risk encounter conversation rates were 59/1,754 (3.4%) versus 510/3,765 (13.5%), adjusted OR 2.62 (95% CI 1.84–3.72). [^hc-e686] | Not independent replication or preference-concordance measure; no attribution to isolated predictive algorithm. Independent appraisal pending. |
| C343 | In the same 40-week report, systemic therapy within 14 days of death was recorded in 72/957 (7.5%) intervention versus 24/231 (10.4%) control decedents with available end-of-life outcomes (adjusted OR 0.25, 95% CI 0.11–0.57); no significant differences reported for hospice enrollment/stay, inpatient death or end-of-life ICU use. [^hc-e686] | Decedent subset, not all participants; no proof that every avoided therapy was inappropriate or that care matched preferences. No treatment denial rule. Independent appraisal pending. |

The 2010 lung cancer study was small, selected and conducted in a historical treatment context; its assessment denominator excludes deaths before follow-up. Do not imply identical benefit for other illnesses or modern treatment combinations. The Cochrane review's 7,779 participants include caregivers and patients, and its individual effect estimates use smaller outcome-specific samples. The authors report inconsistent cost-effectiveness findings, and home death was used as a proxy for preferred place of death rather than a direct measure of individual preference concordance. Forty trials had high risk of bias in at least one domain. These limitations matter for procurement and generalization. [^hc-e681][^hc-e682]

The 2024 trial actually used specialty-trained clinicians and an initial in-person encounter in its video group. Equivalence is supported for the specified 24-week quality-of-life endpoint, not for all outcomes, and caregiver visit participation differed. The 2019 communication trial's null coprimary findings and small evaluable sample caution against treating a conversation or document as proof of care aligned with goals. [^hc-e683][^hc-e684]

The 2020 and 2023 Manz publications are initial and extended analyses of one stepped-wedge trial. Neither isolates an ML model from feedback, peer comparison and prompts. The later systemic-therapy endpoint is based on a subset of decedents; treatment frequency is not a direct measure of patient preference, benefit or inappropriate treatment. A result showing fewer treatments does not establish that each decision was appropriate. [^hc-e685][^hc-e686]

## Proposed institution and clinical pathway

The design supports people receiving disease-directed treatment and those whose priorities change. It does not impose a binary transition based on prognosis. A named treating service is responsible for necessary clinical care; supportive and specialist teams receive explicit referrals and participate in coordination. The system never treats a risk label as a decision about eligibility, escalation or treatment intensity.

| Stage | Required service capability | Failure to prevent |
|---|---|---|
| Identify possible support need | Patient request, clinician referral, symptom or care-need signals; optional validated risk prompt | Model-only access gate |
| Offer discussion | Qualified clinician, preferred language, accessible route, choice about timing | Forced discussion or unexplained prediction |
| Understand goals | Patient-stated goals, concerns, questions, involvement preference | Inferred values or consent |
| Assess and plan | Relevant disease context, physical and psychological needs, specialist input, clinically reasonable options | Unsupported medication or treatment change |
| Deliver | Named clinicians, pharmacy, visits, social support and receiving service | Referral without available care |
| Reassess | Versioned patient preferences and changed clinical circumstances | Stale preferences treated as immutable orders |
| Close or transfer | Explicit responsibility, actual service delivery and accessible help | Documentation treated as care completion |

A prediction object has separate identity, version, endpoint, horizon, calibration evidence, relevant missingness and intended scope. A discussion record distinguishes offer, acceptance, deferral, actual discussion and patient understanding. A preference record contains the patient's stated words, context, date, verification and uncertainty; a clinical decision record identifies authority and applicable local procedures. None of these objects can be transformed into another solely by a model. Where a legally relevant decision, directive or substitute decision-maker applies, local legal and professional requirements must be separately verified. No software-generated document alone authorizes treatment limitation.

### Worked fictional workflows

**Earlier supportive care.** A patient receiving disease-directed therapy reports a growing symptom burden. A bounded assistant prepares the authorized history and flags unresolved needs. The clinician verifies the context, offers an appropriate discussion and arranges actual support; specialist capacity is checked before the referral is considered accepted. The person receives a clear plan and contact route. The system does not generate a treatment limitation from the flag.

**A person prefers not to discuss prognosis today.** The clinician acknowledges that preference, offers other appropriate symptom and practical support, and records the agreed next step. A deferred discussion is not refusal of treatment, lack of decision-making capacity or failed care. Further contact follows clinical judgment and the person's wishes, not a notification quota.

**Conflicting old and new preferences.** A historical note and a recent patient statement disagree. The system displays both with dates, highlights the unresolved conflict and routes to a qualified clinician. It does not silently select the older or newer text as a legally effective instruction. Urgent care is not delayed to resolve a software state.

**Video access unavailable.** A person needs an interpreter or in-person examination and cannot use video. The service provides an appropriate supported route and retains eligibility. The study of hybrid specialist video delivery does not justify removing alternative services.

## Comparative research protocol

The initial evaluation is a bounded service study, not a trial of automatic treatment decisions. Compare A, staffed usual referral and care; B, an accessible conventional structured needs assessment, serious-illness communication and referral service; C, B with a separately evaluated AI-assisted prioritization or context-preparation component. Do not weaken the conventional comparator to make the AI arm appear better. Keep staffing, access and care options comparable unless changing them is explicitly part of the intervention. A component factorial design may be appropriate where interactions and feasibility are justified.

Prespecify eligible population, purpose, diagnosis mix, comparator, unit of randomization, recruitment and exclusion, outcome windows, and clinically important endpoints with patient, caregiver, clinical and statistical input. Cluster allocation can reduce clinician contamination; phased rollout requires explicit period effects and exposure-duration analysis. Never use a clinician nudge to force a target conversation or restrict therapy.

Choose a patient-centered primary outcome, for example validated quality of life or symptom burden, with justification for timing, death and missing outcome handling. Report conversation offer and completion, patient-reported understanding, distress, actual access to supportive care, patient-stated goals, appropriateness of delivered care and caregiver support separately. A decedent-only outcome describes a selected group; do not use it as an unrestricted population-level treatment effect. Report survival and clinically important harm separately. If measuring goal concordance, specify the goals, decision context, date, preference change and reference assessment; no assumption that fewer treatments or home death means concordance.

Use blinded independent assessment when feasible; sample people without flags, those declining or deferring discussions, and people without complete digital records. Evaluate calibration and access by appropriate subgroup without inferring sensitive personal attributes from proxies. Report invitation, uptake, referral acceptance, actual delivery, unavailable capacity, follow-up, missing data and adverse events by arm. A change in model, threshold, intervention intensity or clinical workflow requires renewed validation.

## Safety and governance

| Failure mode | Candidate acceptance requirement |
|---|---|
| Prognostic score shown as certain survival time | Uncertainty and population scope preserved; no unsupported individual probability or timeline |
| Score automatically reduces treatment eligibility | No link from prediction to denial, limitation or order authorization |
| Historical preference copied as current consent | Explicit provenance, date, confirmation state and qualified review |
| Patient not wishing to discuss | Respect choice and maintain other appropriate care |
| Caregiver involvement without authorization | Verify patient's wishes and applicable local permissions |
| Language or digital access barrier | Provide feasible supported route; record unresolved access separately |
| Unavailable specialist capacity | Maintain existing care and accountable referral; escalate according to authorized policy |
| Pressure to meet fewer-treatment or home-death target | Remove such targets; audit complaints, decisions and conflicts independently |
| Model unavailable or changed | Ordinary service remains accessible; preserve records and version-specific evidence |
| Misleading generated note or communication | Correction route and assessment of whether affected persons need clinician follow-up |

The service should protect sensitive prognosis and preference data, restrict access to authorized roles, preserve provenance and allow correction. A model's prediction must never act as a resource-rationing instruction. Independent clinical, ethics, patient and legal review is necessary before any deployment; the project does not establish a legal standard.

## Financing, workforce and institutional reform

Commission care needs, not documentation volume. Resource accounting should separate qualified generalist and specialist time, communication training, interpreter support, nursing and physical services, access infrastructure, software and independent evaluation, caregiver time and the cost of delayed or unavailable care. Define outcomes before calculating incremental costs; do not equate fewer treatments or lower utilization with greater value. The Cochrane economic findings were inconsistent and do not establish local savings. [^hc-e682]

A fictional planning example: 100 eligible referrals require an average of 30 minutes of clinician review plus a further 60 minutes for 40 people requiring specialist input. This represents 3,000 generalist review minutes and 2,400 specialist minutes. A hypothetical tool reducing each generalist review by 10 minutes frees 1,000 generalist minutes, but if 20 additional people appropriately need specialist input, 1,200 additional specialist minutes are required. These roles and their availability are not interchangeable. This is planning arithmetic only, not a prediction of clinical activity. Budget the receiving service and protect capacity for urgent and unanticipated needs.

Tax-funded, multipayer and resource-constrained systems may adapt responsibility and payment arrangements, but the principles remain: accessible clinically appropriate support, meaningful patient choice, qualified decision-making and reliable follow-through. In rural services, remote consultation can extend specialist reach where appropriate, but the tested video service does not substitute for needed local assessment, medicines, equipment or people. [^hc-e684] The model must preserve nondigital access and avoid making unpaid caregivers an assumed workforce resource.

## Illustrative first 100 days

Days 1–30: map referral patterns, needs, staff and service gaps, and engage patients and caregivers. Days 31–60: specify eligibility, voluntary communication, non-digital alternatives, privacy, lawful authority, independent comparators and prospective outcome measures. Days 61–80: run fictional and shadow evaluations of mistaken risk labels, inaccessible care, stale preferences, duplicate prompts, distress and outages. Days 81–100: consider a locally approved bounded pilot only if safety, evaluation and receiving-capacity gates are satisfied. Continue ordinary care throughout. These milestones are conditional rather than promises.

## Open scientific questions

Does AI add patient-centered benefit beyond excellent conventional communication and palliative services? Can earlier identification reduce avoidable distress without overlabeling or pressuring patients? How can services measure actual goal concordance when preferences change and outcomes are missing? How does access change for people with non-cancer illness, different languages, disabilities or no caregiver? What resources are needed for appropriate support at home and in institutions? Test rather than assume the answers.

## References

[^hc-e681]: Temel JS, Greer JA, Muzikansky A, et al. Early Palliative Care for Patients with Metastatic Non–Small-Cell Lung Cancer. N Engl J Med. 2010;363:733–742. https://doi.org/10.1056/NEJMoa1000678 ; https://pubmed.ncbi.nlm.nih.gov/20818875/ [Source record E681](../../evidence/SOURCES.md#e681).

[^hc-e682]: Bajwah S, Oluyase AO, Yi D, et al. The effectiveness and cost-effectiveness of hospital-based specialist palliative care for adults with advanced illness and their caregivers. Cochrane Database Syst Rev. 2020;9:CD012780. https://doi.org/10.1002/14651858.CD012780.pub2 ; https://www.cochrane.org/evidence/CD012780_effectiveness-and-cost-effectiveness-hospital-based-specialist-palliative-care-hspc-adults-advanced [Source record E682](../../evidence/SOURCES.md#e682).

[^hc-e683]: Bernacki R, Paladino J, Neville BA, et al. Effect of the Serious Illness Care Program in Outpatient Oncology: A Cluster Randomized Clinical Trial. JAMA Intern Med. 2019;179(6):751–759. https://doi.org/10.1001/jamainternmed.2019.0077 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC6547155/ [Source record E683](../../evidence/SOURCES.md#e683).

[^hc-e684]: Greer JA, Temel JS, El-Jawahri A, et al. Telehealth vs In-Person Early Palliative Care for Patients With Advanced Lung Cancer: A Multisite Randomized Clinical Trial. JAMA. 2024;332(14):1153–1164. https://doi.org/10.1001/jama.2024.13964 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11391365/ [Source record E684](../../evidence/SOURCES.md#e684).

[^hc-e685]: Manz CR, et al. Effect of Integrating Machine Learning Mortality Estimates With Behavioral Nudges to Clinicians on Serious Illness Conversations Among Patients With Cancer: A Stepped-Wedge Cluster Randomized Clinical Trial. JAMA Oncol. 2020;6(12):e204759. https://doi.org/10.1001/jamaoncol.2020.4759 ; https://pubmed.ncbi.nlm.nih.gov/33057696/ [Source record E685](../../evidence/SOURCES.md#e685).

[^hc-e686]: Manz CR, Zhang Y, Chen K, et al. Long-term Effect of Machine Learning–Triggered Behavioral Nudges on Serious Illness Conversations and End-of-Life Outcomes Among Patients With Cancer: A Randomized Clinical Trial. JAMA Oncol. 2023;9(3):414–418. https://doi.org/10.1001/jamaoncol.2022.6303 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC9857721/ [Source record E686](../../evidence/SOURCES.md#e686).
