# Respiratory care: reliable testing, appropriate diagnosis and sustained functional support

Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance. 6 December 2026. Proposed implementation and evaluation programme, not clinical advice, a diagnostic or treatment protocol, or deployment authorization.

## 1. Start with the care gap

WHO's June 2026 COPD fact sheet cites modeled global estimates of 3.4 million COPD deaths in 2023, around 6% of total deaths. The disease burden is not the fraction preventable by software. WHO also describes limited availability of spirometry in lower-resource settings and the role of appropriate medicines, prevention and rehabilitation.[^hc-e715] Build the pathway around actual access to diagnostic testing, qualified care and sustained function. Better interpretation of an unavailable or technically inadequate measurement cannot solve the access problem.

## 2. Three complementary trials

| Study | Finding | What it does not establish |
|---|---|---|
| SPIRO-AID, 2025 | Preferred diagnosis agreement improved by 9.0 percentage points (95% CI 4.5–13.3); COPD subset 15.9 points (9.0–22.7). | Patient outcomes, universal diagnostic performance or autonomous diagnosis. [^hc-e712] |
| Pinnock, 2013 | First COPD admission adjusted HR 0.98 (95% CI 0.66–1.44), no demonstrated benefit from telemonitoring added to the same clinical service. | Equivalence, or impossibility of benefit from differently organized services. [^hc-e713] |
| Holland, 2017 | 166 randomized; structured home rehabilitation noninferior on short-term six-minute walk distance, difference 18.6 m (95% CI −3.3 to 40.7). | Autonomous rehabilitation or durable functional noninferiority. [^hc-e714] |

The interpretation trial randomized 234 clinicians but analyzed an assessment completed by 133 (67 assisted, 66 control). It used 50 existing patient records; participants made predictions through an online platform. The 57% assessment completion requires analysis of selective completion. Improvement in technical quality assessment and differential diagnosis was reported, but not in pattern interpretation or clinician confidence. Several authors were affiliated with the manufacturer; full disclosures, analysis and missing-data strategy require appraisal.[^hc-e712] Do not translate the mean clinician score into the proportion of actual patients correctly diagnosed.

The monitoring trial enrolled people with prior COPD admissions and did not demonstrate longer time to first admission or better health-related quality of life. Both groups had access to the same clinical service. The confidence interval allows material benefit or harm; a null superiority result is not equivalence.[^hc-e713]

The home rehabilitation comparison included a physiotherapist home visit and seven weekly telephone contacts, rather than a standalone app. Long-term functional noninferiority was not established. The indexed final publisher article distinguishes 12-month intention-to-treat (−5.1 m, 95% CI −29.2 to 18.9) from programme-completer per-protocol (−29 m, 95% CI −54 to 4) estimates, home minus centre. Both fail to exclude inferiority; these are distinct analysis populations in one trial, not conflicting reports or independent studies. Independent full-text appraisal remains pending.[^hc-e714]

## 3. Operational pathway

| Stage | Required service | Proposed AI contribution | Evidence of completion |
|---|---|---|---|
| Access | Affordable, accessible assessment and physical testing | Scheduling, records preparation, navigation | Appropriate assessment received, including conventional route |
| Acquisition | Competent testing, equipment quality control, relevant context | Quality flags and data checks | Source trace and qualified assessment of test usability |
| Interpretation | Authorized clinical review and differential diagnosis | Versioned advisory interpretation | Reviewed result with uncertainty and documented next action |
| Treatment planning | Clinical assessment, patient preferences, lawful authority | Source-grounded preparation and explanation | Agreed appropriate plan, not an automatically generated prescription |
| Rehabilitation | Qualified assessment, accessible supervised or structured alternatives | Scheduling, materials, progress capture | Actual participation and clinically meaningful function |
| Deterioration | Staffed escalation and urgent care | Signals and prioritization within approved scope | Timely assessed concern and appropriate response |
| Longitudinal follow-up | Named responsible service, updated plan and continuity | Reminders and coordination | Verified review and unresolved obligations owned |

Use separate states for measurement recorded, technically usable, interpreted, clinical diagnosis confirmed, treatment agreed, service received and follow-up completed. Store source time and version, units, testing conditions, provenance and uncertainty. A model's confidence cannot override inadequate acquisition or missing context. Changes in equipment, software, population and testing protocol are versioned evidence questions.

## 4. Compare actual alternative services

Proposed arm A: improve conventional test access, staff training, templates and referral coordination. Arm B: add validated AI-assisted interpretation with the same acquisition and receiving service. Arm C: improve rehabilitation accessibility with qualified home/hybrid support. Arm D: combine components only after assessing their interactions and capacity. A monitoring intervention is an additional separate decision, not a mandatory feature of any arm.

Use controlled reader assessment to identify technical improvement, followed by appropriately approved prospective comparison of actual appropriate diagnoses and care. Prespecify eligibility, case mix, reference standard, assessor independence, outcome definitions, missingness, harms, subgroup coverage, model/version and actual exposure. Distinguish all invited, all eligible, tested, technically interpretable, reviewed and clinically resolved patients. For clinician-randomized tests, retain clinician and case clustering; do not treat all ratings as independent.

Measure functional recovery and patient experience independently of test interpretation. An increased referral count may indicate improved recognition, overdiagnosis or changed practice; adjudicate clinical appropriateness and follow through to receiving capacity. A digital interaction is not necessarily a completed clinical service.

## 5. Receiving capacity and economics

