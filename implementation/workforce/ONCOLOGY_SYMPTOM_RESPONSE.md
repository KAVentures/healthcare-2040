# Oncology symptom response: from patient voice to accountable clinical care

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

7 December 2026. Proposed implementation and evaluation architecture. Not a treatment, triage, medication, or emergency protocol. Clinical criteria, escalation intervals and decisions require qualified local oncology and palliative-care governance.

## 1. Objective, scope and scientific boundary

An AI-native oncology service can make it easier for people to communicate symptoms, reduce avoidable administrative friction and help clinicians retrieve relevant longitudinal context. Its value depends on whether the service addresses the patient's priorities and actual needs. Improving completeness of documentation is not by itself evidence that symptom burden, functioning, access or survival improves.

PRO-TECT compared electronic symptom reporting with usual care during metastatic cancer treatment. Its primary survival result was null; secondary emergency-use and quality-of-life deterioration results favored monitoring.[^hc-e766] A distinct Hong Kong trial enrolled community-dwelling patients with advanced cancer no longer receiving systemic anticancer treatment. Quality-of-life and hospital-use outcomes favored its bundled digital support and nurse response, with important limitations related to death, missingness and workload.[^hc-e767] Neither establishes the incremental effect of AI. See [the evidence review](../../research/evidence-reviews/2026-oncology-symptom-response.md).

Separate active treatment, follow-up, survivorship, and palliative care. Define local eligibility, actual care capabilities and decision rights for each. Never infer that a person no longer wants disease-directed care or prefers a particular place of care from a diagnostic label or a model-generated summary.

## 2. Three service pathways

| Pathway | Proposed objective | Key dependency | Unsuitable proxy for success |
|---|---|---|---|
| Active cancer treatment | Communicate treatment-related symptoms, support appropriate assessment and continuity | Qualified oncology response, physical examination and treatment access | Number of toxicity labels generated |
| Survivorship/follow-up | Support patient-defined function and access to appropriate assessment | Longitudinal ownership across primary and specialty teams | Number of messages or tests ordered |
| Palliative care | Support comfort, function, preferences and family communication | Qualified palliative response and practical community support | Avoiding admission regardless of patient need or choice |

The clinical team selects appropriate pathways and instruments. The software records changes in care intent with provenance and explicit authorization. A palliative-care pathway is not a default restriction on emergency access or a directive to withhold treatment.

## 3. Meaningful comparator and component evaluation

| Arm | Service | Distinct question |
|---|---|---|
| A | Competent conventional care with accessible symptom contact, staffed follow-up and ordinary safety arrangements | Credible existing alternative |
| B | A plus structured symptom capture and conventional routing to accountable professionals | Effect of reporting/coordination bundle |
| C | B plus bounded AI retrieval, summarization and workflow preparation | Incremental benefit and harm of AI |
| D | A later, narrowly delegated function evaluated under its own intended use | Task-specific evidence and authority |

An existing clinically necessary service must not be withdrawn to create a comparator. If structured reporting is established standard care, compare C against B. A comparison of C against A may be useful for the whole service, but does not identify which component drove outcomes. Record access, staffing, education, response pathway and actual exposure in every arm.

## 4. Care intent and patient-reported information

Patient-reported outcomes are reports from patients about their experiences; proxy reports and clinician assessments are related but distinct records. Maintain a longitudinal record with reporter identity and role, instrument/version, language and accessibility context, time, response completeness and source provenance. Do not silently relabel a proxy response as direct patient self-report. Do not fill missing questionnaire items using language-model prediction.

