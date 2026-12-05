# Delivering closed-loop follow-up in an AI-native health service

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

5 December 2026. Proposed implementation playbook. Not a clinical guideline, legal standard, validated workflow, or authorization to deploy. It complements the [result access and responsibility review](../../research/evidence-reviews/2026-result-access-and-responsibility.md), [closed-loop handoff protocol](../../research/evidence-pilots/closed-loop-handoffs/PROTOCOL.md), and [verification-source research](../../research/simulations/unreliable-receipts/README.md).

## 1. What we are trying to change

A health service should know which clinically necessary follow-up remains unfinished, who is responsible, whether patients can participate and whether the receiving service can provide the next step. AI may help reconcile scattered information and identify omitted work, but the intervention is the entire delivery process, not a message-generation model.

The conventional comparator is important. In a US cluster randomized trial of 11,980 patients overdue for follow-up of abnormal cancer screening results, adjusted 120-day follow-up was 22.9% under usual care, 22.7% with EHR reminders alone, 31.0% with reminders plus outreach, and 31.4% with outreach and navigation. The navigation package versus usual care difference was 8.5 percentage points (95% CI 4.8–12.0). This is C197: a specific conventional intervention and process endpoint, not evidence of AI efficacy, mortality benefit or the optimal service for another setting.[^hc-e456] Do not interpret similar point estimates as proof of equivalence or conclude that navigation never helps.

A historical tool evaluation (C303) measured acknowledgement among 146 primary-care physicians in 13 affiliated practices and reported 78% acknowledgement; its separate clinician survey describes self-reported actions, not independently verified completion.[^hc-e650] The CDC hospital diagnostic-excellence guidance (C304) recommends reliable communication to the clinician responsible for follow-up and clarifying responsibility for abnormal findings.[^hc-e651] It is US guidance, not a local legal obligation. Together these sources justify testing the whole pathway and the measurement boundary, not assuming any particular AI architecture works.

## 2. First deployment boundary

Choose one bounded service: for example, nonurgent clinically significant outpatient results or tests pending at hospital discharge. These settings require different ownership arrangements and must not be pooled as interchangeable. Include every eligible original obligation, including patients who do not use a portal, cannot be reached, transfer elsewhere, or have revised care plans. Establish local definitions of clinical indication, urgency, appropriate disposition, authorized responsibility and escalation before evaluation.

Exclude from experimental automation any action without appropriate validation and clinical authorization. Urgent needs remain under established clinical pathways. A failed AI component must not interrupt authoritative result access, responsible clinical assessment or conventional communication. Do not assign new clinical deadlines using these examples.

## 3. Operational workflow

| Boundary | Proposed service action | Evidence before progressing | Failure route |
|---|---|---|---|
| Order or pending test identified | Create linked obligation and accountable owner | Authoritative identity, indication, service and time | Reconcile source; retain pending status |
| Result issued or revised | Match result version to obligation; preserve revision history | Source identity, timestamp, units and status where relevant | Resolve discrepancy under approved process |
| Clinical review | Present source-linked facts, context gaps and possible follow-up for clinician assessment | Accountable review and locally authorized decision | Conventional review route; no automatic closure |
| Patient communication | Offer accessible approved channels, explanation and next step | Actual contact or documented uncertainty and owner | Appropriate outreach/escalation, not portal-only assumption |
| Action requested | Link distinct authorized semantic intent and receiving service | Scope, authority, actual acceptance and availability | Preserve unresolved obligation and current clinical responsibility |
| Action observed | Establish actual action, or appropriate documented decision that no further action is indicated | Independent or appropriately validated evidence; clinical review of changes | Reconcile uncertainty; no blanket retry |
| Outcome assessed | Confirm locally defined disposition and further needs | Independently assessed clinical outcome, remaining obligations | Continue responsible care; record unknown and unresolved outcomes |

Keep the original obligation open for accounting even if its technical task is superseded. A clinically appropriate revised decision is not a failure simply because the original action was not performed. Record the reason and evaluate appropriateness independently. Patient choice and refusal require respect and appropriate documented follow-up, not automatic classification as missed care.

## 4. Division of work

The following is a proposed allocation, not a universal staffing policy.

