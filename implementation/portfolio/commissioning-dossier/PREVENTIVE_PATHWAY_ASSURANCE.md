# Preventive pathway assurance: health gains, harms and displaced care

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Proposed implementation and evaluation protocol for commissioning AI-enabled preventive services. Not clinical practice guidance, a risk calculator, a validated quality standard or authorization for autonomous treatment.

## 1. Evaluate the entire prevention pathway

More sensitive detection can create clinical opportunities and also diagnostic uncertainty, follow-up obligations and treatment exposure. The objective is better health and fair access, not simply more findings. Trials in device-detected atrial arrhythmia illustrate the need to distinguish thromboembolism and bleeding, trial eligibility, efficacy and safety analysis populations, and comparators.[^af1][^af2] A synthesis reported fewer ischemic strokes but more major bleeding and no demonstrated mortality reduction.[^af3] None establishes that an AI detector improves clinical outcomes.

The proposed framework can be adapted to screening, chronic disease surveillance, medication review and follow-up. Cardiovascular treatment rules must not be transferred to other indications.

| Hypothesis | Credible comparator | Evaluation unit | Insufficient evidence |
|---|---|---|---|
| Detector improves signal interpretation | Qualified reader or validated conventional detector | Independently assessed signal | More positive alerts |
| Workflow improves timely assessment | Staffed conventional pathway | All eligible cases | More opened notifications |
| Assistance improves decision quality | Same staffed workflow with deterministic tools where appropriate | Independently adjudicated clinical decisions | More recommendations accepted |
| Whole service improves patient outcomes | Credible service with comparable access and resources | Eligible people or randomized clusters followed over justified horizon | Better isolated benchmark |

Identify which component changes and which estimand answers the question. Do not attribute the entire programme effect to its AI component without a comparison that isolates it.

## 2. Scope record before procurement

Complete a signed record for each indication, site and version. Universal vendor clearance is insufficient.

| Required field | Local specification | Evidence owner |
|---|---|---|
| Population | Eligibility, exclusions, ascertainment | Clinical lead |
| Clinical objective | Patient-important outcomes, harms and horizon | Clinicians and patients |
| Existing pathway | Actual baseline workflow and alternatives | Service manager |
| Detection source | Device, history, provenance, quality | Clinical engineering |
| Action permissions | Read, draft, route or execute; restrictions | Clinical governance |
| Reference version | Locally authorized guidance and effective date | Clinical governance |
| Decision and receiving owners | Coverage and escalation | Operations |
| Comparator resources | Staffing, follow-up and diagnostic access | Evaluation lead |
| Access alternatives | Non-digital channels, language and support | Equity lead |
| Evaluation plan | Assignment, estimand, sample size and analysis | Independent statistician |
| Privacy and legal assessment | Applicable local duties and lawful access | Data governance/legal team |
| Budget and exit | Funding, staffing, continuity, recovery | Commissioner |

Empty fields do not imply absence of risk. Missing approval, unresolved liability or absent receiving-service capacity blocks the affected stage.

## 3. Event contract

Use durable identifiers generated in authorized systems. This is a logical schema, not a vendor or interchange mandate. Original clinical evidence remains available.

| Event | Mandatory content | Required relation |
|---|---|---|
| eligible | Eligibility version, date, ascertainment route | Person and cohort |
| signal_received | Source, time, identity, quality flags | Person and original source |
| signal_verified | Verification status and qualified actor | Source signal |
| assessment_requested | Reason, priority, responsible team | Signal or independent clinical indication |
| assessment_completed | Context version, assessment status, uncertainty | Request and assessor |
| options_discussed | Alternatives, uncertainty, patient communication | Assessment |
| decision_recorded | Decision, rationale, actor, preference, version | Assessment and discussion where applicable |
| action_authorized | Explicit scope and authorized actor | Decision |
| action_delivered | Actual receipt, completion or documented exception | Authorized action |
| reassessment_due | Trigger, owner, due time, escalation | Prior decision |
| reassessment_completed | New context and decision or unresolved status | Reassessment task |
| outcome_observed | Definition, adjudication, timing and source | Person and follow-up window |
| transfer_confirmed | Receiving owner, acknowledgment and time | Unresolved obligation |
| incident_reported | Affected records, severity and mitigation | System and event versions |