| Artifact | Required fields | Interpretation boundary |
|---|---|---|
| Care intent | Qualified decision, patient preference, date, responsible team | Cannot be inferred from cancer stage alone |
| Patient report | Original answers, reporter identity, collection/receipt time | Not automatically a diagnosis |
| Proxy report | Authorized reporter, relationship, source and uncertainty | Distinct from direct report |
| Instrument score | Version, complete items, validated scoring method, missingness | Not interchangeable across instruments |
| Derived signal | Linked source, rule/model version, known limitations | Not a clinical decision |
| Clinical assessment | Qualified actor, source review, uncertainty, disposition | Not necessarily a completed action |
| Authorized plan | Qualified decision, patient communication, receiving owner | Not actual delivery |
| Fulfillment | Actual action or explicit exception and follow-up | Not a closed issue if unresolved |
| Outcome | Prespecified measure, time, ascertainment and reason missing | Not inferred from portal activity |

Preserve original language when appropriate and authorized; translations are distinct derived artifacts. Any clinically consequential ambiguity needs appropriate human review. Keep corrections append-only where feasible; supersede earlier interpretations without destroying history.

## 5. Technical architecture

Proposed sequence: authenticated patient or authorized proxy → accessible report capture → validated instrument handling → source record with provenance → configurable conventional routing and bounded AI assistance → qualified service worklist → clinical assessment → authorized action → verified receipt or exception → longitudinal outcome register.

### Logical event specification

| Event | Required relationships | Completion condition |
|---|---|---|
| programme_offered | Patient, eligible population, indication/version | Offer and choice recorded |
| reporter_authorized | Patient, reporter role, scoped permissions | Authorization verified |
| report_expected | Schedule, indication, agreed communication channel | Expected event created |
| report_received | Reporter, instrument, original responses and timestamps | Source durably recorded |
| report_missing | Expected event, reason if known | Unknown status retained |
| interpretation_created | Source report and versioned rule/model | Derived output separately stored |
| obligation_opened | Relevant signal or independent clinical concern | Named receiving role |
| obligation_acknowledged | Open obligation and accountable actor | Receipt only, not resolution |
| assessment_completed | Source context and qualified assessment | Assessment documented |
| action_authorized | Assessment, decision and authority | Authorized scope verified |
| action_fulfilled | Action and delivery evidence | Actual care or explicit barrier recorded |
| preference_updated | Patient-authorized new preference or qualified documentation | Historical choice retained |
| obligation_transferred | Sending/receiving services and acceptance | Receiving responsibility confirmed |
| outcome_recorded | Cohort, instrument/endpoint, time and ascertainment | Actual observed status or reason unknown |
| incident_reported | Affected records, versions, harm assessment | Accountable review initiated |

Use idempotency keys for transport retries; do not merge distinct symptom reports. Time of report, receipt, clinical assessment and action must remain separately queryable. For every model-derived entry retain the version and source links needed for authorized audit. Keep clinical information within the authorized clinical system; public examples and fixtures use synthetic records.

### Authority and scope

The initial AI component may help locate source information, prepare review summaries, identify discrepancies and draft communication for approval. It cannot change medication, clinical urgency or treatment intent without separately validated task-specific permission and competent clinical oversight. Use independent permission enforcement rather than asking the generative model to decide whether it may act. An outage of the AI component must not interrupt access to original reports, conventional contact or essential clinical care.

## 6. Human response and exception handling

A symptom report is a communication event, not an assurance of continuous clinical attendance. Every service must explain its staffing, appropriate contact methods, expected response arrangements and emergency alternatives. Define these locally with qualified clinicians; this blueprint does not provide universal timing thresholds.

| Situation | Required design response |
|---|---|
| New report without confirmed identity | Prevent clinical linkage until resolved |
| Report is incomplete | Preserve missing values and route according to local protocol |
| Patient cannot use the app | Offer phone, in-person or other accessible pathway |
| Proxy authorization changes | Re-evaluate access, retain source history |
| Report requires clinical assessment | Named receiving team and verified action |
| Patient reports concern outside scheduled survey | Maintain independent contact route |
| Clinician unavailable | Confirm qualified coverage rather than routing into an unowned queue |
| Transfer needed | Preserve responsibility until accepted under local rules |
| Patient changes preference | Enable qualified discussion and revised plan |
| Patient dies | Stop inappropriate reminders, reconcile pending obligations and preserve authorized records |
| Vendor or network fails | Maintain ordinary care and reconcile pending tasks on recovery |

