# Eye care: connect scalable screening with treatment and preserved vision

Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance. 6 December 2026. Proposed implementation and evaluation guide. No individual screening or treatment recommendation, permission to omit assessment, or clinical authorization.

## 1. Why the receiving pathway matters

AI-supported eye imaging is an opportunity to bring certain assessments closer to diabetes care. A diagnostic result creates value only when people can obtain appropriate care. Screening uptake, image quality, classification, attendance, definitive diagnosis, treatment and long-term visual function are separate outcomes. Optimize the whole system and provide a non-digital route.

## 2. New randomized evidence

| Study | Measured result | Limit |
|---|---|---|
| Tanzania, October 2026 | 157/437 versus 85/467 attended within eight weeks, difference 17.7 points (95% CI 12.0–23.4). [^hc-e743] | 904 grader-confirmed referable cases among 2,378 randomized; immediate counselling bundled with AI. |
| Rwanda, RAIDERS | 70/136 versus 55/139 attended within 30 days, adjusted OR 1.74 (95% CI 1.05–2.88). [^hc-e744] | 275 selected AI-positive participants; different denominator and timing. |
| Hong Kong AI-OCT, 2026 | False-positive referral proportion 24.1% versus 69.1%; difference −45 points (95% CI −58.2 to −31.9). [^hc-e745] | All 276 randomized participants ultimately underwent specialist evaluation; not observed safe reduction in actual visits. |

The Tanzania trial is a particularly useful test of service design. Both groups received retinal photography; the comparison changed grading and communication timing and modality. Among people with true referable disease, the intervention increased attendance but 280/437 (64.1%) still did not attend within eight weeks, compared with 382/467 (81.8%) in control. These are arithmetic complements of the published primary counts, not reasons for nonattendance or measures of untreated disease. A person might obtain care elsewhere; ascertain actual treatment rather than equating nonattendance at one clinic with no care. Do not attribute the entire effect to model accuracy.[^hc-e743]

RAIDERS compared immediate and delayed communication in a different selected AI-positive cohort. Its smaller absolute attendance difference and different follow-up duration cannot be used to rank countries, systems or models. Do not pool the two trials without harmonizing population, target and estimand. Neither proves improved visual acuity or reduced blindness.[^hc-e744]

The Hong Kong randomized study evaluates secondary triage for suspected diabetic macular edema (DME), not initial screening for all diabetic retinopathy. Its primary outcome is the proportion of referred participants who do not have DME. This differs from false-positive rate among all people without DME. Its 20-percentage-point noninferiority margin applies to that particular process endpoint, not visual harm. The study also reported 100% sample sensitivity for referral in both arms with a printed 100–100% confidence interval. Treat that interval as requiring methods review, not population-level certainty. No DME was found among the intervention participants classified as nonreferred, but all trial participants actually received specialist evaluation. Do not claim real avoided visits, avoided treatment delays or long-term safety.[^hc-e745]

## 3. Operational state contract

| Stage | Required observable state | Recovery obligation |
|---|---|---|
| Eligible population | Defined eligibility, current registry, exclusions, accountable outreach | People who cannot attend remain visible |
| Acquisition | Correct person and eye, device, timing, usable image and authorized data | Ungradable is not negative; qualified alternative |
| Interpretation | Version, target condition, uncertainty and quality flags | Escalate unsupported inputs and uncertainty |
| Communication | Actual accessible result disclosure, explanation and next step | Record contact attempts separately from successful communication |
| Referral | Appropriate destination, responsible service and acceptance | Reconcile rejected, duplicated or lost referrals |
| Diagnostic assessment | Actual attendance and qualified findings | Do not assume appointment implies diagnosis |
| Treatment or observation | Appropriate authorized plan and evidence of delivery | Preserve outstanding clinical responsibility |
| Follow-up | Clinical outcomes, function, patient experience and unresolved care | Recover gaps and report missing outcomes |

Maintain patient and eye-level identifiers separately. Version device, acquisition settings, algorithm, intended use and downstream referral policy. Preserve the source images, original outputs, clinical interpretation and correction chain. Do not allow an ungradable image or absent signal to close a care obligation. Provide accessible communication for people with existing visual impairment, language barriers or limited digital access.

## 4. Compare actual service alternatives

Consider improved conventional grading and timely counselling, AI grading with existing communication, immediate counselling and navigation without AI where feasible, and a redesigned combined service. For suspected DME, compare appropriate secondary testing and clinical review to automatic referral; do not generalize one disease and device to another. Different staffing and equipment constraints can justify different local investments.

Use controlled diagnostic evaluation, silent prospective validation, and an authorized clinical study appropriate to the intended pathway. Prespecify inclusion and exclusion, reference standard, assessor independence, image quality, unit of analysis, clustering, actual exposure, missingness and outcome window. Measure false negatives in a representative sample including people categorized nonreferable. Verify any reduction in referrals independently of the classifier; an unverified negative is not a known true negative. Measure actual service receipt and outcomes with reasonable follow-up; acknowledge off-network care and incomplete ascertainment.

