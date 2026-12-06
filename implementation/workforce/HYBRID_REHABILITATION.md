# Hybrid rehabilitation and meaningful functional recovery

Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance. 6 December 2026. Proposed service design and comparative evaluation, not a patient exercise prescription, treatment recommendation, staffing rule or deployment approval.

## 1. Why rehabilitation needs a separate pathway

The future healthcare system should help people recover and maintain function over time, not just detect illness and provide episodic medical advice. Rehabilitation can require repeated practice, physical assessment, environment adaptation, professional relationships and support from families when appropriate. Technology may help distribute supervised expertise and support between encounters. It should not be assumed that remote access, an app login or exercise completion establishes clinically meaningful recovery.

The immediate opportunity is to compare locally available services and carefully bounded digital or AI-supported alternatives. Improve access to indicated rehabilitation without forcing remote participation or transferring unmanageable work to patients and informal carers. The stroke evidence below is a worked clinical research case, not a generalization to every rehabilitation indication.

## 2. Evidence and limits

| Study | Distinct evaluated mechanism | Main finding and boundary |
|---|---|---|
| 2025 cognitive trial | Self-guided AI-driven versus therapist-supervised use of same mobile platform | 63 randomized, 55 completed; K-MMSE2 change difference −0.55 (95% CI −2.13 to 1.03), noninferiority margin −4.[^hc-e202] |
| 2019 arm-motor trial | Conventional dose-matched home versus clinic delivery | 124 randomized, adjusted Fugl-Meyer difference +0.06 (−2.14 to 2.26), margin −2.47.[^hc-e696] |
| 2026 systematic review | Remote versus conventional physiotherapy | Four trials, 226 randomized; very-low-certainty motor/daily-living evidence; includes the 2019 trial.[^hc-e205] |
| October 2026 monitoring trial | Added wearables, self-report and weekly clinician feedback versus home exercise education | 120 randomized, 110 analyzed; 6-minute walking distance +23.15 m (6.70 to 39.60); integrated adherence about 60%.[^hc-e697] |

The cognitive trial required a minimum of 16 of 24 sessions for final analysis and excluded people with significant sensory or digital-literacy barriers. Eight of 63 randomized participants did not complete (12.7%); completion is not an all-assigned demonstration of safety. Its noninferiority conclusion is specific to the global cognition measure and margin; it does not establish equivalence for independence, every cognitive domain or diverse populations. The motor trial compared matched therapy intensity, duration and frequency, with therapist involvement and an assessor-blinded design. It does not isolate an AI effect. The review includes the motor trial and must not be added to it as if there were five independent trials.

The monitoring trial adds a service package, including clinician feedback; it does not isolate devices, machine learning or additional professional attention. It reported no significant difference on some secondary measures, and concurrent monitoring adherence fell over time. The accessible publisher record was an accepted version subject to further editing. The reported walking improvement is not sufficient to infer durable functional independence or cost-effectiveness. Relevant conflicts and incomplete source access are recorded in the source registry.

### Noninferiority interpretation

For an outcome where higher change is better, define D = new minus comparator and a clinically justified positive margin M. Noninferiority at a prespecified confidence level requires the lower confidence limit for D to exceed −M. In the cognitive report the lower limit is −2.13, which exceeds −4 by 1.87 points. In the motor report −2.14 exceeds −2.47 by only 0.33 points. These are arithmetic distances to study-specific boundaries, not a new appraisal of margin choice, missingness or clinical importance. The intervals include zero, so neither result establishes superiority. The different scales and margins cannot be combined.

A future trial should justify the margin before enrollment based on retained benefit and patient-relevant differences, prespecify analysis populations and missingness, and compare intention-to-treat and adherence-based results where appropriate. A nonsignificant difference is not by itself evidence of noninferiority. A low observed adverse-event count in a small selected sample cannot establish safety for a broad service.

## 3. Service configurations to compare

1. Optimize existing in-person or community rehabilitation, including scheduling, transport, timely assessment and home practice support.
2. Use therapist-supervised remote sessions for appropriately selected people who prefer them, matching planned treatment content and dose.
3. Add validated task-specific digital practice support between supervised contacts, with source-linked monitoring and a reliable route to the responsible clinician.
4. Evaluate bounded adaptive AI support, separate from changes in therapy dose and contact intensity where the research question requires that distinction.

A service may combine these configurations and change over time after appropriate clinical assessment. Remote and in-person care are complementary options, not a hierarchy of patient worth. Do not equate any particular configuration with a universal indication or use the above trial entry criteria as treatment criteria.

## 4. Architecture and responsibilities