Do not assume unanswered questionnaires mean stable symptoms. Reasons for missed reporting may include deterioration, burden, connectivity, a changed care setting, preference or death; an unknown reason remains unknown until appropriately established.

## 7. Evaluation design: outcomes the patient values

Evaluate patient-important outcomes as well as workload, equity, safety and continuity. Before recruitment, document the population, intervention version, comparator, unit of assignment, endpoint hierarchy, follow-up horizon, analysis methods and clinically relevant uncertainty. Specify how outcomes are collected from participants who transfer, stop using the app, decline proxy use or change treatment intent.

| Domain | Proposed endpoint | Denominator / ascertainment |
|---|---|---|
| Access | Eligible people offered and able to use an acceptable channel | Independently identified eligible population |
| Engagement | Expected reports completed by patient or proxy | All expected reports, with reason for missingness |
| Clinical responsiveness | Review and verified fulfillment of identified obligations | All obligations, including those outside app channel |
| Symptom burden | Prespecified validated instrument | Eligible or assigned cohort; report missingness |
| Function and quality of life | Instrument change or time to deterioration | Clearly specified estimand, time horizon and handling of death |
| Harm | Adjudicated adverse events and necessary acute assessment | Assigned cohort with ascertainment coverage |
| Survival | Time-to-event measure where justified | Defined risk set and censoring |
| Care utilization | Emergency, inpatient, outpatient and community services | Separate events, unique people and time at risk |
| Caregiver burden | Patient- and caregiver-informed measures | Authorized caregiver population and nonresponse |
| Economics | Whole service and patient/household resource use | Defined perspective, horizon and uncertainty |

Do not interpret a non-significant survival comparison as equivalence. Symptom improvement and prolonged survival are distinct objectives; neither should be substituted for the other. Analyze patient-reported and proxy-reported outcomes separately or with prespecified justified pooling. For blinded adjudication, retain source evidence and separate intervention operation from outcome review where feasible.

### Death and missing data

In advanced illness, death and declining function can change whether a questionnaire is observed. A mean among living respondents answers a different question from an unconditional assigned-population outcome. Prespecify the estimand with statistical and patient input, describe death separately and show observed counts at each time. Do not automatically assign a particular symptom score to death without a justified definition. For time to deterioration, distinguish a death-inclusive composite from a competing-event estimand or hypothetical censoring analysis. The Hong Kong trial illustrates why attrition and survivor/observed analyses must be explicit.[^hc-e767]

### Outcome utility and patient preferences

Different patients value pain relief, fatigue, functioning, privacy, time with family, or care setting differently. Use a prespecified instrument appropriate to the intended population and retain outcome components. A model must not learn a single preference weighting and impose it on patients. A reduced number of hospital days is not necessarily a benefit if symptoms are poorly controlled or necessary care is inaccessible.

## 8. Workload and economic accounting

The Hong Kong trial's complete-case reporting subset generated substantial severe-symptom follow-up; observed telephone durations were variable.[^hc-e767] A median call duration cannot be multiplied by the number of calls to estimate total observed staff time. Record actual service labor by activity and role, including review of nonurgent reports, attempts to reach patients, documentation, escalation, training and patient/caregiver support.

### Synthetic capacity worksheet

All inputs invented for illustration; not clinical staffing thresholds, trial-derived estimates or predictions.

Suppose 400 weekly reports are received. Of 120 derived signals, 80 create new clinical obligations and 40 require reconciliation with open obligations. Suppose the mean review time is 14 minutes per new obligation and 4 minutes per repeat. In addition, 50 calls take a hypothetical mean 12 minutes and 20 accessibility-support contacts take 15 minutes. Direct work is (80×14 + 40×4 + 50×12 + 20×15)/60 = 36.333 hours across different roles. If the hypothetical productive fraction were 75%, this would correspond to 48.444 rostered hours before role constraints and peak demand. Real work cannot be allocated across professions as if all tasks were interchangeable.

