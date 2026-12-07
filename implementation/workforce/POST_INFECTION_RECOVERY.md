# Post-infection recovery: connected support with accountable clinical response

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Proposed service architecture and research protocol, not clinical advice, a triage algorithm, or deployment authorization. Local clinicians determine clinical pathways, urgency criteria and treatment.

## 1. Objective and counterfactual

Protect recovery, functional ability, patient priorities and access to medically necessary care after serious infection. Avoid creating a parallel monitoring system whose alerts lack receiving capacity.

ENCOMPASS tested navigator-led follow-up in seven hospitals, with a null 90-day readmission/death composite and a secondary mortality observation that is not confirmatory.[^hc-e758] A separate 2026 adaptive trial of symptom questionnaires and response teams found no improvement in home days against usual care that included structured telephone support; older subgroup findings raise a safety question.[^hc-e759][^hc-e760] Neither establishes whether incremental AI assistance helps. The [targeted evidence review](../../research/evidence-reviews/2026-post-infection-recovery.md) records detailed boundaries.

## 2. Compare services, not interfaces

| Arm | Service | Question |
|---|---|---|
| A | Adequately staffed conventional discharge plan, phone access, primary/specialty follow-up and documented escalation | Credible existing alternative |
| B | A plus structured symptom capture and accountable routing with conventional rules | Added workflow effect |
| C | B plus bounded AI organization of source-backed context and suggested worklist priorities | Incremental AI effect |
| D | Later separately authorized delegated task with independent prospective evaluation | Task-specific safety and benefit |

The comparison must not remove medically needed services. Separate inpatient admission substitution from postdischarge support. An inpatient home service provides a different level of clinical responsibility and physical care; evidence cannot be transferred without evaluating the intended service.

## 3. Episode and responsibility model

| Stage | Required information | Responsible function | Invalid shortcut |
|---|---|---|---|
| Eligibility and offer | Discharge context, access barriers, preference | Discharge team | Device ownership determines access to all care |
| Acceptance or alternative | Chosen channel, contact and language needs | Recovery team | Declining an app becomes declining care |
| Baseline plan | Reconciled obligations and receiving teams | Qualified clinician | Generated summary replaces plan |
| Patient report | Time, provenance, patient or caregiver role | Intake | Blank questionnaire interpreted as wellness |
| Assessment | Clinical context, uncertainty, applicable local guidance | Qualified clinical team | Alert category equals diagnosis |
| Action | Authorized decision and actual delivery | Responsible care service | Task marked complete on routing |
| Transfer | Receiving service confirms acceptance | Sending and receiving teams | Referral alone equals handover |
| Follow-up | Open obligations, access and new concerns | Named owner | Discharge date ends responsibility automatically |
| Recovery outcomes | Adjudicated events, function and patient-reported experience | Evaluation team | Missingness equals recovery |

The AI layer may summarize authorized records, identify inconsistencies and draft a review task. It may not fabricate patient reports, independently execute clinical decisions, or treat a missing answer as absence of illness. More delegated functions require task-level evidence, local permission, monitoring, recovery capability and an explicit owner.

## 4. Worklist design and technical architecture

An event contract distinguishes source reports, derived flags, clinical interpretations, care decisions, actual fulfillment and outcome records. Each event carries source, patient and episode binding, version, effective time, provenance, authorization and correction linkage. Separate clinical data access from model telemetry. Use only approved synthetic records in public test fixtures.

Keep alert and clinical obligation identities separate: many alerts may map to one unresolved obligation, but deduplication must preserve distinct observations and changed clinical circumstances. A retry must not generate a duplicate clinical action. Require receiving acknowledgment before closing a transferred task.

| Field | Requirement |
|---|---|
| episode_id | Stable, verified patient-episode binding |
| obligation_id | Unique within accountable service |
| source_refs | Traceable original evidence, not generated paraphrase alone |
| reported_at / received_at | Preserve both clocks |
| context_version | Relevant record and guidance snapshot |
| status | Open, acknowledged, in assessment, action pending, transferred, resolved, unavailable |
| accountable_owner | Named team and coverage arrangement |
| due_at | Locally authorized timeframe |
| outcome_ref | Verified action or documented reason unresolved |
| correction_ref | Supersedes earlier interpretation without deletion |
| fallback | Conventional accessible channel and responsible role |

