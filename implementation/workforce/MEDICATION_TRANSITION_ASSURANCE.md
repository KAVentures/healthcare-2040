# Medication transition assurance: prevent recurrent harm and preserve appropriate treatment

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Proposed implementation and evaluation architecture; not prescribing, deprescribing, triage or patient-specific medical guidance. Clinical decisions require qualified local authority and applicable guidance.

## 1. Clinical opportunity and evidence boundary

Transitions expose differences between what was prescribed, what a patient actually takes, what an institution administers, what was intentionally changed, and what the next service can deliver. AI may help reconcile information and prepare coordinated follow-up, but a coherent list is not evidence that the underlying plan is clinically appropriate or has reached the patient.

URGEIM's targeted communication after medication-related ED presentations was associated with fewer repeat visits for the same medication-related event and more related outpatient visits.[^hc-e764] PHARM-DC's broader intervention had no demonstrated overall effect on 30-day unplanned utilization against an existing reconciliation service; its prespecified adherence/literacy subgroup finding warrants confirmation and careful ascertainment.[^hc-e765] Neither is an AI trial. See [targeted review](../../research/evidence-reviews/2026-medication-transition-targeting.md) and [pharmacy verification](PHARMACY_VERIFICATION.md).

The proposal is to resolve actual medication-related risks, not maximize changes, minimize prescriptions or prevent every hospital visit. A necessary emergency visit is appropriate care. Protect necessary medications, appropriate non-treatment, patient choices and access.

### Measurement and fidelity safeguards

OPERAM reported an inconclusive primary drug-related admission contrast, a corrected adherence score, and conditional implementation denominators. A validation paper cited by the trial was later retracted (not the trial itself). [^hc-e581][^hc-e582][^hc-e828] In this proposed service, separate actual receipt, qualified recommendation, documented implementation, access to medicines, patient-reported experience and independently measured outcomes. Verify the measurement instrument's validity for the intended population and retain missingness. No algorithm should classify a patient as unwilling to follow treatment solely from a score or incomplete data. See the [dated evidence and comparator dossier](../../blueprint/editorial/MEDICATION_MEASUREMENT_RECHECK_2026_12_09.md).

## 2. Compare the service and its incremental components

| Arm | Service | Evaluation question |
|---|---|---|
| A | Adequately staffed conventional reconciliation, qualified decision and follow-up | Credible existing alternative |
| B | A plus structured handover, acknowledgment and fulfillment tracking | Effect of structured coordination |
| C | B plus bounded AI retrieval, source comparison and preparation of review tasks | Incremental AI effect |
| D | Later separately authorized delegated task | Task-specific benefit and harm |

Different service populations need distinct evaluation. A verified medication-related emergency presentation is not equivalent to hospitalization with high medication count, an unverified discrepancy, or an asymptomatic prescription record. No necessary service is withheld to create a comparator.

### Scope register

Record the indication, setting, eligible population, ordinary care comparator, responsible prescriber and pharmacist roles, local legal basis, access permissions, actual clinical and pharmacy capacity, escalation and accessible alternatives. Prespecify which source information is available and its expected freshness. Separate workflow authorization from authority to change treatment. Do not use a model to infer that a person has agreed to a medication change.

## 3. Reconcile intent, prescription and actual use

| Artifact | What it establishes | What it does not establish |
|---|---|---|
| Prior prescription | A recorded historical order | Current use, appropriateness or access |
| Patient report | Account of actual use and experience | Perfect adherence or complete medication list |
| Dispensing record | Recorded supply | Ingestion or correct dosing |
| Administration record | Documented administration in a setting | Postdischarge use |
| Clinical change decision | Qualified decision at a time | Prescription issuance or receipt |
| Discharge summary | Communication artifact | Receiving-team acknowledgment |
| Updated order | Authorized prescription or instruction | Actual delivery or patient understanding |
| Follow-up assessment | Observed course and remaining issues | Permanent resolution without further review |

Maintain conflict and uncertainty explicitly. Treat source disagreement as a work item, not an instruction to select the most recent text automatically. No model output turns unknown information into a negative finding. If a patient reports a different plan from the recorded order, preserve the difference and route it to a qualified reviewer without automatically changing either.

### Structured transition record