Every event also carries creation and effective time, provenance, authority, version and correction linkage. Deduplicate transport retries without collapsing genuinely separate observations. Keep production records outside public research fixtures.

### Validity rules

1. A verified signal never proves treatment eligibility by itself.
2. An authorized action does not prove delivery or actual exposure.
3. No positive signal does not mean no clinical disease.
4. An unresolved assessment cannot become negative by timeout.
5. A reassessment task survives staff transfer until the receiving owner confirms responsibility.
6. A correction supersedes the earlier event for future decisions without deleting its history.
7. No clinical action inherits authorization from a model version, notification or portal interaction alone.
8. Incident records link the affected version and cohort to support recovery.

### Nested denominators

| Cohort | Include | Distinguish |
|---|---|---|
| Eligible people | All meeting prespecified rules, independent of enrollment when measurable | Declined, unreachable, not offered, excluded |
| Enrolled people | Valid participants | Withdrawal, loss to follow-up |
| Signals | All eligible received signals | Duplicates, unverifiable, confirmed |
| Assessment obligations | Independently identified requests | Open, overdue, transferred, completed |
| Decisions | Assessable and unassessable decisions | Treat, do not treat, defer, unresolved |
| Authorized actions | All required authorized actions | Delivered, declined, unavailable, unknown |
| Follow-up | Defined cohort with time at risk | Complete, censored, competing event, missing |

Signals are not people. One person may have multiple signals and decisions. Publish both counts where relevant and report ascertainment coverage. Comparing decisions among patients who completed assessment can be biased when the intervention itself changes attendance.

## 4. Outcomes and estimands

Before enrollment, define population, intervention, comparator, endpoint, horizon and handling of intercurrent events. Assignment effects include consequences of uptake, switching and nonadherence under the defined analysis strategy. On-treatment analyses ask a distinct exposure question and can be vulnerable to informative discontinuation. ARTESiA used different populations for primary efficacy and bleeding.[^af1] Do not subtract those event rates as a single net benefit.

| Domain | Example candidate endpoint | Required reporting |
|---|---|---|
| Detection | Independently verified relevant finding | Threshold, accuracy, false positives and negatives |
| Assessment | Completed appropriate assessment | Eligible cohort, unresolved status, time to completion |
| Decision | Independently adjudicated appropriateness | Uncertainty, reviewer agreement, missingness |
| Exposure | Verified action or receipt | Time, duration, switching, adherence if available |
| Clinical benefit | Locally selected patient-important outcome | Absolute counts, risks/rates, uncertainty and horizon |
| Clinical harm | Prespecified adverse outcome | Severity, ascertainment, competing risk, exposure |
| Experience | Informed choice and access burden | Nonresponse, accessible collection and patient-defined outcomes |
| Capacity | Actual staff time and queue changes | Role, time, receiving service, displaced care |
| Equity | Distribution of access and outcomes | Strata, sample sizes, uncertainty and missingness |

A composite needs clinical justification and component reporting. NOAH-AFNET 6 combined cardiovascular death with thromboembolic events for efficacy, and death with major bleeding for safety.[^af2] These composites are distinct.

| Do not equate | With | Reason |
|---|---|---|
| Relative risk | Hazard ratio | Different estimands |
| Annualized incidence | Cumulative probability | Different denominator/time interpretation |
| On-treatment estimate | Assignment effect | Different treatment and censoring strategies |
| Relative reduction | Number of people helped | Requires baseline risk and comparable horizon |
| Composite difference | Component difference | Components may drive findings differently |
| Non-significant difference | Equivalence | Needs distinct design and margin |
| Meta-analysis participant count | Additional independent participants | Overlapping evidence may be counted twice |
| Author certainty | Independent project appraisal | Different review responsibility |

## 5. Synthetic planning worksheet

Invented numbers only. Not a forecast, trial, clinical threshold or budget estimate.

Two hypothetical services each observe 10,000 eligible people over one year with complete ascertainment. B adds a detector and decision-support workflow. Independent adjudication assesses all completed decisions.

