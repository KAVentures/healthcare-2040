# Prospective measurement of whole-pathway access and unresolved time

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Research and implementation proposal, not a staffing recommendation, clinical triage policy, waiting-time standard, forecast or deployment authorization.

## 1. Specify the target before observing the dashboard

The question is whether a defined service configuration improves clinically appropriate access and completed care in its intended eligible population, with acceptable safety and resource consequences. Define eligibility independently of the AI's apparent successes or the service's waiting-list closure process. Separate clinical outcome, service flow, implementation measures and costs.

OECD's waiting-time chapter illustrates why measures among people still waiting and measures tied to treatment are not interchangeable, and why different recorded start points limit comparison.[^e161] These distinctions matter even within a single institution when a software or administrative process changes. The proposed measures here are local research definitions, not national reporting rules.

## 2. Units, clocks and evidence

| Field | Required specification |
|---|---|
| Original eligible unit | Patient, episode or distinct obligation; avoid duplicate persons in patient measures |
| Entry time | Prespecified clinically relevant or service-defined original time origin |
| Stage timestamps | Actual observed arrival, assessment, handoff, receipt and action, each with provenance |
| Administrative events | Booking, cancellation, status changes, transfer, closure; not clinical outcome automatically |
| Appropriate disposition | Independently adjudicated outcome, including justified non-action where defined |
| Completion time | Evidence-supported time of the defined event, not time when the record was updated |
| Observation time | When evidence became available; may differ from actual event time |
| Cutoff | Fixed analysis time or individual follow-up horizon |
| Unresolved state | Known pending need, uncertain outcome, or separate competing/undefined state |
| Exposure | Assigned strategy, actual version, service, workflow and resources |
| Access | Actual communication route, availability, support and barriers, where lawfully measured |
| Resource measure | Qualified role, site, interval, actual activity and receiving workload |

Keep original timestamps when records are transferred or corrected. Preserve the as-of evidence set and later updates, without silently rewriting historical reports. If the true entry or event time is uncertain, report uncertainty; do not manufacture precision. The accompanying elapsed-time model assumes known entry times and a defined completion event for every record, so it does not solve uncertain eligibility or entry-time linkage.

## 3. Distinct access measures

| Measure | Denominator / definition | Interpretation limit |
|---|---|---|
| New eligible arrivals | Independent original roster entering during interval | Recorded list additions may differ |
| Stage throughput | Verified transitions at defined stage | Not necessarily end-to-end care |
| Appropriate disposition by horizon | Original eligible cohort with defined outcome | Include unknowns and prespecified competing-event handling |
| Actual performed care | Original cohort for which action remains defined and indicated, as prespecified | Distinguish appropriate non-action |
| Open stock | All unresolved obligations at a defined boundary | Administrative open records may not match true pending need |
| Current waiting distribution | Elapsed time among those actually still waiting at cutoff | Not a completed-cohort waiting measure |
| Completed-only wait distribution | Wait among records with independently established event | Selected subset, not full-cohort access |
| Cumulative completion | Proportion of original cohort with independently supported event by each horizon | Not a causal effect; missingness and competing events matter |
| Restricted unresolved time | Elapsed unresolved time up to a common horizon, where defined | A research burden measure, not clinical harm or urgency |
| Ordinary-service outcomes | Independent eligible population using shared resources | Intervention-only measures miss displacement |
| Patient experience | Appropriate instrument and invitation/response counts | Response selection and accessibility |

Prespecify whether a clinically appropriate non-action counts toward the primary disposition endpoint or is a separate outcome. A patient can have an appropriate disposition without a performed procedure. Death, competing events, withdrawal and changes in eligibility may require separate estimands and analyses. Do not mechanically classify every competing event as a clinical failure or apply the simple binary model when the outcome is undefined.

Report the full distribution of access measures with justified clinically relevant horizons, not only a mean. For a common fixed elapsed horizon, the original cohort proportion with a defined event and the sum of time unresolved can complement completed-only waits. These measures do not make all days equally clinically important. Clinical urgency, patient choice, safety and meaningful outcomes require separate assessment.

## 4. Stock-flow reconciliation

For a defined administrative list, the accounting identity is opening stock plus new entries and reopened/transferred-in entries minus all exits equals closing stock. Classify every exit by independently supported reason: actual appropriate event, justified revised disposition, appropriate transfer, withdrawal, administrative correction, competing event, or unknown. Do not label all exits as care delivered. Maintain a distinct clinical obligation account.

For the fictional mandatory-task model with no exits except completion, cumulative arrivals A and cumulative completions D give the end-of-period unresolved stock A-D. Its sum over periods equals accumulated restricted unresolved time with the model's timing convention. This exact identity is proved in [MODEL.md](MODEL.md). It is not a steady-state approximation and does not infer a future waiting time from the size of a list.

For real overlapping pathways, use unique original identities and declared stages to avoid multiplying or deleting work in joins. Reconcile unmatched records, corrections and source coverage. If administrative and independent clinical counts disagree, investigate; do not force reconciliation by recoding an unknown as a completed event.

## 5. Uncertain timing and incomplete verification

Preserve the distinction between verified completion at a known date, independently verified pending status, a reported but unverified closure date, and an unknown outcome. A logical bound on a finite cohort can state what remains compatible with the evidence and declared assumptions before introducing unverified missing-data assumptions.[^e656]