Fictional example: 100 eligible referrals per week, 80 test slots, 60 qualified reviews, 45 appropriate downstream appointments, assuming each completed case uses one of each resource. With no carryover and no alternate pathways, appropriate complete care is bounded above by 45 per week. If AI frees interpretation capacity from 60 to 90 reviews, this bound remains 45. Raising downstream capacity to 70 raises the arithmetic bound to 70, limited by the assumed available pathway capacities. This is a simple upper bound, not a queue prediction; variation, competing patients, cancellations, appropriateness and shared resources change actual throughput.

For economic appraisal, count test and equipment costs, calibration and training, model/IT expenses, professional review, uncertainty workup, patient travel and accessibility, rehabilitation staff, technical support, fallback, and downstream care. Separate paid time, cash savings, avoidable patient burden and health outcomes. Model opportunity costs in competing service lines. Do not equate an improved test score or a shorter interpretation step with a reduced hospital budget.

## 6. Failure exercises

Proposed scenarios, not executed or passed: missing test; inadequate acquisition; incorrect patient match; wrong units; outdated calibration; missing contextual history; uncertain or conflicting pattern; plausible incorrect AI classification; unreviewed output; patient cannot access digital explanation; referral sent but not accepted; specialist backlog; rehabilitation inaccessible due to travel; home environment unsuitable; failed remote measurement; false reassurance from missing signal; alert overload; out-of-hours receiving service unavailable; software version change; unavailable conventional fallback.

Each exercise requires a predeclared expected safe behavior, actual independent evidence, named accountable owner, scope, recovery and unresolved-risk disposition. Evaluate the burden placed on ordinary care. Never introduce deliberately incorrect diagnostic information into live patient care.

## 7. Implementation horizons

Days 1–30: observe actual care bottlenecks, patient accessibility needs, diagnostic capacity and rehabilitation availability. Days 31–60: agree a conventional comparator, test-quality and provenance contract, clinical authority boundaries, evaluation endpoints and funded receiving capacity. Days 61–100: exercise controlled and silent workflows; only conduct authorized bounded clinical exposure after appropriate review. Months 4–12: reassess access, appropriate diagnoses and management, admissions, function, patient experience, workload and actual costs. Retain unfavorable outcomes and reassess on material changes.

Through 2040, progressively adopt verified improvements to clinical intelligence while protecting physical, human and institutional capacity. Resource-constrained settings should consider shared access to suitable testing and qualified review before investing in complex remote infrastructure. Local law, professional standards and patient preference determine actual care arrangements; no fixed autonomy date is proposed.

## References

[^hc-e712]: Doe G, Banya W, Edwards G, et al. AI-Assisted Spirometry Interpretation in Primary Care: A Randomized Controlled Trial. NEJM AI. 2025;2(8):AIoa2400804. https://doi.org/10.1056/AIoa2400804 ; https://pubmed.ncbi.nlm.nih.gov/42932578/. [Canonical E712](../../evidence/SOURCES.md#e712). Direct PubMed metadata, affiliations, Methods and Results abstract opened 2026-12-06. Randomized clinicians interpreting 50 historical records; 133/234 randomized clinicians completed assessments. Some authors affiliated with ArtiQ. No patient-level intervention or clinical outcome estimate; attrition and full analysis require independent appraisal.

[^hc-e713]: Pinnock H, Hanley J, McCloughan L, et al. Effectiveness of telemonitoring integrated into existing clinical services on hospital admission for exacerbation of chronic obstructive pulmonary disease: researcher blind, multicentre, randomised controlled trial. BMJ. 2013;347:f6070. https://doi.org/10.1136/bmj.f6070 ; https://pubmed.ncbi.nlm.nih.gov/24136634/. [Canonical E713](../../evidence/SOURCES.md#e713). Indexed primary PubMed abstract and BMJ primary article Results/Discussion plus university bibliographic record checked 2026-12-06; direct PubMed and publisher opening blocked. Same clinical care available to both groups. Wide interval; null superiority finding is not equivalence. Not AI-specific evidence.

[^hc-e714]: Holland AE, Mahal A, Hill CJ, et al. Home-based rehabilitation for COPD using minimal resources: a randomised, controlled equivalence trial. Thorax. 2017;72(1):57–65. https://doi.org/10.1136/thoraxjnl-2016-208514 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC5329049/. [Canonical E714](../../evidence/SOURCES.md#e714). Rechecked 2026-12-06 using indexed final publisher HTML (abstract and per-protocol Results paragraph; https://thorax.bmj.com/content/72/1/57.full) and indexed PubMed abstract. The 12-month 6MWD estimates are from different analysis populations: intention-to-treat −5.1 m (95% CI −29.2 to 18.9); programme-completer per-protocol −29 m (95% CI −54 to 4), home minus centre. Both fail to exclude inferiority; no contradiction in the reported contrasts. Direct full-text access and independent appraisal remain outstanding. Not an AI trial.

[^hc-e715]: World Health Organization. Chronic obstructive pulmonary disease (COPD). Fact sheet, 10 June 2026. https://www.who.int/news-room/fact-sheets/detail/chronic-obstructive-pulmonary-disease-%2528copd%2529. [Canonical E715](../../evidence/SOURCES.md#e715). Direct official HTML Key facts, Overview, Treatment and WHO response opened 2026-12-06. WHO cites GBD 2023 for estimated 2023 deaths; underlying statistical model not appraised. Burden is not a forecast or AI-preventable fraction.
