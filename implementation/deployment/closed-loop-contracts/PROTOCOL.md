# Prospective comparative access and follow-up research protocol

Proposed, not registered, approved or executed. HC2040-03, HC2040-09, HC2040-10, HC2040-18. See [evidence recheck](EVIDENCE.md), [contract specifications](CONTRACTS.md), [local dossier](LOCAL_DOSSIER.md) and [ascertainment model](ASCERTAINMENT.md). No participant, clinical interval, intervention effect, legal permission, sample-size determination or real site is represented.

## 1. Question and service boundary

For a single locally established follow-up pathway, does a specific, version-bound, clinician-authorized coordination configuration improve appropriate completed follow-up over the strongest feasible ordinary service design, without unacceptable clinical harm, inequity, privacy burden, workload transfer or loss of patient choice?

Before drafting a study, define the source event, patient and service population, responsibility boundary, case unit, clinical eligibility and exclusions, reference clinical standard, actual receiving service, follow-up window, outcome definition and uncertainty. A generic missed test result is not a clinically adequate inclusion criterion. Use the actual local clinical pathway and independent reviewers; this public prototype does not define urgency, clinical work or timing. Preserve responsibility for clinically relevant cases discovered outside the candidate system.

Distinguish two different interventions: an administrative reminder for an existing appointment and a bounded coordination draft for an already adjudicated obligation. Neither is authorized by this protocol; neither may substitute for interpretation, treatment or independent clinical judgment. A study of reminders must not claim clinical closure.

## 2. Alternatives and research sequence

| Arm or stage | Description | Required separation |
|---|---|---|
| Current care | Measured ordinary workflow including manual checks, errors, service delays and fallback | Do not assume ideal or zero-risk baseline |
| Strengthened ordinary | Feasible process simplification, responsibility clarification, active outreach, appropriate navigation and capacity improvement | Measure human effort and clinical receiving service |
| Deterministic support | Explicit validated rules plus strengthened ordinary service | Separate rules, alerts and actual action |
| Candidate AI support | Specific version, inputs, outputs, review and constrained action permissions plus the same feasible downstream service | Incremental benefit vs strongest feasible comparator |
| Combined redesign | Candidate support with additional downstream capacity or service redesign | Account for co-intervention and cost; do not attribute package effect solely to AI |

The arm choices are proposals; a local protocol may require fewer arms, an offline comparison, a factorial design or a different design. Trial evidence supporting active outreach and trigger-plus-review, alongside null organizational and active-control findings, motivates comparing serious alternatives rather than a weak comparator. [^hc-e456][^hc-e463][^hc-e457][^hc-e464]

Start with retrospective lawful aggregate analysis and independent record sampling, then offline prospective shadow evaluation where approved. Assess false alerts, missed eligible cases, model/version change, conflicting identity and unavailability. Proceed to human-reviewed comparative evaluation only under separate local approval and verified capacity. A shadow run cannot demonstrate causal service benefit or safety of execution. A successful prototype or elapsed calendar date is not a gate.

## 3. Population and ascertainment

Freeze a defined eligible-source roster or predeclare accrual rules independent of the candidate's flag. Include nondigital users, noncontact, patients who decline, outside-system records where lawfully accessible, incomplete records and unmatched identifiers. Record patient, source finding and obligation identifiers as distinct local entities; define repeat-obligation and episode aggregation in advance. Do not count repeat attempts as multiple people or completed episodes.

Independent blinded reviewers classify a prespecified sample across flagged, unflagged and unknown-flag records using the same clinical reference. Prefer probability sampling with known inclusion probabilities and sufficient support across relevant subgroups; this synthetic bounds module makes no sampling or representativeness assumptions. Log selection and nonreview reasons. Resolve disagreements through a prespecified independent procedure; unknown eligibility remains unknown. Reviewers must not use candidate output as the reference definition. For immediate care obligations, ensure a locally authorized safety process independent of research allocation.

A full population eligibility census may not be feasible. Report logical bounds for unknown eligibility/outcomes before using any additional inference. A conditional flag yield is not sensitivity. A detected-case completion rate is not whole-cohort completion. A reviewed subset may not represent the unreviewed population; probability-sampling inference and cluster variance require a separate statistical plan.

## 4. Outcomes and measures

| Domain | Unit / denominator | Evidence and adjudication | Interpretive constraint |
|---|---|---|---|
| Independently established eligibility | Source roster records and distinct adjudicated obligations | Blinded reference review with disagreement handling | Unknown not zero |
| Detection | All eligible cases, including unflagged | Reference eligibility plus version-bound flag | Unknown flag separately |
| False-alert workload | All flags, by role and severity | Independent review, active minutes | PPV conditional on known review is selective |
| Contact and access | Eligible people or obligations, prespecified | Record each offered route, noncontact, patient-reported access | Contact not understanding or consent |
| Choice | All people offered an intervention | Accessible independent decline, withdrawal, recontact policy | No penalty for decline |
| Handoff | Eligible obligations | Actual receiving acknowledgment, acceptance, rejection and capacity | Technical receipt not acceptance |
| Appropriate completion | All eligible mature obligations | Independent clinical adjudication of actual appropriate action or resolution | Task closed is insufficient |
| Delayed/unresolved | Eligible mature obligations | Prespecified reason and elapsed time | Due date not urgency |
| Clinical harm | Prespecified exposed/assigned population | Independent severity and causality review, ordinary-care comparator | No proxy-only safety certification |
| Review and rework | Eligible shifts by role | Time study, corrections, exception burden | Avoid double-counted overlapping work |
| Patient burden | Eligible participants and accessibility subgroups | Voluntary patient/caregiver time, costs, accessibility, trust | Nonresponse and missingness |
| Receiving capacity | Service-period and resource class | Actually staffed capacity, backlog, cancellations and downstream delays | Contracted slots not realized service |
| Financial impact | Provider/payer/patient/service-period | Incremental costs, payroll, support, opportunity costs | Reimbursement shift not societal savings |
| Retained competence | Eligible professionals by role | Independent unaided and fallback assessment | Assisted performance not retention |
| System resilience | Scheduled periods and all affected obligations | Downtime, unresolved actions, fallback completion and recovery audit | Fallback attempt not recovered care |

