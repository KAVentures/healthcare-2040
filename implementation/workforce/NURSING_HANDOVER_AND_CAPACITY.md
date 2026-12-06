# Nursing handover, dependable information and bedside capacity

Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance. 6 December 2026. Proposed implementation guide and source recheck, not a staffing standard, clinical protocol, patient-outcome estimate or deployment authorization.

## 1. Why nursing requires its own design

A service designed to reduce physician documentation burden cannot simply be transplanted into nursing. Nursing work includes longitudinal observation, physical care, medication administration under local authority, escalation, coordination, continuity and patient relationships. The design objective is reliable care and useful time, not merely fewer note minutes. Evaluate both the role that saves time and the role that absorbs new work.

## 2. Targeted evidence recheck

A three-hospital Taiwanese implementation compared September 2024 nursing handover logs with October–December 2024 logs after LLM integration. Table 8 reported a pre-versus-post difference of 63.48 seconds (95% CI 53.81–73.16) in document completion time. This is an observed adjusted time comparison, not a randomized treatment effect or measured patient benefit. The authors report insufficient logging of failures and retries, no nurse-level clustering, no formal reference-standard fidelity evaluation and no acuity-stratified analysis.[^hc-e678]

The paper's architecture was modified during development: generated structured vital signs occasionally contained an undocumented value, so the authors removed that use and displayed vital signs directly. This supports evaluating deterministic source presentation as a serious alternative to generation for structured clinical observations. It does not establish a general model error rate or prove that narrative generation is safe.[^hc-e678]

### Economic extraction and reconciliation

Table 10 lists the following monthly aggregate estimates. The authors use 160 hours per FTE-month.

| Month | Hours, low–high | Table FTE-equivalent, low–high |
|---|---:|---:|
| October 2024 | 474–962 | 2.96–6.01 |
| November 2024 | 484–981 | 3.02–6.13 |
| December 2024 | 478–970 | 2.99–6.07 |

Across these months, the table envelope is 474–981 hours, with approximately 2.96–6.13 FTE-equivalent. Calculating the two endpoints independently gives 474/160 = 2.9625 and 981/160 = 6.13125. The discussion gives about 0.7–1.8 FTE/month in a sentence about all three hospitals; that corresponds more closely to the range for one hospital and conflicts with the aggregate table. We retain the table-derived range and flag the discrepancy for independent review, rather than silently changing the source. These are modeled documentation-time opportunities, not actual eliminated posts. Their extrema construction is not a statistical interval.[^hc-e678]

A November 2026 published trial protocol describes a pragmatic stepped-wedge, unit-randomized comparison in three inpatient medical/surgical units, with documentation time per shift hour as the primary endpoint. It illustrates the feasibility of an embedded study design; the protocol does not report comparative effectiveness.[^hc-e679]

For the conventional comparator, a 2021 Queensland staffing-policy study followed 27 intervention and 28 comparison hospitals. The staffing-linked analysis used 36 hospitals with reliable staffing measures. One fewer patient per nurse was associated with mortality OR 0.93 (95% CI 0.86–0.99), readmission OR 0.93 (0.89–0.97), and length-of-stay IRR 0.97 (0.94–0.99). Policy assignment was nonrandom, staffing was survey-derived and the estimates are not universal thresholds or evidence about AI.[^hc-e680]

## 3. Design handover as transfer of responsibility

A generated draft is not a completed handover. Separate these system states:

| State | Required evidence | Failure response |
|---|---|---|
| Source assembled | Patient, encounter, time, provenance and authorized access | Stop or mark missing/conflicting data |
| Draft available | Version and input scope; distinguish narrative suggestions | Do not publish as verified |
| Sender reviewed | Clinician attestation appropriate to scope, correction trail | Preserve unresolved issues |
| Recipient received | Identified responsible person or approved receiving role | Route through locally authorized fallback |
| Responsibility accepted | Time and explicit scope of assigned tasks | Keep outstanding obligation visible |
| Care delivered | Evidence of actual action or documented reason for noncompletion | Reconcile and escalate according to local protocol |

Do not infer completion from a signed note or acknowledged message. Retain the source time and age of observation. Do not invent a value from a missing observation or treat a summary of yesterday's state as current. Directly display authorized numeric measurements and their units, timestamps and status; deterministic transformations must themselves be tested. Narrative compression should be source-linked, distinguish uncertainty and preserve clinically material exceptions.

## 4. Compare meaningful alternatives

1. Optimize current handover with a shorter structured template, direct data display and protected overlap time.
2. Add deterministic source assembly without generated interpretation.
3. Add a constrained narrative drafting component with nurse review and direct structured values.
4. Evaluate broader workflow redesign only when each component and interaction are locally authorized and assessed.

The correct comparator is the feasible service, not an unnecessarily laborious baseline. Test the value of the generation component against source assembly alone. Measure the effect of replacing unnecessary duplication separately from adding AI. Maintain an accessible, trained fallback that can carry clinically necessary work.

## 5. Turn time release into actual capacity

Measure all eligible handovers and shifts, not just successful drafts. Separate initial preparation, source gathering, waiting, review, revision, verbal transfer, recipient clarification, escalation, downstream rework and technical support. Record paid and unpaid time separately, avoiding overlap double count. Stratify by ward, shift, acuity, role, staffing and patient communication needs.

Do not convert minute savings directly into staffing reductions. A ward can save ten minutes on each of six handovers without creating one hour of uninterrupted qualified bedside coverage at a useful time. A staffing or budget decision must separately assess workload, skill mix, staffing law, physical tasks, concurrent care, ordinary-care reserve, staff preferences and patient outcomes.