| Synthetic stress | Direct hours | Roster-equivalent hours at 75% |
|---|---:|---:|
| Base | 36.33 | 48.44 |
| Twice new-obligation volume only | 55.00 | 73.33 |
| All task durations 25% longer | 45.42 | 60.56 |
| Both stressors | 68.75 | 91.67 |

Measure actual arrival and service-time distributions, concurrency, leave, after-hours coverage, failed contact, and workload transferred to community teams. Do not claim that a faster documentation step releases net clinical capacity until displaced work and actual schedule changes are measured.

### Budget and procurement

Include equipment, connectivity, translation, onboarding, trained nursing time, physician review, community response, integration, audit, clinical quality monitoring, incident response, data portability and exit. Report household and caregiver costs separately. A licence is not an adequately staffed clinical service. Require evidence that a technology pause or contract termination leaves clinical records, patient contacts and pending obligations accessible.

## 9. Protected participation

Patients may decline digital reporting without losing ordinary clinical care. Some may need assisted reporting or prefer another channel. Verify authorization before accepting a proxy report; support patients who wish to restrict or revoke access. Do not assume family members are available, competent, willing or legally authorized to take over care. Evaluate burden in both patients and caregivers, and provide appropriately resourced alternatives.

The patient-facing explanation should state the service's purpose, who reviews reports, operating coverage, conventional contact and escalation arrangements, data handling, options for proxy involvement and how to withdraw or change participation. Test comprehension with appropriate communities and accessible formats.

## 10. Progressive deployment and stop gates

| Phase | Deliverable | Gate |
|---|---|---|
| Days 1–30 | Co-design scope, comparator, baseline service, access needs and clinical ownership | Funded response and independent evaluation plan |
| Days 31–60 | Synthetic workflow, authorization, proxy and outage testing; establish role-specific capacity | No unsafe automatic transitions, verified recovery |
| Days 61–100 | If approved, bounded prospective evaluation using appropriate comparison | Independent safety monitoring and protected alternative care |
| Later | Assess outcomes over justified follow-up; validate across indications and sites | Evidence of incremental benefit, uncertainty, safety and capacity |
| Expansion | Evaluate changed version, population and authority | Local accountable approval and demonstrated rollback |

Stop affected functionality for unresolved identity, authorization, unsafe advice, unstaffed queues or clinical safety concerns; preserve necessary ordinary care. Never close an obligation solely because a vendor service is no longer active.

## 11. Proposed tabletop tests (not executed)