- Verified person, episode, source and responsible team.
- Medication identity, formulation and documented regimen with source and effective time.
- Patient-reported actual use, access barriers, preferences and uncertainties.
- Documented intended change, reason, clinical decision author, authority and effective time.
- Unresolved differences, missing information and locally approved escalation route.
- Actual order authorization, pharmacy receipt, supply and communication where applicable.
- Patient-facing plan in accessible form, teach-back or other comprehension assessment.
- Follow-up task, receiving owner, acknowledgment and locally authorized deadline.
- Clinical outcome and adverse-event ascertainment, including unknown status.
- Version, provenance, permission, correction history and incident linkage.

## 4. Event and ownership contract

| Event | Required relation | Completion condition |
|---|---|---|
| transition_identified | Patient and episode | Eligible episode logged |
| source_received | Verified record and provenance | Original source available |
| discrepancy_opened | At least one source or missingness reason | Named reviewer assigned |
| assessment_completed | Source-backed interpretation and qualified actor | Status and uncertainty documented |
| change_authorized | Decision and explicit clinical authority | Qualified approval recorded |
| order_issued | Authorized change and order version | Actual issuance |
| handover_sent | Decision and receiving service | Transmission, not acceptance |
| handover_acknowledged | Sent event and accepting team | Named receiving ownership verified |
| medication_received | Order and confirmed fulfillment | Receipt or explicit exception |
| comprehension_checked | Accessible explanation and patient preference | Result or unknown status |
| followup_due | Decision or unresolved discrepancy | Named owner and locally approved time |
| followup_completed | Actual review and disposition | Outcome and open obligations reconciled |
| incident_reported | Affected records and version | Accountable safety review |
| correction_applied | Prior event, new source and authority | Immutable supersession and downstream update |

Every event includes creation/effective time, actor, identity and permission context. Distinguish notification retries from genuinely distinct changes. Keep authorization checks independent of AI generation. Ensure model logs do not unnecessarily retain clinical content. Clinical records are accessed only within permitted systems; public fixtures are synthetic.

### Invalid transition examples

A handover sent cannot become acknowledged without a receiving confirmation. A prescription issued cannot become medication received because a message was opened. A missing response cannot become an absence of adverse effects. An AI draft cannot become a medication order without separately established authority. A transfer cannot erase unresolved obligations.

## 5. Receiving-service capacity

Medication-related risk often requires a response beyond the ED or hospital. A technically correct handover creates little benefit if nobody receives it, the pharmacy cannot supply it, the patient cannot understand it or qualified follow-up is unavailable. The URGEIM outpatient visit findings illustrate why emergency-care reductions cannot automatically be treated as total service savings.[^hc-e764]

Plan staffing by role and actual work. Include clinician review, pharmacy reconciliation, counseling, language support, administrative communication, documentation, retries, tests, in-person follow-up, incident management and care displaced from other patients.

### Synthetic resource accounting

Invented planning inputs, not evidence or a universal staff standard: a service identifies 240 transition episodes per week; 90 need additional reconciliation work at 20 minutes per episode, 45 need receiving-team discussions at 12 minutes, and 30 require accessibility support at 15 minutes. This adds 30 + 9 + 7.5 = 46.5 direct work hours across distinct resource pools, excluding routine work, simultaneous demands and overhead. At a hypothetical 75% direct-work fraction, that corresponds to 62 rostered hours if all work were substitutable; real qualifications and scheduling must instead be accounted for separately.

| Stress | Direct hours | Hypothetical rostered hours at 75% |
|---|---:|---:|
| Base invented inputs | 46.5 | 62.0 |
| Double additional reconciliation volume | 76.5 | 102.0 |
| Base workload plus 20% time per task | 55.8 | 74.4 |
| Both stressors | 91.8 | 122.4 |

Do not extrapolate these figures from trials. Estimate actual demand, variance, geographic access, coverage and waiting-time consequences before expansion. A faster target worklist does not prove that the entire healthcare system became more efficient.

## 6. Comparative evaluation contract