Fictional worked example: 18 handovers save three minutes of document preparation each (54 minutes). Review and clarification add 18 minutes; downtime contingency and support add another six. Net nonoverlapping workload release is 30 minutes per modeled shift. If it is fragmented into six separate five-minute intervals, a 25-minute uninterrupted bedside task cannot be scheduled from these fragments alone. The result is a time accounting estimate, not a staffing requirement. Protect released minutes for locally chosen unmet care, training or recovery when feasible and measure whether that benefit occurs.

## 6. Evaluation and safety measures

Before rollout, define an accountable nursing lead, clinical safety owner, independent evaluator, information governance and operations lead. Design the evaluation with patients and staff. Consider a ward-cluster or stepped-wedge design when operationally appropriate; register randomization, secular trends, contamination, implementation exposure, time-of-day differences and missingness. Small numbers of clusters require particular attention to statistical inference. Do not treat protocol publication as evidence of benefit.

| Domain | Proposed outcome | Separate balancing measure |
|---|---|---|
| Workload | Total nursing task minutes per eligible shift hour | Unpaid time, role-shifted work, interruptions |
| Handover fidelity | Clinically material omissions, unsupported facts, temporal/unit errors | Independent review coverage and disagreements |
| Continuity | Appropriate task acceptance and completion | Delay, missed obligations, duplicate actions |
| Nursing care | Locally defined necessary care delivered, patient experience | Missed care, skill mix, staff strain |
| Clinical outcomes | Prespecified patient safety outcomes with ascertainment | Missing follow-up, case mix, rare harms |
| Economics | Measured incremental resource use and actual budget effect | Support, review, training, exit, fallback |
| Equity | Coverage and outcomes by relevant ward/patient group | Unknown membership, communication barriers |

Retain an all-eligible exposure registry, including unavailable or rejected generations and conventional routes. Sample independent source comparisons and receiving-side evidence, not merely edit counts. Absence of edits is not a verified correct draft. A model version change warrants documented reassessment proportional to risk.

## 7. First-100-days delivery and scenario tests

Days 1–30: observe handovers, inventory source fields and unresolved obligations, record staffing and missed-work baselines, select conventional and AI comparators. Days 31–60: specify approved data and review boundaries, directly displayed fields, source provenance, test cases, protected fallback and workload accounting. Days 61–100: exercise synthetic and silent workflows; if authorized, evaluate bounded real use under clinical and privacy governance. Reassess after several months, not just at initial adoption. Do not expand if the receiving team cannot manage the work or required safeguards are not met.

Proposed stress cases: wrong patient context; old observation; missing measurement; wrong unit; undocumented value; conflicting notes; unconfirmed order; late result; duplicate task; interrupted verbal handover; recipient absent; missing acceptance; escalation queue overloaded; shift-boundary outage; patient communication preference omitted; unavailable interpreter; AI draft accepted without review; new model version changes output schema; simultaneous correction; and ordinary-care work displaced by review. These are specified scenarios, not tests already passed.

## 8. Decision rules

Scale only an authorized service whose independently evaluated outcomes justify it relative to feasible alternatives. Do not reduce staffing using documentation metrics alone. Preserve the ability to adopt substantially better AI as capability and assurance improve, while keeping clinically necessary physical and relational work feasible. Document uncertainty and publish adverse or null findings.

## References

[^hc-e678]: Chen RJ, Wu MS, Tsai LW, Chang SS, Shen Hsiao ST, Lo YS. Integrating a Large Language Model to Streamline Nursing Handover Documentation Across Multiple Hospitals in Taiwan: Development and Implementation Study. J Med Internet Res. 2026;28:e81604. https://doi.org/10.2196/81604 ; https://pubmed.ncbi.nlm.nih.gov/41819121/. [Canonical E678](../../evidence/SOURCES.md#e678). Direct publisher HTML metadata, Methods, Results, Tables 8 and 10–11, Discussion and Limitations checked 2026-12-06. One month preintegration and three months postintegration; documentation log comparisons, no randomized patient outcomes. Table 10 aggregate FTE values differ from discussion summary; retain table and arithmetic, not staffing reductions. Structured vital-sign generation was abandoned following observed hallucinations; formal fidelity and reliability evaluation absent.

[^hc-e679]: Wieben A, Pfaff J, Baumann MR et al. Protocol for an EHR-embedded pragmatic randomized controlled trial of ambient AI to reduce nursing staff documentation time. Contemp Clin Trials. 2026;172:108534. Published online 19 November 2026. https://doi.org/10.1016/j.cct.2026.108534 ; https://pubmed.ncbi.nlm.nih.gov/43057368/. [Canonical E679](../../evidence/SOURCES.md#e679). Direct PubMed metadata and abstract checked 2026-12-06. Published trial protocol, not comparative results. Unit-randomized closed-cohort stepped wedge, three inpatient medical/surgical units; NCT07456241. Vendor staff participated in project workgroups; authors report trial not vendor funded. No effect claim.

[^hc-e680]: McHugh MD, Aiken LH, Sloane DM, Windsor C, Douglas C, Yates P. Effects of nurse-to-patient ratio legislation on nurse staffing and patient mortality, readmissions, and length of stay: a prospective study in a panel of hospitals. Lancet. 2021;397(10288):1905–1913. https://doi.org/10.1016/S0140-6736(21)00768-6 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC8408834/. [Canonical E680](../../evidence/SOURCES.md#e680). Direct PMC full text metadata, methods and Tables 3–4 opened 2026-12-06. Nonrandom prospective panel of 27 intervention and 28 comparison hospitals; staffing-linked subset 36 hospitals. Conventional staffing policy, not AI or universal staffing threshold. Survey and residual confounding limits; independent appraisal pending.