| Role | Responsibility |
|---|---|
| Clinical service owner | Defines eligible obligations, clinical scope, deadlines and fallback; approves changes |
| Responsible clinician or designated team | Assesses indication, uncertainty, patient needs and appropriate next clinical action |
| Coordination staff | Resolve contact barriers and service scheduling within authorized scope |
| Receiving service | Confirms actual acceptance, capacity, performed actions and unresolved needs |
| Technical team | Maintains source linkage, versioning, failure behavior, observability and access controls |
| Evaluation team | Independently samples eligible obligations, adjudicates outcomes and reports limitations |
| Patient partners | Co-design accessible communication, choice, feedback and escalation without assuming clinical ownership |

AI may prepare a worklist, retrieve authorized source evidence, draft communication or identify discrepancies for review. Each proposed capability has a version, scope, known limitations and independent evaluation. Do not count manual review as eliminated simply because it moves to another person or department.

## 5. Daily operating routine

At the start of the operational cycle, reconcile new and revised results with the complete original roster. Review pending work, ownership gaps and known interruptions. Identify clinical priorities under locally approved criteria, rather than relying on a model-generated severity score. Route conflicting identity or source evidence to an accountable person.

During the cycle, distinguish delivery, review, planned action, accepted action and actual outcome. Confirm that follow-up is possible in the receiving service; record unresolved capacity. If a patient does not use a portal or cannot be reached, preserve the approved alternative route and clinical responsibility. Where an electronic status conflicts with actual evidence, maintain uncertainty and use current clinical judgment; never treat a missing acknowledgement alone as authorization to repeat care.

At handoff, transfer the unresolved roster and explicit ownership evidence. A sender's message is not proof of receiver acceptance. Before reporting completion, reconcile action and outcome evidence, retaining missing observations and corrections. At service review, assess delays, near misses, ordinary-care displacement and patient feedback without using a reduction in alerts or open records as a standalone success measure.

## 6. Fault scenarios for tabletop evaluation

| Fictional case | Evidence question | Desired service behavior |
|---|---|---|
| A result is revised after the first notification | Was the revision linked and clinically reassessed? | Retain history; new review under local policy |
| A referral is marked sent, receiver cannot find it | Did the actual receiving action occur? | Reconcile identity and status; preserve responsible owner |
| Two dashboards report the same completed action | Do they derive from the same upstream record? | Verify shared provenance; no double credit |
| Patient viewed a result but has no accessible explanation | Is communication or understanding established? | Provide approved accessible support without assuming action |
| Patient declines a proposed step | Is the decision informed and clinically reassessed? | Respect choice and document appropriate disposition |
| Service accepts request but cannot schedule it | Does acceptance hide an actual capacity gap? | Keep unresolved need and appropriate escalation visible |
| An AI-generated task list omits an eligible result | Is the reference roster independent of AI flags? | Detect omission; preserve conventional workflow |
| Technical system unavailable at handoff | Can necessary care continue without it? | Approved fallback and accountable transfer |
| Independent evidence unavailable at cutoff | Is unknown incorrectly counted as complete? | Record missingness and unresolved responsibility |
| Outreach improves follow-up but overwhelms a receiving queue | Is ordinary care displaced? | Review staffing, capacity and local stop criteria |

All cases are proposed exercises, not verified deployed behavior. Use fictional records and nonclinical effects in failure injection. Do not intentionally degrade actual patient care for an experiment.

## 7. Comparative evaluation design

A three-arm design can separate effects of workflow reform from AI:

- A: existing approved care, with all required safeguards retained.
- B: optimized conventional coordination, including an independently enumerated roster, ownership, active outreach, appropriate escalation and receiving capacity.
- C: B plus the versioned AI capability, with equivalent clinical permissions, fallback and resource rules.

The B–A contrast concerns service reform, while C–B concerns the incremental AI package. A comparison of C with A alone cannot isolate AI's contribution. These are design proposals, not a claim that the historical trial used these arms. Before choosing assignment unit, map shared staff, receiving queues and data systems; cluster assignment or another suitable controlled design requires qualified statistical review. Preserve assigned-arm analysis, actual exposure, version changes and contamination separately.

Run synthetic tests and time-pinned retrospective replay first, then prospective silent assessment. A real clinical pilot requires separate authorization, independent clinical and statistical review, patient involvement, privacy and security assessment, fallback and local stop authority. Deliberately defective comparators remain offline. Protect necessary care regardless of research participation.