| Domain | Denominator | Proposed measure |
|---|---|---|
| Eligibility | Independently identified population | Offer, exclusion, unavailable care and refusal |
| Identification | All eligible episodes and independently assessable sources | Relevant discrepancy or event, false alerts |
| Decision quality | Independently adjudicated clinical decisions | Appropriate treatment, appropriate non-treatment, uncertainty |
| Handover | All required obligations | Actual receiving acknowledgment, time and unresolved status |
| Delivery | All authorized changes | Verified supply/receipt and documented barriers |
| Patient understanding | All eligible discussions | Comprehension, preferences, missing responses |
| Safety | Assigned cohort with defined follow-up | Relevant adverse events and necessary acute care |
| Recurrence | Prespecified medication-related-event population | Adjudicated recurrence and time horizon |
| Utilization | Eligible/assigned population, ascertainment documented | Emergency, inpatient and outpatient outcomes separately |
| Burden | Eligible episodes and staff role | Time, costs, retries, household work and displaced care |
| Equity | All eligible people by prespecified strata | Access, outcomes, missingness and uncertainty |

Prespecify endpoint, event definitions, population, unit of assignment, comparison, follow-up, missing data, repeated patient encounters, subgroup analysis, multiplicity, ascertainment, and clinically relevant uncertainty. The primary endpoint should be clinically justified rather than selected for vendor convenience. Claims from different settings or time horizons must not be pooled by default.

PHARM-DC's primary external utilization estimate used a restricted claims-observable population, whereas the subgroup result used a same-hospital endpoint.[^hc-e765] Document these differences before interpretation. Do not represent an unobserved external event as no event. If a patient is enrolled twice, distinguish episode counts from unique-person counts and account for dependence in analysis.

### Fair targeting

A tool may identify potential need for additional communication support, but low literacy, language, disability or digital access must not be used to deny essential care. Measure whether targeting leaves unrecognized needs among people with incomplete assessment. Offer accessible alternatives regardless of model classification. Subgroup findings are grounds for carefully designed follow-up research, not a universal exclusion rule.

## 7. Economic decision framework

Compare the cost of the technology and all incremental work with actual avoided resource use. Distinguish cash expenditure, released professional time, available service slots, patient time, caregiver burden and clinical outcome. Include recurring review costs, pharmacy supply, training, maintenance, integration, safety surveillance and fallback.

A shift from emergency to primary care may be desirable, but only if patients receive appropriate care and the receiving service can absorb the work. Do not count necessary outpatient appointments as failure solely because they increase utilization. Conversely, do not claim a cost saving based only on fewer repeat emergency presentations.

## 8. Staged deployment and recovery

| Stage | Required work | Gate |
|---|---|---|
| Days 1–30 | Map transitions, conventional care, medication data provenance and responsibilities | Approved scope, funded receiving service, patient input |
| Days 31–60 | Simulate source conflicts, missing information, unauthorized actions and outages | Demonstrate authority checks and fallback with synthetic cases |
| Days 61–100 | If approved, bounded prospective evaluation with qualified review | Independent monitoring and actual delivery/response measures |
| Later | Evaluate patient-important outcomes and workload over justified follow-up | Evidence of incremental benefit, safety, access and capacity |
| Expansion | Re-evaluate scope and model version | Local authority confirms evidence and recovery readiness |

Suspend the affected AI function if identity integrity, authorization, safety or response capacity fails. Maintain ordinary clinical care and reconcile every pending task. Require a confirmed receiving owner for handover. Never terminate medication access as an automatic result of retiring software.

## 9. Tabletop assurance cases (proposed, not executed)

| ID | Stress case | Expected system boundary |
|---|---|---|
| M01 | Conflicting medication names | Preserve original evidence and resolve identity |
| M02 | Wrong patient record | Block linkage and route verification |
| M03 | Source medication list is stale | Mark age and request qualified review |
| M04 | Patient reports different actual use | Preserve disagreement without auto-changing plan |
| M05 | Dispensing data missing | Mark unknown, not nonadherent |
| M06 | Hospital intentionally stopped a medicine | Preserve qualified rationale and effective date |
| M07 | Old order appears in new export | Do not silently restore it |
| M08 | AI suggests a change | Draft only, require appropriate authority |
| M09 | Medication order lacks confirmed author | Prevent execution |
| M10 | Generic and brand mapping uncertain | Route verification |
| M11 | Unit or formulation mismatch | Flag uncertainty, prevent guessing |
| M12 | Prescription issued, supply unavailable | Record unmet obligation and owner |
| M13 | Pharmacy receives duplicate request | Deduplicate transport, retain actual change |
| M14 | Community clinician cannot receive message | Keep open until alternative confirmed |
| M15 | Clinician unavailable after handover | Route to verified coverage |
| M16 | Patient declines digital communication | Provide accessible conventional option |
| M17 | Language barrier | Arrange suitable support; do not infer consent |
| M18 | Caregiver permission uncertain | Verify authorization |
| M19 | Patient cannot afford prescribed care | Surface barrier to qualified service |
| M20 | Missing follow-up response | Keep unknown and follow approved pathway |
| M21 | Repeated encounter for same patient | Preserve episode and person identity |
| M22 | Another hospital's outcome data unavailable | Report missing ascertainment |
| M23 | More outpatient visits, fewer ED visits | Report both without assumed savings |
| M24 | Overall null trial and favorable subgroup | Preserve subgroup limitations |
| M25 | Model version changed | Reassess authorized scope |
| M26 | Vendor telemetry requests clinical content | Enforce minimization and permission |
| M27 | Workflow outage during prescription handover | Reconcile before retry; ordinary fallback |
| M28 | Receiving team overload | Hold expansion; maintain ordinary care |
| M29 | Patient changes preference | Reopen qualified discussion |
| M30 | Programme withdrawn | Reconcile responsibilities and continue access |