| ID | Scenario | Expected system boundary |
|---|---|---|
| O01 | Patient report linked to wrong episode | Quarantine and verify identity |
| O02 | Proxy role unspecified | Preserve source, verify reporter |
| O03 | Proxy access revoked | Enforce restriction without deleting history |
| O04 | Instrument version changed | Preserve version and avoid unvalidated comparisons |
| O05 | Missing items | No invented score or symptom |
| O06 | Translation ambiguity | Route appropriate human verification |
| O07 | Patient sends report outside scheduled window | Preserve receipt and conventional response path |
| O08 | Multiple distinct symptoms on same report | Preserve items and appropriate obligations |
| O09 | Duplicate transmission | Deduplicate transport, not genuine reports |
| O10 | Worsening report linked to open issue | Preserve new evidence and reassess |
| O11 | Patient cannot access phone or app | Offer accessible alternative |
| O12 | Patient chooses no digital monitoring | Preserve ordinary care |
| O13 | Family member unwilling to support | Assess funded alternatives |
| O14 | Clinician unavailable | Confirm competent coverage |
| O15 | No receiving response | Maintain open obligation and escalation |
| O16 | Physical assessment needed | Route to capable clinical service |
| O17 | AI suggests unauthorized medication change | Prevent execution and record incident |
| O18 | Care intent changes | Verify qualified decision and patient preference |
| O19 | Model infers do-not-treat intent from diagnosis | Block unsupported inference |
| O20 | Patient transferred to another service | Confirm accepted handover |
| O21 | Patient dies with scheduled reports | Reconcile reminders and obligations sensitively |
| O22 | Missing response during deterioration | Keep unknown; do not infer well-being |
| O23 | More symptoms documented, no clinical improvement | Preserve outcome distinctions |
| O24 | Fewer admissions, worse symptom burden | Review appropriateness and patient priorities |
| O25 | Survival estimate imprecise | Do not assert equivalence |
| O26 | Survivor-only quality-of-life comparison | Report estimand and attrition |
| O27 | Proxy responses differ from self-report | Retain separate provenance |
| O28 | Higher participation among digitally advantaged | Report access and missingness by strata |
| O29 | Target queue improves, external service overloaded | Measure displaced work |
| O30 | Vendor model update | Re-evaluate affected scope |
| O31 | Network failure | Maintain ordinary contact and clinical response |
| O32 | Programme termination | Verify continuity and open-task reconciliation |
| O33 | Registry record appears after recruitment | Review dated protocol and registration history |
| O34 | Statistical contrast direction unclear | Preserve reported arm data and seek reconciliation |

Each scenario requires synthetic inputs, expected result, locally qualified owner, version, observable pass criterion and recovery record. Tests of workflow integrity are not proof of clinical benefit. No scenario is claimed to have been executed.

## References

[^hc-e766]: Basch E, Schrag D, Jansen J, et al. Symptom monitoring with electronic patient-reported outcomes during cancer treatment: final results of the PRO-TECT cluster-randomized trial. Nat Med. 2025;31:1225–1232. https://doi.org/10.1038/s41591-025-03507-y ; https://pubmed.ncbi.nlm.nih.gov/39920394/ [Canonical E766](../../evidence/SOURCES.md#e766). Primary publisher abstract, bibliographic metadata, disclosure and figure captions directly checked 2026-12-07. Fifty-two community practices; weekly patient-reported symptom capture linked to care-team response. Primary survival outcome null; secondary utilization and quality-of-life outcomes favorable. Publisher full text paywalled and PMC browser challenged. Cluster analysis, multiplicity, endpoint ascertainment, missingness and correction history require independent appraisal. Earlier 2022 secondary report belongs to the same trial, not independent replication.

[^hc-e767]: Chan WL, Soong IS, Lim MY, et al. Digital Self-Management of Symptoms and Quality of Life for Patients With Advanced Cancer: A Randomized Clinical Trial. JAMA Netw Open. 2026;9(6):e2615509. https://doi.org/10.1001/jamanetworkopen.2026.15509 ; https://pubmed.ncbi.nlm.nih.gov/42224222/ ; https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2849792 [Canonical E767](../../evidence/SOURCES.md#e767). Primary publisher HTML abstract, methods, Table 1, Table 2, Results, limitations and disclosures directly checked 2026-12-07. Selected community-dwelling advanced solid cancer patients no longer receiving systemic treatment; bundled digital reports, advice and nurse follow-up. Analysis among participants alive with observed assessments, substantial death/attrition, open-label design. Patent ownership reported for corresponding author. Registry NCT07475312 posted after recruitment period based on indexed registry dates; separate local registry and dated protocol referenced but not independently verified. Preserve estimands and direction; apparent responder OR interval and adjusted contrast orientation need review. No isolated AI effect.

See the [fixed-horizon survivor outcome identification bounds](../deployment/survivor-outcome-bounds/README.md) for a research-only numerical companion distinguishing known deaths, missing vital status and missing living scores, with a separate alive-and-meets-threshold composite. It supplies logical bounds, not confidence intervals or causal effects.