The primary patient-relevant endpoint must be fixed with clinical and patient reviewers before enrollment. An independently verified follow-up completion may still be a process endpoint, not proof of survival, diagnosis-stage change or net patient benefit. Include severity-relevant harms and uncertainty; choose a justified observation horizon and separately measure delayed events. Distinguish treatment policy, competing events, withdrawal and incomplete follow-up. For every endpoint define numerator, denominator, unit, source, window, adjudication, unavailable-data handling and analysis population.

## 5. Design and analysis

Predefine the unit of allocation and avoid contamination when staff share workflows. Cluster allocation may be justified, with cluster count, intra-cluster correlation, unequal sizes and temporal effects addressed in sample-size and inference. For stepped rollout, account for calendar time, secular changes and implementation transitions. For nonrandomized comparisons, state identification assumptions and inspect baseline differences, pretrends where appropriate and selection; use a descriptive interpretation when assumptions are not credible.

Use intention-to-treat analysis for assigned arms when allocation supports that estimand. Record actual exposure, version, review and crossovers separately. Do not exclude nonusers or unknown outcomes after assignment. Prespecify missingness sensitivity, multiplicity, rare serious harm analysis, subgroup evaluation and uncertainty. No general statistical threshold is supplied here; meaningful margins require local clinical and patient input. A nonsignificant harm difference is not noninferiority. Use an independent statistician; do not interpret toy assignment labels or logical bounds as clinical trial results.

Predeclare effect-modifier domains: baseline risk and ordinary performance, access and language, digital and non-digital participation, source completeness, receiving-service capacity, case mix, workforce availability, site and calendar time. For each, determine adequate support and privacy-safe reporting. Avoid subgroup ranking from sparse cells; retain unsupported strata and uncertainty rather than replacing them with overall averages.

## 6. Workflow safety and operational dependencies

Before any separately authorized local study, record clinical authority, owner, verification roles, actual receiving and backup capacity, independent safety oversight and patient communication. Exercise uncertain identity, material correction, stale permission, absent authorization, receiver rejection, late or absent acknowledgment, unknown action outcome, duplicate retries, partial outage, data integrity issue and fallback failure. A successful software test is not a demonstrated operational response. Verify that staff can take over without relying on the failing component. Record action and handoff evidence independently of model output.

The candidate must not infer clinical urgency or change therapy from an administrative cue. Any clinical task beyond the authorized scope requires separate evidence and review. Use safe fallback rather than silently dropping a case. If adverse signals arise, follow local incident governance and clinical care obligations; no public synthetic deadline defines a clinical action interval. Stop and investigate material version, permission or operational changes; validate before any resumption.

## 7. Independent review, reporting and publication

Before data collection, seek clinical, methods, patient/community, privacy, security, legal and operational review. Document conflicts, reviewer disagreement, dissent and changes. Preserve source access and protocol versions. Register the real study prospectively where appropriate and follow applicable ethics and data rules; this document is not a registration. Publish aggregate methods, deviations, negative results, missingness and limitations with privacy protections. Do not upload patient-identifiable or operationally sensitive records to the public repository.

Evaluate whether ordinary strengthening is sufficient, whether the candidate adds benefit, whether benefits are fairly distributed, and whether oversight and capacity can be sustained. Retire a candidate when better alternatives, unacceptable harms or infeasible operations warrant it. A conditional favorable result applies only to the investigated population, configuration and service boundary; transfer requires separate assessment. No future target date or hypothetical frontier permits clinical deployment.

## References

[^hc-e456]: Atlas SJ et al. JAMA 2023;330:1348–1358. https://doi.org/10.1001/jama.2023.18755 [E456](../../../evidence/SOURCES.md#e456).
[^hc-e463]: Murphy DR et al. J Clin Oncol 2015;33:3560–3567. https://doi.org/10.1200/JCO.2015.61.1301 [E463](../../../evidence/SOURCES.md#e463).
[^hc-e457]: Zubkoff L et al. JAMA Netw Open 2024;7:e2440269. https://doi.org/10.1001/jamanetworkopen.2024.40269 [E457](../../../evidence/SOURCES.md#e457).
[^hc-e464]: Chima S et al. Br J Gen Pract 2025;75:e306–e315. https://doi.org/10.3399/BJGP.2024.0491 [E464](../../../evidence/SOURCES.md#e464).

The proposed methods, controls and thresholds-to-be-defined are project research design, not validated by these four sources. Related project dependencies: [prospective outcome accountability](../outcome-accountability/README.md), [time-conversion protocol](../../../research/evidence-pilots/time-conversion/PROTOCOL.md), [source-to-target dossier](../../../systems/TRANSFER_DOSSIER.md).