| Component | Proposal | Evidence and continuity requirement |
|---|---|---|
| Referral and assessment | Record individualized functional goals, accessibility, preferences and responsible service | Authorized clinician assessment and receiving capacity |
| Plan | Versioned professionally agreed objectives, exercises/activities and allowed adjustment bounds | Documented approval, comprehensible patient instructions and change route |
| Remote session | Accessible interface, optional approved sensors, documented human support | Consent/lawful processing, usable devices and measurement validity |
| Adaptive support | Constrained personalization within approved scope, visible missing data | Separate test of task appropriateness, escalation and actual benefit |
| Review and escalation | Accountable team assesses relevant changes and patient concerns | Response capacity, timeliness, conventional fallback |
| Outcome and transition | Assess meaningful function, experience and unmet goals at prespecified times | Independent measurement, recorded uncertainty and continued responsibility |

A missing wearable reading may reflect nonwear, device failure, connectivity, a changed routine or actual deterioration. It must not be silently treated as a normal result. Do not automatically adjust a clinical plan from an uncertain sensor signal. An algorithmic recommendation is distinct from an authorized treatment change. Use existing locally approved clinical response and urgent-care pathways for concerning symptoms; the research design does not define clinical thresholds or personal exercise instructions.

Provide accessible alternatives for visual, hearing, motor, cognitive and language needs; consider devices, connectivity, technical help and appropriate personal assistance. Patient or caregiver participation must be voluntary within applicable rules, with role boundaries and a route to report problems. Retain clinician access for people who cannot use digital systems. Avoid inferring motivation or capacity from missing data or failed device use.

## 5. Economics and capacity — illustrative model

Measure therapist time, other professional support, patient practice, informal caregiving, equipment, connectivity, setup, technical support, review, escalation and conventional fallback. Distinguish total labor and elapsed time. The unit of success is a completed appropriate pathway and meaningful functional outcome, not the number of sessions generated.

Fictional 100-person planning cohort: each person receives a scheduled 30-minute weekly review. This consumes 50 therapist hours per week. Suppose a new remote pathway reduces the scheduled review to 20 minutes for 60 people, while the other 40 retain 30 minutes. The resulting review time is 40 hours, apparently releasing 10 hours. If troubleshooting and support add six qualified therapist hours and four other staff hours, the net therapist release is four hours and total labor release is zero before other changes. A different skill mix, timing and costs mean this is not a budget-neutrality proof. If those 60 people also need extra informal caregiver support, measure that burden separately. All figures are synthetic, not a clinical recommendation or observed workload estimate.

A further distinction: assume 100 eligible referrals; 70 people can use the remote option, 60 begin it, 48 complete the planned course, and 40 have interpretable follow-up outcomes. The completion proportion is 80% among starters, 48% among all eligible, and outcome availability 40% of all eligible. None says whether function improved. Compare these denominators with the conventional pathway and account for those who choose another option, cannot access it, or transfer. Do not code transfer as either failure or success without the actual clinical result.

## 6. Comparative research and service outcomes

Pre-register population, intervention version, eligibility, comparator, treatment dose, primary functional outcome, time point, clinically meaningful difference or margin, assessment and analysis populations. Where feasible, blind outcome assessors. Define whether the question is effectiveness of the whole new pathway or contribution of a single adaptive component; use designs appropriate to that question. In a factorial comparison, the effect of adaptive support may depend on therapist supervision and device availability. Retain null interactions and unfavorable findings.

| Domain | Proposed measure | Balancing condition |
|---|---|---|
| Access | Appropriate rehabilitation initiated and completed from all eligible referrals | Time to start, excluded and transferred patients |
| Function | Prespecified validated domain-specific assessment | Daily activity, participation, persistence |
| Safety | Independently assessed clinically relevant adverse events | Missing follow-up and unreviewed cases |
| Experience | Patient goals, preference, burden, understanding | Caregiver workload, privacy and usability |
| Workforce | Qualified role-specific time and continuity | Ordinary care displacement, training |
| Economics | Total incremental resources and actual budget effect | Patient costs, equipment, transport and support |
| Equity | Coverage and outcomes by relevant local groups | Unknown membership and small samples |

Measure the clinical effect at appropriate follow-up, not only the amount of practice or adherence telemetry. Include nonusers in all-eligible service estimates; distinguish intentional nonuse, missing measurement and inaccessible care. Do not infer independence from a device-derived movement metric. Avoid deploying unvalidated prediction or automatic adjustment in higher-risk contexts.

## 7. First-100-days implementation and proposed exercises