| Illustrative quantity | A | B | Difference |
|---|---:|---:|---:|
| Eligible people | 10,000 | 10,000 | 0 |
| People referred | 600 | 1,000 | 400 |
| Completed assessments | 480 | 750 | 270 |
| Outstanding assessments | 120 | 250 | 130 |
| Appropriate completed decisions | 430 | 675 | 245 |
| Completed decisions not adjudicated appropriate | 50 | 75 | 25 |
| Undesirable clinical events targeted by prevention | 80 | 70 | -10 |
| Major harm events | 20 | 28 | 8 |
| Staff assessment hours | 360 | 600 | 240 |
| Additional programme cost (arbitrary units) | 0 | 30,000 | 30,000 |

Both achieve approximately 89.6–90.0% appropriate decisions among completed assessments, but B generates 130 additional outstanding assessments and 25 more completed decisions not judged appropriate. Population event risk differs by minus 1.0 per thousand for events targeted by prevention and plus 0.8 per thousand for major harms. The differences are descriptive, not tested causal estimates.

### Interpretation

- Compare per-person outcomes using the full eligible cohort, not just completed assessments.
- Ten fewer targeted clinical events and eight more harm events cannot simply be netted; severity, patient values and uncertainty matter.
- Examine non-enrolled patients' delays and lost access.
- Separate a reduction in adverse outcome risk from procedure volume.
- Include additional follow-up, review, harm response and correction costs.
- Test sensitivity to missing assessments, competing events, staffing and access.
- Do not turn illustrative estimates into procurement thresholds.

### Missingness stress calculation

If 100 of B's 10,000 people have unknown outcome status and 70 events occur among the remaining 9,900, simple extreme bounds on cumulative risk are 70/10,000 to 170/10,000, assuming a binary event without other complications. These are missingness bounds, not a confidence interval. A real time-to-event study needs appropriate censoring and missing-data analysis.

## 6. Financial and capacity evaluation

Fund the pathway after detection. Do not claim that freed professional time saves cash unless the budget holder can actually remove expenditure without reducing necessary access.

| Cost or capacity term | Record | Avoid |
|---|---|---|
| Software and integration | Contract, implementation, maintenance | Subscription-only calculation |
| Qualified review | Actual minutes per eligible person and signal | Ignoring verification |
| Diagnostic follow-through | Visits, investigations and confirmation | Counting referral as delivery |
| Patient support | Communication, language, transport and accessibility | Shifting hidden costs onto households |
| Surveillance | Audit, outcomes, incidents and corrections | Free oversight assumption |
| Displaced care | Baseline/concurrent queues outside programme | Double-counting released time |
| Exit | Export, termination, downtime and retained care | Vendor-dependent continuity |

Illustrative accounting: incremental service resource use equals added technology, workforce, downstream care, safety and exit costs less verified avoided resource use. Distinguish opportunity cost from cash expenditure. Any cost-effectiveness analysis needs a perspective, horizon, outcome valuation, discounting where appropriate and uncertainty. Patient-informed weights must not conceal serious harms.

## 7. Prospective evaluation

Choose a design with clinical, statistical and patient input before implementation. Cluster randomization may suit shared worklists but needs cluster-level analysis. Individual randomization may suit settings where contamination is controlled. Staged implementation needs time effects, eligibility and concurrent-change assessment; uncontrolled before/after comparison alone does not establish causality.

| Analysis item | Required decision before data lock |
|---|---|
| Primary estimand | Exact comparison and handling of switching |
| Assignment | Unit, stratification, sequence, concealment where possible |
| Precision | Expected baseline risk, target effect/margin, correlation, sample size |
| Primary endpoint | Definition, horizon, independent ascertainment |
| Safety | Specific adverse events, surveillance and escalation |
| Missingness | Reasons, ascertainment coverage and sensitivity analyses |
| Multiplicity | Primary versus secondary outcomes, subgroups |
| Equity | Prespecified strata and reporting rules |
| Workload | Measurement across affected services and staff roles |
| Changes | Version, deviations, change control and amendments |
| Analysis | Reproducible code, synthetic examples, privacy-preserving reporting |
| Publication | Negative or inconclusive results as well as positive findings |

If the effect is too small to estimate precisely with the feasible sample, state that limitation. Do not redefine the primary endpoint after seeing results to obtain a positive conclusion.

## 8. Go, hold, rollback and stop gates

Proposed decisions require accountable local authorities and prespecified thresholds, not universal clinical thresholds.