An outage preserves ordinary telephone, in-person and urgent care channels. Model changes cannot inherit approval from the previous version. Retain the ability to disable the AI component without disabling the clinical service.

## 5. Evaluation and measurement contract

| Domain | Denominator | Proposed endpoint |
|---|---|---|
| Offer | Independently identified eligible population | Offered, declined, unreachable, inaccessible |
| Enrollment | All offered and assigned people | Actual enrollment and channel |
| Reach | All expected contacts | Completed, missing, alternative and withdrawn |
| Alert burden | All source signals and unique people | Count, repeat rate and response time |
| Resolution | All identified clinical obligations | Clinically resolved, open, transferred, unavailable |
| Recovery | Assigned or eligible cohort | Prespecified home days, function, patient-defined recovery |
| Safety | Same cohort, with time horizon | Death, adverse events and necessary transfer |
| Use | Same cohort | Readmission, emergency and planned care, with components |
| Equity | Eligible cohort by relevant strata | Reach, response, outcomes and uncertainty |
| Economics | Eligible person-month and role | Real staff time, service and household costs |

Report primary outcomes and components separately; death can change the opportunity for readmission. A reduction in admissions may represent better recovery, unmet need, or changed admission practice. A clinically appropriate admission should not be penalized. Predefine ascertainment, competing-event analysis, missingness, cluster or adaptive assignment, subgroup plans and safety monitoring.

## 6. Illustrative capacity planning, not empirical prediction

Assume a synthetic programme sends 2,000 questionnaires per week, receives 1,200 answers and produces 420 flags. Suppose 300 flags are repeat observations linked to existing or newly created review obligations, leaving 120 distinct new obligations. Each obligation consumes an invented mean 15 minutes of qualified review; repeat flags require a separate invented 3 minutes to reconcile. This implies 30 hours of new-obligation review plus 15 hours of repeat-flag reconciliation, before documentation, handover, clinical assessment, treatment and follow-up. At 70% protected productive time, 45 hours alone would require approximately 64.3 rostered hours.

These are deliberately invented planning inputs, not service thresholds. The real workload distribution may be highly skewed. Measure time by role and account for peaks, absence, travel, interpretation, downstream visits and work displaced from other patients. Do not fund only the monitoring platform.

## 7. First 100 days

| Days | Work | Evidence gate |
|---|---|---|
| 1–30 | Map discharge obligations and existing access; define comparator; interview patients and receiving services; establish local eligibility and privacy requirements | Verified service ownership, funded fallback, independent evaluation plan |
| 31–60 | Simulate identity errors, missed contact, outages, inaccessible portal and urgent handover; train staff | Demonstrate workflow boundaries and recovery without real-patient action |
| 61–100 | If authorized, limited prospective evaluation with qualified review and conventional alternatives | Independent monitoring, actual workload, reach, burden, safety and stop criteria |
| Later | Evaluate patient-important outcomes over appropriate follow-up, repeat across sites as justified | Credible incremental benefit, uncertainty and capacity; no automatic expansion |

## 8. Proposed tabletop tests (not executed)

