# Home dialysis as an accountable connected-care service

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026 | Proposed implementation and evaluation design, not clinical advice, a validated protocol or authority to change dialysis treatment. Review with local nephrologists, dialysis nurses, patients, caregivers, methodologists, information-security teams and commissioners.

## Why this extension matters

The existing [kidney care and decision support guide](KIDNEY_CARE_AND_DECISION_SUPPORT.md) distinguishes inpatient injury, community CKD and transplant care. Its evidence illustrates why notification and recommendation implementation must be separated from health outcomes.[^hc-e707][^hc-e708] Home dialysis requires an additional architecture: care delivered partly by the patient in their own environment, sustained over months or years, with physical supplies, equipment, training, clinical assessment and an accountable receiving service. The new [targeted source discovery and appraisal queue](../../research/evidence-reviews/2026-home-dialysis-discovery.md) identifies promising but conflicting comparative evidence; two source-checked, narrowly scoped abstract observations are now registered, with independent appraisal pending; the remaining candidates are not approved effectiveness claims.

## Source-checked evidence boundaries

The cluster trial's first primary composite did not differ between groups, whereas the second composite occurred earlier with conventional APD. Its secondary death component favored monitoring (55 conventional versus 33 monitored; abstract sHR 1.69, 95% CI 1.39–2.05).[^hc-e749] This is neither an isolated AI effect nor independently appraised evidence. The 2026 synthesis separated randomized and nonrandomized studies: hospitalization IRR 0.73 (95% CI 0.58–0.92) in four nonrandomized studies, very uncertain randomized evidence and author-assessed low overall certainty; randomized technique-failure OR 1.07 (0.37–3.08).[^hc-e750] The review includes the preceding trial. Preserve endpoint differences and uncertainty, rather than counting both publications as independent confirmations. See the linked appraisal queue for exact source limitations and claim IDs C433–C437.

## Service boundary and accountability

This design applies to proposed evaluation of remote monitoring and bounded AI assistance in an established home dialysis service. It does not choose dialysis modality, prescribe dialysis, interpret an individual patient's symptoms, specify urgent clinical thresholds, or change treatment settings. Clinical criteria, escalation times and authority must be set by locally qualified professionals and validated for the intended use.

| Service stage | Accountable party | Information and deliverable | Explicit failure pathway |
|---|---|---|---|
| Informed treatment choice | Kidney care clinician and patient | Available options, individual preferences, communication needs and clinical suitability | Offer qualified discussion; unresolved choice is not consent |
| Enrollment and training | Dialysis team | Verified identity, patient training, authorized equipment, contact plan and accessibility assessment | Provide assisted training or alternative delivery; no exclusion based solely on digital skill |
| Home treatment | Patient and authorized clinical service | Time-stamped equipment data, patient reports, provenance, units and transmission status | Approved clinical contingency for missing data or failed equipment |
| Review | Named qualified recipient | Review queue, episode identity, source integrity, documented disposition | Escalate unowned, stale or contradictory observations; no silent clearance |
| Clinical response | Responsible clinician | Verified clinical context, assessment, decision and patient communication | Use independently accessible human pathway and urgent-care arrangements |
| Closure | Receiving service | Confirm agreed action actually delivered and subsequent follow-up | Maintain open obligation until evidence of completion or documented handover |
| Learning | Service safety lead | Outcomes and harms with denominators, missingness and patient feedback | Investigate signals, pause affected component and preserve care |

Equipment telemetry, patient-reported experience and professional interpretation are three separate data classes. A receiving acknowledgment is not clinical review. A clinical recommendation is not an implemented treatment. A transmission gap is not a physiological observation. Never allow a generic model or its confidence score to silently authorize changes to an individual's care.

## Technical reference architecture

Proposed sequence: validated device gateway → patient and equipment binding → event ingestion → immutable provenance record → availability and data-quality check → authorized service worklist → clinician decision record → confirmed patient contact and delivery → longitudinal outcome register.

Maintain separate records for the observation (device ID, episode ID, time of collection, time received, unit, data quality, missingness, source version), patient report (author, time, intended recipient, language, uncertainty), interpretation (version, authorized task, input links, exclusions, uncertainty) and decision (accountable clinician, reason, time, communicated action, follow-up owner). Never overwrite a historical observation with a model-generated interpretation. For offline use, the local service must be able to operate without assuming the telemetry platform is available.