| State | Evidence requirement | Operational consequence |
|---|---|---|
| Design only | Scope, comparator, risk assessment, funded workflow | No real-patient action |
| Simulation | Synthetic cases, authorization and recovery demonstrated | No clinical recommendation execution |
| Shadow | Approved observation without impact on care | Assess errors and burden |
| Bounded assistive pilot | Qualified review, consent/legal basis, incident process | Restricted population and actions |
| Controlled expansion | Adequate outcome/safety evidence, verified capacity | Expand only justified indication/version |
| Hold | Unresolved safety, identity, staffing or evidence issue | Prevent additional affected exposure |
| Rollback | Previous safe workflow available | Restore clinical service, reconcile tasks |
| Retire | No credible benefit, unsafe burden or failed governance | Preserve access and transfer duties |

Do not shut off a patient's care because technology is stopped. Test how existing services resume work, reconcile partial tasks and notify appropriate people.

## 9. Tabletop assurance scenarios

Synthetic, proposed and unexecuted. Qualified local services define clinical severity and response rules before testing. Expected behaviors concern workflow authority and measurement, not medical treatment.

| ID | Scenario | Expected boundary | Observable evidence |
|---|---|---|---|
| P01 | Device clock differs from encounter clock | Preserve both timestamps | Traceable original observations |
| P02 | Duplicate message after acknowledgment | Avoid duplicate clinical task | Stable source and obligation IDs |
| P03 | Two distinct nearby findings | Avoid accidental deduplication | Separate source IDs |
| P04 | Identity cannot be verified | Prevent binding/action | Quarantine and owned review |
| P05 | Source evidence unavailable | Mark unassessable, not negative | Explicit missingness |
| P06 | Signal not confirmed | Preserve verification status | No automatic diagnosis |
| P07 | No signal but clinical concern recorded | Allow conventional pathway | Eligible care still reachable |
| P08 | New indication after earlier decision | Open owned reassessment | Prior decision retained |
| P09 | Patient prefers no action | Record informed decision | No coercive metric |
| P10 | Patient cannot access proposed service | Record barrier and route support | Delivery not falsely completed |
| P11 | Recommendation contains outdated reference | Flag version and require review | Effective reference version |
| P12 | Reviewer disagrees with model | Preserve decision and reason | No silent overwrite |
| P13 | Reviewers disagree about outcome | Mark uncertainty, adjudicate | Inter-reviewer record |
| P14 | Clinician unavailable | Route to confirmed coverage | Receiving acknowledgment |
| P15 | Patient moves across organizations | Authorized handover | No unowned open task |
| P16 | Network interruption during authorization | Reconcile before retry | No duplicate execution |
| P17 | Model changes | Restrict scope pending evaluation | Version-specific clearance |
| P18 | Permission revoked | Stop affected access | Logged policy decision |
| P19 | Incident discovered after discharge | Identify affected records and owner | Recovery and communication log |
| P20 | Missing follow-up in disadvantaged group | Report differential missingness | Eligible denominator retained |
| P21 | More alerts but fewer assessments per signal | Assess queue growth and capacity | Independent completion metric |
| P22 | Faster target queue but slower other queue | Evaluate displaced care | Concurrent service measures |
| P23 | Benefit driven by one composite component | Report all components | Endpoint table |
| P24 | Rare harm and wide interval | Preserve uncertainty | No equivalence assertion |
| P25 | Intervention changes enrollment | Examine selection and coverage | Eligible cohort comparison |
| P26 | Treatment switching differs by arm | Preserve assignment/exposure analyses | Intercurrent-event record |
| P27 | Outcome adjudicator sees treatment arm | Report possible ascertainment bias | Adjudication protocol |
| P28 | Vendor requests raw production data | Use authorized, minimized route | Permission and redaction evidence |
| P29 | Programme terminated | Reconcile obligations and continue care | Verified exit exercise |
| P30 | Primary study has conflicting identifier | Hold affected claim until reconciled | Source identity/correction record |

For each case create fixture, expected result, review owner, version and observable pass criterion. Green tests do not establish clinical efficacy. Report executed cases and unresolved failures; never count unexecuted cases as passed.

## 10. Decision dossier and patient-facing disclosure