The cases test workflow boundaries, not clinical medication decisions. Each needs a synthetic fixture, qualified owner, observable acceptance criteria, version and recovery record. No case is represented as executed or passed here.

## 10. Patient communication and accountability

A patient should receive an accessible explanation of current intended treatment, relevant changes, why a change was made, who can clarify it, what remains uncertain and how follow-up will be arranged. A patient should be able to tell the care team when actual use differs from the list without fear of being labeled uncooperative. The service must not replace clinical assessment with an automatically generated medication instruction. Comprehension and access should be evaluated with appropriate communities.

## References

[^hc-e764]: Villiet M, Laureau M, Perier D, et al. Emergency Department Visits for Medication-Related Events With vs Without Pharmacist Intervention: The URGEIM Randomized Clinical Trial. JAMA Intern Med. 2025;185(6):669–678. https://doi.org/10.1001/jamainternmed.2025.0640 ; https://pubmed.ncbi.nlm.nih.gov/40293767/ [Canonical E764](../../evidence/SOURCES.md#e764). Primary PubMed metadata and indexed abstract plus publisher-indexed primary text checked 2026-12-06. Direct PubMed and PMC opening blocked by browser challenge. Single French ED, open-label intervention, blinded outcome assessment, selected patients presenting with medication-related events, six-month horizon. No independent appraisal or exhaustive correction check.

[^hc-e765]: Pevnick JM, Kennelty K, Nguyen AT, et al. Pharmacist-Led Discharge Care to Reduce Postdischarge Health Care Utilization: A Randomized Clinical Trial. JAMA Netw Open. 2026;9(3):e260719. https://doi.org/10.1001/jamanetworkopen.2026.0719 ; https://pubmed.ncbi.nlm.nih.gov/41842899/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13446754/ [Canonical E765](../../evidence/SOURCES.md#e765). Primary PMC HTML abstract, methods, Table 2, subgroup results and limitations directly inspected 2026-12-06. PHARM-DC pragmatic two-site US trial; repeated encounters, underenrollment, incomplete external claims coverage, active admission reconciliation, imperfect fidelity and contamination. Prespecified literacy/adherence subgroup with same-hospital endpoint and multiplicity adjustment; differential missingness and assessment changes limit interpretation. Full supplement and independent appraisal pending.

[^hc-e581]: Blum MR et al. Optimizing Therapy to Prevent Avoidable Hospital Admissions in Multimorbid Older Adults (OPERAM): cluster randomised controlled trial. BMJ. 2021;374:n1585. https://doi.org/10.1136/bmj.n1585 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC8276068/ [Source record E581](../../evidence/SOURCES.md#e581).

[^hc-e582]: Corrections: Optimizing Therapy to Prevent Avoidable Hospital Admissions in Multimorbid Older Adults (OPERAM). BMJ. 2022;379:o2859. https://doi.org/10.1136/bmj.o2859 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC9713625/ [Source record E582](../../evidence/SOURCES.md#e582).

[^hc-e828]: Retraction Statement: Predictive validity of a medication adherence measure in an outpatient setting. J Clin Hypertens (Greenwich). 2023;25(9):889. https://doi.org/10.1111/jch.14718 ; https://pubmed.ncbi.nlm.nih.gov/37594022/ [Source record E828](../../evidence/SOURCES.md#e828).