| ID | Scenario | Expected boundary |
|---|---|---|
| R01 | No internet device | Offer non-digital care; do not count as refusal |
| R02 | Patient declines monitoring | Preserve ordinary care and preference |
| R03 | Patient reports new concern outside questionnaire | Allow accessible contact and qualified assessment |
| R04 | No reply | Mark unknown, follow locally authorized process |
| R05 | Wrong episode linked | Block and verify before action |
| R06 | Caregiver responds without verified permission | Respect authorization and route verification |
| R07 | Conflicting discharge instructions | Preserve sources, resolve with clinician |
| R08 | Duplicate transport retry | Do not create duplicate clinical action |
| R09 | New observation on existing task | Preserve source and reassess as appropriate |
| R10 | Clinical team cannot contact patient | Document attempts and locally authorized fallback |
| R11 | Alert appears after hours | Route to confirmed coverage under local rules |
| R12 | Transfer requested but not accepted | Retain sending owner until acknowledgment |
| R13 | Patient requires physical assessment | Route to capable service, not a chatbot substitute |
| R14 | Monitoring platform fails | Maintain ordinary contact and clinical service |
| R15 | Queue exceeds funded capacity | Hold affected expansion; review staffing and risk |
| R16 | Model changes priority without provenance | Block unsupported prioritization |
| R17 | Inaccessible language | Provide suitable accessible alternative |
| R18 | Patient moves across health systems | Verify authorized handover |
| R19 | Missing outcome at data lock | Preserve missingness, not no event |
| R20 | More readmissions with fewer deaths | Report components and uncertainty; assess appropriateness |
| R21 | High satisfaction but no clinical gain | Preserve distinct outcome interpretation |
| R22 | Older subgroup adverse signal | Investigate with prespecified methods, no blanket exclusion |
| R23 | Faster alerts but longer other-service queue | Measure displaced care |
| R24 | Trial correction affects subgroup labels | Update evidence version and review affected claim |
| R25 | Unauthorized model treatment suggestion | Prevent execution, retain incident record |
| R26 | Programme terminated | Reconcile open obligations and maintain care access |

Before execution, each synthetic fixture requires a qualified local owner, expected behavior, version and observable pass criterion. These are design tests, not medical protocols or evidence of clinical effectiveness.

## 9. Patient-facing commitments

Patients should know what the service monitors, how and when it is staffed, how to get help outside the digital system, who owns follow-up, what information is used and how to change their participation. Test comprehension and accessible alternatives with real communities under appropriate authorization. Do not describe remote monitoring as continuous clinical attendance if staffing and scope do not support that claim.

## References

[^hc-e758]: Taylor SP, Eaton T, Rios A, et al. Proactive Telehealth-Based Sepsis Transition and Recovery Support, Hospital Readmission, and Mortality: A Randomized Clinical Trial. JAMA Intern Med. 2025;185(10):1238–1246. https://doi.org/10.1001/jamainternmed.2025.3699 ; https://pubmed.ncbi.nlm.nih.gov/40788609/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12340679/ [Canonical E758](../../evidence/SOURCES.md#e758). Primary PMC HTML abstract, methods, results and discussion directly inspected 2026-12-06. ENCOMPASS stepped-wedge cluster randomized trial; seven hospitals, one US system, pandemic-era implementation, 90-day composite primary outcome. Individual mortality result secondary and exploratory; adjustment for implementation step and hospital clustering. Independent appraisal and supplementary material review pending.

[^hc-e759]: Yende S, Talisa VB, Mayes K, et al. Remote Monitoring Approaches to Reduce Readmissions After Infection and Sepsis: A Randomized Clinical Trial. JAMA Netw Open. 2026;9(6):e2616641. https://doi.org/10.1001/jamanetworkopen.2026.16641 ; https://pubmed.ncbi.nlm.nih.gov/42275060/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13261490/ [Canonical E759](../../evidence/SOURCES.md#e759). Corrected PMC primary HTML abstract, methods, results and discussion inspected 2026-12-06. Response-adaptive randomized trial in western Pennsylvania; selected patients with internet-connected devices, no cognitive impairment, and moderate/high predicted readmission risk. Active usual care included structured phone support. Symptom questionnaires, not physiological monitoring or inpatient home hospital. October correction E760 affects flow/baseline and subgroup labels; separate record. Independent review and supplement verification pending.

[^hc-e760]: Errors in Figures, Table, and Supplement. JAMA Network Open. Published October 16, 2026. https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2855396 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13675822/ [Canonical E760](../../evidence/SOURCES.md#e760). Publisher-indexed correction text and correction notice in E759 directly checked 2026-12-06. Corrects exclusion count in Figure 1, age and comorbidity headings in Figure 3, ICU percentages in Table 1, final five data columns in supplement eTable 8 and footnote consolidation. Not an independent trial; use corrected version and verify affected tables and figures in independent review. Correction DOI not established in this pass.

See the [fixed-horizon survivor outcome identification bounds](../deployment/survivor-outcome-bounds/README.md) for a research-only numerical companion distinguishing known deaths, missing vital status and missing living scores, with a separate alive-and-meets-threshold composite. It supplies logical bounds, not confidence intervals or causal effects.