## 5. Fictional two-stage planning example

Consider 1,000 screened people, with a stipulated 200 truly needing referral. A fictional tool detects 180 of those and flags 80 of the 800 others. If 50% of each group attends, 90 truly referable and 40 others attend. If attendance among true-positive referrals increases to 75% while false-positive attendance stays unchanged, 135 truly referable people and 40 others seek assessment. A fixed receiving capacity of 130 appointments cannot accommodate all 175 requests; allocation, urgency, other patients, alternatives and actual no-show patterns determine who receives care. Expanding recognition and counselling may uncover a new bottleneck.

There are three distinct opportunities: improve reach and image quality before classification, reduce clinically inappropriate classifications, and improve receiving capacity and attendance. A spreadsheet that multiplies independent average rates across stages may mislead when eligibility and outcomes are correlated. Track patient-level transitions and unresolved status, and estimate uncertainty with appropriate cluster and subgroup structure.

For budgeting, distinguish equipment, training, acquisition, staff communication, retakes, referrals, specialist evaluation, diagnostics, treatment, follow-up, transport and patient time. Reduced unnecessary work can create clinical capacity without immediate cash savings. Finance the receiving service before expanding outreach, and examine rural and low-resource alternatives, including shared equipment, local community support and human grading.

## 6. Proposed safety and implementation exercises

Twenty hypothetical cases: identity mismatch; left/right-eye swap; one-eye-only image; ungradable input; uncertain output; wrong disease target; unsupported device; absent result; duplicate referral; uncontactable patient; inaccessible written communication; high travel cost; referral rejected; specialist unavailable; care received outside the network; reference assessment missing; false reassurance; new device version; offline operation; and treatment follow-up lost. For each, specify observed evidence, owner, independent verification, fallback, ordinary-care displacement and unresolved obligation. These are proposed, not executed tests.

Days 1–30: map actual screening eligibility, access and receiving capacity, include patient and staff representatives. Days 31–60: specify locally approved use, acquisition and reference requirements, comparator, accessibility and funding. Days 61–100: exercise synthetic and silent workflows; clinical exposure only with separate authorization. Months 4–12: reassess true care completion, time to appropriate treatment, visual function, adverse outcomes, patient burden, equity and actual costs. Do not scale simply because screening counts or hypothetical referral avoidance improves.

## References

[^hc-e743]: Cleland CR, Bascaran C, Makupa WU, et al. Artificial intelligence-supported diabetic retinopathy screening in Tanzania: a randomised controlled trial. Lancet Glob Health. Published online October 12, 2026:104062. https://doi.org/10.1016/j.langlo.2026.104062 ; https://pubmed.ncbi.nlm.nih.gov/42863478/. [Canonical E743](../../evidence/SOURCES.md#e743). Direct PubMed metadata, abstract, registration and disclosures opened 2026-12-06. Individually randomized at 24 Tanzanian hospitals; 2,378 enrolled, primary outcome restricted to 904 with masked grader-confirmed referable disease. Bundles immediate results and face-to-face counselling versus delayed human grading and telephone counselling. Attendance, not treatment or visual outcome; independent appraisal pending.

[^hc-e744]: Mathenge W, Whitestone N, Nkurikiye J, et al. Impact of Artificial Intelligence Assessment of Diabetic Retinopathy on Referral Service Uptake in a Low-Resource Setting: The RAIDERS Randomized Trial. Ophthalmol Sci. 2022;2(4):100168. https://doi.org/10.1016/j.xops.2022.100168 ; https://pubmed.ncbi.nlm.nih.gov/36531575/. [Canonical E744](../../evidence/SOURCES.md#e744). University institutional reproduction of primary abstract and bibliographic record directly opened; primary publisher-indexed and PubMed-indexed abstracts checked 2026-12-06. Direct PubMed and PMC opens challenged. Selected participants with AI-positive referable result, immediate versus delayed grading communication; primary 30-day attendance. Not all screened or reference-positive population. Independent full-text appraisal pending.

[^hc-e745]: An AI-Based OCT System to Detect Diabetic Macular Edema: A Prospective Validation and Noninferiority Randomized Clinical Trial. JAMA. 2026;336(3):215–223. https://doi.org/10.1001/jama.2026.7025 ; https://pubmed.ncbi.nlm.nih.gov/42295755/ ; https://research.cuhk.edu.hk/en/publications/an-ai-based-oct-system-to-detect-diabetic-macular-edema-a-prospec/. [Canonical E745](../../evidence/SOURCES.md#e745). University institutional reproduction of primary abstract and metadata directly opened; primary publisher-indexed abstract and metadata checked 2026-12-06. Direct PubMed/JAMA full text blocked. Silent validation followed by randomized comparison of referral decisions; all trial participants received specialist evaluation for ethical reasons. False-positive referral proportion is among referred participants, not 1-specificity. Reported 100% sensitivity with degenerate confidence interval requires methods appraisal; no actual omission of visits or visual benefit demonstrated.