Days 1–30: map referral and waiting pathways, collect baseline functional and access measures, identify patient preferences, accessibility and existing service options. Days 31–60: define clinically authorized scope, information and device validation, comparator, staffing, fallback, evaluation and data governance. Days 61–100: exercise synthetic and controlled workflows; undertake bounded prospective evaluation only with appropriate local authorization. Months 4–12: reassess functional outcomes, sustained participation, cost, equity and service capacity. Progress only if evidence and actual response capability justify it.

Proposed acceptance scenarios, not performed tests: patient cannot operate device; hearing or vision barrier; incorrect patient profile; sensor detached; wearable data delayed; movement falsely classified; unsupported plan change; conflicting clinician and system plan; patient stops participation; caregiver unavailable; connectivity lost; device battery failure; inaccessible language; equipment not delivered; therapist review queue overloaded; patient transfers to in-person care; goals change; outcome assessment missing; model version changes adaptation behavior; ordinary-care appointment capacity displaced.

For each exercise record expected behavior, authorized owner, independent observations, fallback, unresolved obligations, time and effects on other services. Require clinically appropriate response, not simply a generated message.

## 8. Decision and future horizon

Rehabilitation is a central opportunity for abundant medical intelligence because it extends useful support beyond a brief encounter. Advance capable assistive systems as comparative evidence and operational readiness improve, while preserving choice and physical assessment where needed. Neither a favorable noninferiority result nor monitoring adherence alone supports automatic therapist substitution. The test of Healthcare 2040 is whether people recover, participate and live better, with less avoidable burden.

## References

[^hc-e202]: Kim S, Park SW, Jeong T, Kang MS, Kim DY. AI-driven cognitive telerehabilitation for stroke: a randomized controlled trial. Front Neurol. 2025;16:1636017. https://doi.org/10.3389/fneur.2025.1636017 ; https://pubmed.ncbi.nlm.nih.gov/40895105/. [Canonical E202](../../evidence/SOURCES.md#e202). Direct PubMed abstract and bibliographic record plus indexed primary full-text passages (Methods, eligibility, sample size and noninferiority results) inspected 2026-12-06. Direct PMC blocked. 63 randomized, 55 completed, participants with major sensory/digital barriers excluded; final analysis required at least 16/24 sessions. Four-point K-MMSE2 margin; selected short-term cognition endpoint only. Independent methods and missing-data appraisal pending.

[^hc-e696]: Cramer SC et al. Efficacy of Home-Based Telerehabilitation vs In-Clinic Therapy for Adults After Stroke: A Randomized Clinical Trial. JAMA Neurol. 2019;76(9):1079–1087. https://doi.org/10.1001/jamaneurol.2019.1604 ; https://pubmed.ncbi.nlm.nih.gov/31233135/. [Canonical E696](../../evidence/SOURCES.md#e696). Direct PubMed metadata, abstract and disclosures checked 2026-12-06; direct PMC blocked. 124 participants at 11 US sites; matched-dose arm-motor therapy, adjusted noninferiority analysis with primary ITT population. Patent/licensing and related interests disclosed by several authors. Conventional therapist-involved telerehabilitation, not isolated AI effect or general superiority. Full independent appraisal pending.

[^hc-e205]: Shehzadi K, Tătaru T. Effectiveness of Telerehabilitation Versus Conventional Rehabilitation on Motor Function and Activities of Daily Living After Stroke: A Systematic Review of Randomized Controlled Trials. NeuroRehabilitation. 2026;59(3):473–484. https://doi.org/10.1177/10538135261478641 ; https://pubmed.ncbi.nlm.nih.gov/42610950/. [Canonical E205](../../evidence/SOURCES.md#e205). Direct PubMed metadata and abstract opened 2026-12-06. Four randomized trials, 226 randomized, heterogeneous content/dose, very low certainty for motor and daily-living outcomes as rated by review authors. Includes the Cramer trial; do not treat it and review as independent primary studies. Full review and independent appraisal pending.

[^hc-e697]: Choi SI, Lee W, Yang HW, et al. A mobile-based multimodal monitoring system with clinician feedback for home rehabilitation after stroke: a randomized clinical trial. J Neuroeng Rehabil. Published 23 October 2026. https://doi.org/10.1186/s12984-026-02197-y. [Canonical E697](../../evidence/SOURCES.md#e697). Direct publisher accepted-article HTML abstract, metadata and conflict disclosure opened 2026-12-06. Early citable version subject to final editing. 120 randomized; 110 with available data included in primary analysis, remaining missing postintervention outcomes imputed as described. Bundled wearables, self-report and weekly clinician feedback, not AI-specific benefit; one author disclosed stock options. Full methods, supplement, final-version and independent appraisal pending.