Proposed AI functions begin with workflow organization, translation assistance with review, evidence retrieval, summarizing provenance and highlighting unresolved obligations. A later model-based risk function requires separate intended-use and comparative evaluation. No autonomous prescription, device-control permission or treatment escalation follows from a successful summarization trial. Every write permission must be independently authorized and reversible where technically and clinically possible.

Separate supplier accounts from clinical identity, preserve exportable structured records, prohibit secondary model training on identifiable clinical data without appropriate authorization, and contractually require service continuity during supplier withdrawal. A tested contingency must be independent of the failing dependency. A model service outage must not remove access to the underlying observations, professional contact or essential treatment.

## Proposed comparative evaluation

Do not compare a staffed remote service against an intentionally under-resourced alternative. Establish the best feasible conventional home service first. The evaluation question is whether adding remote monitoring changes meaningful outcomes, and, separately, whether adding an AI component improves an already functioning monitoring service. The candidate evidence dossier identifies randomized, observational and synthesis sources to appraise before final protocol registration.

| Arm | Service | Causal question |
|---|---|---|
| A | Locally approved home care with ordinary follow-up, qualified escalation and equipment support | Reference service, no removal of necessary care |
| B | A plus structured telemetry, accountable review and accessible response | Incremental benefit and workload of monitoring-enabled service |
| C | B plus bounded and versioned AI support | Incremental contribution of AI, not the combined package effect |

If A and B have already become locally established standard care, do not withdraw B merely to create a comparator. Compare C against B, or evaluate changes to B against its credible local alternative. Cluster allocation may be appropriate when teams share workflows; a qualified statistician must prespecify allocation, clustering, analysis, sample size, endpoint hierarchy and missing-data handling. Preserve all enrolled participants, including transfer, death, discontinuation and technology failures. Do not select only active users or successful transmissions.

Specify the primary patient-important endpoint and follow-up horizon before data collection. Possible outcomes for independent protocol design include unplanned admission, days alive and at home, meaningful life participation, treatment burden, patient-reported experience and serious adverse events. The protocol must define recurrent admission counts separately from time to first admission, technique transfer separately from death, and observation windows separately from calendar deployment periods. Report uncertainty and distinguish nonsignificance from equivalence. If rare harms cannot be reliably assessed, state this explicitly.

### Core measurement dictionary (proposed)

| Measure | Numerator or observation | Denominator / unit | Interpretation |
|---|---|---|---|
| Enrollment reach | Eligible people offered accessible participation | All eligible people, by subgroup | Access, not clinical benefit |
| Data availability | Expected treatment records received and linked | Expected records under the approved schedule | Missingness is a service outcome, not normal physiology |
| Timely review | Eligible observations reviewed within locally approved target | All eligible observations, including delayed uploads | Process, not benefit |
| Resolved obligation | Clinically relevant follow-up completed and verified | All independently identified follow-up obligations | Actual care delivery |
| Admissions | Adjudicated admissions with stated definition | Person-time at risk or randomized participants for first-event analysis | Do not merge estimands |
| Treatment burden | Prespecified patient-reported instrument and time requirement | Enrolled people and observed/missing instrument responses | Include family/caregiver burden where authorized |
| Workload | Review, contact, troubleshooting, training and rework time | Staff hours per active patient-month and eligible patient-month | Report staff type and displaced care |
| Safety | Prespecified harms independently adjudicated | All exposed/assigned participants with observation coverage | Report unobservable cases and uncertainty |

## Financing and capacity

A remote service is not merely a software license. Proposed resource accounts include equipment acquisition, connectivity support, logistics, trained nursing time, clinician escalation, security, accessibility, maintenance, integration, backup channels and patient time. Compare all arms on a consistent horizon. Report actual avoidable expenditures separately from allocated staff time, freed capacity, utilization changes and patient/family costs. Test whether any released capacity is usable for other necessary care.

Illustrative workload identity, not a forecast: for N monitored patient-months, mean eligible review events per patient-month q, mean minutes per review t, expected staff hours for review = N × q × t / 60. Add separate measured terms for enrollment, exceptions, patient contacts, troubleshooting and audit; do not treat them as included unless the time study actually measures them. If arrival peaks exceed staffed service capacity, reduce scope or increase capacity rather than creating an unowned queue. Monitor response completion and displacement from existing services, not simply queue clearance.

## First 100 days (proposal)