The [uncertain elapsed-time calculation](UNCERTAIN_TIME.md) permits a set of possible elapsed completion days per record and an independently stipulated overall cap on wrong reported dates. It returns exact extrema for the cumulative completion count at each elapsed time and the total restricted unresolved burden. The cap is hypothetical; agreement among reviewers or a convenience audit does not establish an absolute cap. The example uses independent known eligibility and a defined common outcome; it is not a survival model or a confidence interval.

If only a probability sample is independently reviewed, use an analysis reflecting the actual sampling design, verification uncertainty and clinical endpoint, as described in the [random audit research](../../../research/simulations/audit-uncertain-observations/README.md). If an outcome is undefined or competing events are informative, select a suitable method with qualified statistical review. Do not assume complete cases represent all eligible people.

## 6. Comparative evaluation design

Define the current approved service, optimized conventional alternative and incremental AI package. Consider a separate coordinated capacity package if appropriate. Actual receiving staff, clinical authority, protected care and alternative routes must be established. Do not intentionally provide inferior clinically necessary care to construct a comparison.

Where feasible, select an appropriate cluster, individual or staged allocation design with independent review. Shared downstream queues, staffing spillover, learning, time trends and interference can affect a comparison. The allocation unit and estimand must reflect these conditions. Preserve assigned strategy separately from actual use and version, and do not condition the primary analysis on completed care or successful AI exposure.

For example, improved detection can increase observed demand and temporarily increase recorded waiting stock even as appropriate identification improves. A before/after comparison may confound this with staffing, seasonal demand, referral policy, eligibility changes or better ascertainment. Distinguish detection, new eligible need, inappropriate referral, actual capacity and clinical outcomes.

The historical review of conventional interventions could not pool heterogeneous findings and did not establish firm effects.[^e698] It is not a basis for a sample-size calculation or a prediction of AI effect. A local study requires appropriate clinical endpoint, actual resource measurements, uncertainty, patient involvement, privacy and approval.

## 7. Fictional reporting example

For 100 original eligible obligations, suppose 60 are independently verified as performed care, 10 as appropriate non-action, 20 as unresolved and 10 unknown. If 15 of the unresolved cases are administratively closed, the clinical categories do not change. If the prespecified binary endpoint counts both performed care and appropriate non-action as success, verified successes are 70/100, and the logical success interval is 70–80% under correct labels, meaningful binary outcomes and no missing eligibility. The administrative closure count does not narrow that interval.

An illustrative improvement from 30 to 20 days among completed cases cannot establish improvement in overall access if the original cohort, outcome definition and unresolved distribution change. Report completed counts, current waiting stock, defined clinical disposition, full-cohort completion over time, missingness and actual harms separately. No numbers here are clinical targets.

## 8. Reporting and review

Report the original population and entry time, actual stage counts, evidence-supported clinical outcomes, current waiting distribution, completed-only wait distribution, full-cohort time measures and uncertainty, competing and undefined outcomes, transfers, source coverage, actual resources, ordinary-service outcomes, cost and patient experience. Disclose changes in definitions and source coverage before comparing periods or sites.

The research report should identify which stage actually improved and what remains uncertain. Clinical concerns require appropriate local action regardless of the statistical result. Independent reviewers must assess the actual reference quality, design and clinical interpretation before a benefit claim or expansion. No clinical exposure is authorized by this protocol.

## References

[^e698]: Ballini L, Negro A, Maltoni S, Vignatelli L, Flodgren G, Simera I, Holmes J, Grilli R. Interventions to reduce waiting times for elective procedures. Cochrane Database Syst Rev. 2015;(2):CD005610. https://doi.org/10.1002/14651858.CD005610.pub2. [Canonical E698](../../../evidence/SOURCES.md#e698). Official Cochrane full abstract, plain-language summary and PubMed abstract checked 2026-12-06. Eight heterogeneous studies, low to very low certainty, search through November 2013; no general or AI-specific effect established. Independent full-text appraisal pending.
[^e035]: NHS England. Demand and capacity models; demand and capacity core model. https://www.england.nhs.uk/ourwork/demand-and-capacity/service-level-demand-and-capacity-planning/models/ ; https://www.england.nhs.uk/ourwork/demand-and-capacity/service-level-demand-and-capacity-planning/models/demand-and-capacity-core-model/. [Canonical E035](../../../evidence/SOURCES.md#e035). Official core-model HTML description opened 2026-12-06; planning methodology for simple elective pathways, not efficacy evidence or a universal standard. Model workbook not examined.
[^e161]: OECD. Health at a Glance 2025: Waiting times. https://www.oecd.org/en/publications/health-at-a-glance-2025_8f9e3f98-en/full-report/waiting-times_3a1021fa.html. [Canonical E161](../../../evidence/SOURCES.md#e161). Official chapter and indexed definition/comparability text checked 2026-12-06; differing time origins and waiting-list versus treatment measures. Descriptive comparative context, not a causal AI effect.
[^e656]: Manski CF. Partial identification with missing data: concepts and findings. Int J Approx Reason. 2005;39(2–3):151–165. https://doi.org/10.1016/j.ijar.2004.10.006. [Canonical E656](../../../evidence/SOURCES.md#e656). Previously source-checked methodological background, not independent validation of these calculations.

Independent methodological and clinical review remains pending. These sources do not provide the fictional model inputs, clinical thresholds or a local authorization.