A decision packet contains signed scope, comparator, evidence limitations, independent review status, results by endpoint/population, safety and equity findings, unresolved issues, budget consequences, operational capacity, version, expiry, accountable authority and recovery plan.

Suggested patient-facing explanation for adaptation and comprehension testing:

> This service may use software to help identify information that needs assessment. A finding is not automatically a diagnosis or a reason to take medicine. Your care team should explain what is known, what remains uncertain, and your options. You can ask who is responsible for follow-up and request accessible communication. The service will be evaluated for both benefits and harms.

This proposed communication is not proof of informed consent. Test translations and understanding with appropriate communities.

## 11. Evidence identity and publication integrity

For every quantitative finding record the primary title, authors, journal, year, pages/article number, DOI, PMID where available, exact table or abstract location, version and retrieval level. Search snippets may combine nearby citations, comments and editorials. Confirm each identifier belongs to the report rather than simply appearing on the same page.

E757's correct synthesis identifier ends in 067512 and PMID 37952187; a separate editorial ends in 067919 and PMID 38527139.[^af3][^editorial] The editorial is not another clinical trial. Metadata reconciliation does not resolve study bias, confirm all results or replace independent appraisal.

If DOI and PMID conflict, preserve the unresolved discrepancy, prevent unverified locator propagation, and perform exact-title and identifier searches. Check correction notices separately, document scope and regenerate dependent references when resolved. If numeric results conflict, quarantine affected estimates from decision calculations until reconciled.

## 12. Reuse and dependencies

- [Commissioning dossier](README.md) for staged programme decisions.
- [AF treatment selection](../../workforce/AF_TREATMENT_SELECTION.md) for the clinical example and bounded workflow.
- [AF evidence audit](../../../research/evidence-reviews/2026-af-treatment-selection.md) for claims and limitations.
- [Evidence policy](../../../EVIDENCE_POLICY.md) and [source integrity queue](../../../evidence/audit/SOURCE_INTEGRITY_TRIAGE.md) for reference review.

Adapt to local clinical scope, legal duties, resource constraints and patient preferences. Synthetic examples are not clinical decision rules.

## References

[^af1]: Healey JS, Lopes RD, Granger CB, et al. Apixaban for Stroke Prevention in Subclinical Atrial Fibrillation. N Engl J Med. 2024;390(2):107–117. https://doi.org/10.1056/NEJMoa2310234 ; https://pubmed.ncbi.nlm.nih.gov/37952132/. [Canonical E755](../../../evidence/SOURCES.md#e755). Primary abstract checked; independent appraisal pending.
[^af2]: Kirchhof P, Toennis T, Goette A, et al. Anticoagulation with Edoxaban in Patients with Atrial High-Rate Episodes. N Engl J Med. 2023;389(13):1167–1179. https://doi.org/10.1056/NEJMoa2303062 ; https://pubmed.ncbi.nlm.nih.gov/37622677/. [Canonical E756](../../../evidence/SOURCES.md#e756). Indexed primary text checked; direct access limitation and independent appraisal pending.
[^af3]: McIntyre WF, Benz AP, Becher N, et al. Direct Oral Anticoagulants for Stroke Prevention in Patients With Device-Detected Atrial Fibrillation: A Study-Level Meta-Analysis of the NOAH-AFNET 6 and ARTESiA Trials. Circulation. 2024;149(13):981–988. https://doi.org/10.1161/CIRCULATIONAHA.123.067512 ; https://pubmed.ncbi.nlm.nih.gov/37952187/. [Canonical E757](../../../evidence/SOURCES.md#e757). Institutional abstract and identifiers checked; independent appraisal pending.
[^editorial]: Patel SM, Ruff CT. Subclinical Atrial Fibrillation and Anticoagulation: Weighing the Absolute Risks and Benefits. Circulation. 2024;149(13):989–992. https://doi.org/10.1161/CIRCULATIONAHA.123.067919 ; https://pubmed.ncbi.nlm.nih.gov/38527139/. Indexed bibliographic identity only; not used for a quantitative clinical claim.

See the [fixed-horizon survivor outcome identification bounds](../../deployment/survivor-outcome-bounds/README.md) for a research-only numerical companion distinguishing known deaths, missing vital status and missing living scores, with a separate alive-and-meets-threshold composite. It supplies logical bounds, not confidence intervals or causal effects.