| Period | Deliverable | Gate |
|---|---|---|
| Days 1–30 | Co-design with patients and nephrology teams; map current workflow, burden, data access, clinical authority and alternative channels | No unsupported clinical claims; approved human fallback and protected participation |
| Days 31–60 | Validate data identity, provenance, portability, equipment failure response, staffing and accessibility using synthetic cases | Independent clinical and technical review; no patient exposure from simulation alone |
| Days 61–100 | If local governance approves, bounded prospective evaluation with predefined comparison and endpoints | Review actual missed follow-up, harms, costs and equity; no automatic expansion |
| Later | Consider incremental AI component and multi-site evaluation | Evidence of benefit, reliable fallback, protected choice and independently assessed safety |

## Proposed stress cases

1. An observation arrives after the clinically relevant period: preserve both timestamps and use the approved delayed-data pathway.
2. Identical device identifiers appear under two episodes: prevent cross-patient merging until identity is verified.
3. Data fail to transmit but the patient reports concern: preserve an independently accessible clinical contact route.
4. A clinician acknowledges an item without documenting a disposition: retain the open obligation.
5. The patient and device record appear inconsistent: do not infer which is correct from model confidence.
6. Language assistance introduces a material ambiguity: require verified communication by an appropriate human service.
7. The patient declines monitoring: preserve ordinary care and available modality discussion.
8. An update changes the event format: quarantine unvalidated mapping, preserve original data and maintain clinical service.
9. A clinician leaves the team: reassign obligations with receiving confirmation.
10. A supplier terminates access: test retrieval, export, backup contact and continuity before dependency is accepted.
11. A dashboard displays reassuring averages despite missing records: report missingness explicitly, not as success.
12. A patient transfers modality or dies: retain the assigned cohort and prespecified outcome disposition.
13. A family member has a linked account but uncertain authorization: verify consent and access scope.
14. A model recommends a device change: block unauthorized execution and preserve clinical authority.
15. A pilot reduces clinician workload but increases patient burden: review both rather than claiming net benefit.
16. A service improves contact counts but not the primary patient outcome: preserve the null or indeterminate finding.

Each case is a proposed test, not a successfully executed test or a clinical escalation instruction. Local clinical experts must establish concrete expected responses, simulated inputs and pass/fail criteria.

## Three audience commitments

**Commissioners:** Buy and evaluate the accountable clinical service, not the presence of remote monitoring or AI. Preserve alternatives and fund receiving capacity, accessibility and continuity.

**Professionals:** Use verified data and explicit responsibilities, document the distinction between observation, interpretation, decision and delivery, and keep an independently workable fallback.

**Patients:** You should be able to choose a suitable care arrangement with your team, understand what information is collected, know who is responsible for reviewing it, and reach a human professional when needed. Technology should not make you responsible for interpreting an unexplained signal or managing an unsupported service.

## References

E707–E708 establish the broader kidney decision-support comparison; E749–E750 are source-checked remote-monitoring evidence. None is a trial of the incremental AI arm proposed here.

[^hc-e707]: Wilson FP, Martin M, Yamamoto Y, et al. Electronic health record alerts for acute kidney injury: multicenter, randomized clinical trial. BMJ. 2021;372:m4786. https://doi.org/10.1136/bmj.m4786. [Canonical E707](../../evidence/SOURCES.md#e707).
[^hc-e708]: Aklilu AM, Menez S, Baker ML, et al. Early, Individualized Recommendations for Hospitalized Patients With Acute Kidney Injury: A Randomized Clinical Trial. JAMA. 2024;332(24):2081–2090. https://doi.org/10.1001/jama.2024.22718. [Canonical E708](../../evidence/SOURCES.md#e708).

[^hc-e749]: Paniagua R, Ramos A, Ávila M, et al.; Mexican Nephrology Collaborative Study Group. Remote monitoring of automated peritoneal dialysis reduces mortality, adverse events and hospitalizations: a cluster-randomized controlled trial. Nephrol Dial Transplant. 2025;40(3):588–597. https://doi.org/10.1093/ndt/gfae188 ; https://pubmed.ncbi.nlm.nih.gov/39165115/ [Canonical E749](../../evidence/SOURCES.md#e749). Direct primary abstract and figure descriptions checked; independent full-text appraisal pending.

[^hc-e750]: Radimaher F, Ghafourifard M, Maghalian M. Digital health interventions for hospitalization, serum albumin, and peritonitis in patients undergoing peritoneal dialysis: a systematic review and meta-analysis. Ren Fail. 2026;48(1):2763887. Epub November 24, 2026. https://doi.org/10.1080/0886022X.2026.2763887 ; https://pubmed.ncbi.nlm.nih.gov/43074690/ [Canonical E750](../../evidence/SOURCES.md#e750). Direct primary abstract and figure descriptions checked; independent full-review appraisal pending.