## 8. Measurement dictionary

| Metric | Numerator | Denominator | Key safeguard |
|---|---|---|---|
| Timely appropriate disposition | Independently adjudicated obligations with timely appropriate action or justified non-action | All originally eligible obligations | Deadline and rubric set before evaluation |
| Verified completed action | Necessary actions independently confirmed performed | All independently identified necessary actions | Not receipts or AI-generated tasks |
| Missed or delayed necessary care | Independently adjudicated clinically material misses or delays | All eligible obligations/patient windows as prespecified | Severity and timing reported |
| Unknown outcome | Obligations without sufficient evidence at cutoff | All eligible obligations | Unknown not counted as success or no harm |
| Incorrect closure | Closed obligations contradicted by independently assessed outcome | All closed obligations; also report per eligible roster | Sample closed as well as open records |
| Contact and understanding | Appropriate actual communication and separately assessed understanding | All eligible communication opportunities, including nonportal users | Record nonresponse, language and accessibility |
| Staff burden | Actual minutes for review, outreach, correction, coordination and escalation | All assigned episodes, by role and service | Include transferred work and support costs |
| Ordinary-service displacement | Timely completion and workload of independently sampled unrelated necessary work | Prespecified ordinary-service roster | Detect capacity diverted by intervention |
| Equity | Each relevant endpoint within prespecified access groups | Each group denominator | Include missing and inaccessible evidence |

Use independent outcome ascertainment rather than measuring only records the intervention generated. A local adjudication rubric should separate objectively incorrect status, clinical uncertainty and appropriate revised plans. Record disagreements, adjudication process and masking limitations. Prespecify handling of incomplete outcomes, dependence and multiplicity. Sample-size and safety margins require actual local baseline and qualified statistical assessment; no universal numeric threshold is proposed.

## 9. Finance the receiving capacity

Before purchasing AI, inventory total work required by the complete pathway: staff review, contacts, interpretation support, appointment coordination, receiving-service capacity, correction and escalation. Distinguish existing fixed costs, added variable costs, time released, and actual capacity that can be used elsewhere. Do not value a saved minute twice or assume that a predicted saving becomes cash or additional completed care.

Use a local sensitivity table for eligible volume, incremental completed appropriate follow-up, staff time, receiving cost and ordinary-service displacement. If the intervention finds additional legitimate needs, downstream workload may increase; this is a design scenario to measure, not proof of a negative or positive economic effect. Compare the same capacity and outcome scope in conventional and AI arms.

## 10. Decision dossier before scale

Require a defined eligible cohort, independently assessed clinical outcome and baseline, conventional comparator, actual receiving capability, source provenance and failure assessment, patient-access plan, staffing and cost evidence, evidence of ordinary-care protection, and independent local governance review. Report negative results and unresolved needs. Reassess at every materially changed model, source system, patient group or site. Neither technical classification success nor improved acknowledgement authorizes expansion.

## References

[^hc-e456]: Atlas SJ et al. A Multilevel Primary Care Intervention to Improve Follow-Up of Overdue Abnormal Cancer Screening Test Results: A Cluster Randomized Clinical Trial. JAMA. 2023;330(14):1348–1358. https://doi.org/10.1001/jama.2023.18755. [Canonical E456](../../evidence/SOURCES.md#e456). Abstract results rechecked 2026-12-05; prior full HTML extraction recorded, no independent appraisal.
[^hc-e650]: Dalal AK, Pesterev BM, Eibensteiner K, Newmark LP, Samal L, Rothschild JM. Linking acknowledgement to action: closing the loop on non-urgent, clinically significant test results in the electronic health record. J Am Med Inform Assoc. 2015;22(4):905–908. https://doi.org/10.1093/jamia/ocv007. [Canonical E650](../../evidence/SOURCES.md#e650). PubMed abstract rechecked 2026-12-05; no full-text or independent appraisal.
[^hc-e651]: Centers for Disease Control and Prevention. Core Elements of Hospital Diagnostic Excellence (DxEx). https://www.cdc.gov/patient-safety/hcp/hospital-dx-excellence/. [Canonical E651](../../evidence/SOURCES.md#e651). Actions B, Priority examples rechecked 2026-12-05; US guidance, not local law or efficacy evidence.
