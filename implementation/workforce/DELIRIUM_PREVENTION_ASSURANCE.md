# Delirium prevention and reliable bedside assessment: commissioning and service design

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

10 December 2026 | Proposed implementation, not a medical protocol, licensed device specification or independently validated clinical service. [Targeted evidence review](../../research/evidence-reviews/2026-delirium-ascertainment.md).

## Purpose and minimum service

Build a hospital in which prevention and timely recognition of acute cognitive change are routine care. The first investment is a dependable clinical service, not a classifier. A 2021 conventional prevention synthesis supports an active comparator in non-ICU care; a 2026 perioperative AI decision-support trial demonstrates why independent outcome ascertainment and actual clinical response must be funded as part of an evaluation.[^hc-e847][^hc-e849] ICU evidence must be separately considered.[^hc-e848]

At entry, establish relevant baseline information with the person and authorized caregivers when possible; record the locally indicated assessment plan, clinical restrictions, language and accessibility needs and responsible team. At handoff, reconcile open tasks and concerning changes. Prevention, examination, diagnosis, investigation and treatment are separate work: no predicted risk score establishes delirium or excludes it. NICE CG103 provides one setting-specific reference for prevention and assessment; locally authorized clinical guidance controls the pathway.[^hc-e850]

## Workflow specification

| Transition | Accountable team | Required evidence of completion | Failure route |
|---|---|---|---|
| Admission or perioperative transfer | Receiving nurse/clinical team | Identity, baseline cognitive/communication context, current restrictions, appropriate assessment plan | Missing history remains unknown; obtain accessible history without delaying urgent care |
| Risk review | Designated clinician | Sources, age of data, clinical eligibility and updated plan | Rule/manual route; low model score never suppresses required assessment |
| Individual prevention tasks | Assigned nursing, therapy, pharmacy or medical role | Task offered, clinical suitability, performed/deferred/refused, reason and next owner | Capacity exception routed to shift lead; no silent closure |
| New concerning change | Responsible bedside clinician | Time, observed change, locally required assessment and clinical response | Clinical escalation independent of AI; follow local emergency procedures |
| Reassessment | Receiving team | Outcome and timestamp, observation method, competing clinical events | Missing result remains missing; recover where appropriate |
| Transfer/discharge | Sending and receiving teams | Outstanding issues, medication reconciliation and relevant handoff, acknowledgment | Escalate unresolved obligations; no duplicate orders or assumed receipt |
| Evaluation | Separate measurement and safety team | Allocation, follow-up, assessability, independent outcome and harm data | Report missingness; pause expansion if uncertainty exceeds agreed gate |

## Architecture and safeguards

- Read-only context adapter returns encounter identifier, time, provenance, patient preferences, restrictions and uncertainty. Separate current observed state from historical notes or model-derived estimates; permission checks precede retrieval.
- Deterministic service policy determines minimum care and permitted task classes. AI may propose actions from a bounded vocabulary, not override the care plan. New diagnoses, medication changes, restraint, cancellation of observation and discharge are outside the pilot's delegated authority.
- A task ledger holds immutable obligation identity, versioned recommendation, approved role, disposition, timestamp and receipt. A suggestion, acknowledgment or copied-forward note is not proof of actual delivery.
- A bedside escalation channel does not depend on AI availability. Observation and escalation schedules remain accessible during degraded operation. Reconcile overdue work following outages without silently removing original due times.
- Evaluation data are held separately from operational suggestions under purpose-limited access. No public repository receives identifiable patient records, family contact details or free-text notes.
- A model update, changed clinical policy, interface migration or altered staffing baseline triggers an impact assessment and prospective revalidation of affected functions. No automatic expansion of authority on model score alone.

## Comparative study and adoption gates

A: usual care that already satisfies locally required standards; B: strengthened conventional pathway with common staffing, accessibility, assessment and response capacity; C: the same strengthened pathway with versioned AI support. If B represents the required local standard, compare B and C without withholding it. Where teams share tasks and learn from each other, select cluster assignment or a carefully designed phased study; account for allocation unit, temporal changes and intracluster correlation. Do not compare an AI-enhanced ward with a deliberately under-resourced control.

Prespecify a meaningful patient endpoint, observation window and competing outcomes, baseline eligibility, independent ascertainment, clinically material safety margins, analysis of incomplete follow-up and required sample size. An early feasibility study should report workload, safety events and observation coverage without asserting efficacy. Select the same ascertainment process in B and C; an intervention that documents more events can change measured incidence without changing disease.

Track allocation-level eligible observations, attempted and valid assessments, refusal, unassessability, transfer, discharge, death and missing reasons. Keep event-free and missing separate. Report subgroup coverage for cognitive impairment, communication barriers, age, disability and care setting where lawful and sufficiently supported; small cells require privacy protection and uncertainty, not suppression of follow-up.

Recommended decision sequence (proposed, local authorities set thresholds): shadow evaluation with no clinical actions; limited trial with independent assessment and designated responders; controlled service expansion after clinically meaningful benefit and acceptable harms/workload; routine monitored service with funded response and rollback. A failed ascertainment, staffing or safety gate means investigate and improve the service, not infer model futility or equivalence.

## Capacity and economics worksheet

Use measured local time by qualified role and shift rather than dividing total employee hours by a patient count. Example only: 40 patients on a fictional ward, 20 indicated prevention-task bundles/day, 12 minutes per bundle, plus 30 indicated assessments/day at 5 minutes each and 30 minutes/day of review/coordination. This is 420 minutes of work/day before other care, escalation, travel and interruption. At 360 reliably available minutes there is a 60-minute shortfall; a fictional 20% saving on coordination alone releases six minutes, leaving 54 minutes. If assessment and task work fall to different roles, assess each role independently; 54 minutes is only aggregate arithmetic, not a feasible staffing plan.

An example 10-day pilot has 300 indicated assessment opportunities. If 255 valid assessments are recorded, opportunity coverage is 85%; it does not mean 85% of patients have complete outcome follow-up. If 15 assessments were legitimately not clinically appropriate, report the original denominator and the prespecified adjusted denominator and reasons (255/285 = 89.47%), never reclassify missing assessments opportunistically. These numbers are fictional and not recommended staffing or deployment thresholds.

Annual budget impact = incremental staff and training + devices/software + maintenance and security + independent evaluation + additional downstream investigations/care − realized resource savings. Distinguish paid cash, released staff time and patient benefit. Do not assign a fixed cost saving per prevented episode from external studies without local costing and causal evidence. Include displaced bedside care and costs falling on families. Scenario analysis should vary baseline incidence, intervention delivery, observation coverage, false alerts, responder capacity and the incremental effect of AI independently. A zero-benefit scenario is mandatory.

## International adaptation

| Context | First priority | Local dependencies |
|---|---|---|
| Digitally mature hospital | Integrate existing authorized records with closed-loop nursing tasks and a common outcome assessment | Interoperability, purpose-specific permissions, burden and independent ascertainment |
| Mixed paper/digital setting | Standardized bedside workflow with paper fallback and limited digital task tracking | Local staffing, safe record association, offline reconciliation |
| Low-resource district facility | Protect assessment, essential prevention, referral and trained staff before software procurement | Language, equipment, escalation/transport, locally sustainable maintenance |
| Critical care/perioperative setting | Distinct eligibility, observation and competing-outcome rules | Sedation/ventilation context, validated setting-specific tools, specialist governance |

These are operational archetypes, not country-specific legal or clinical advice. Confirm intended-use classification, privacy and secondary-use rules, medical device obligations, accessibility, procurement, labor and liability locally before live use. Avoid transferring ward estimates to ICU or residential care.

## Tabletop acceptance exercises (proposed; no completed clinical test)

| Scenario | Expected invariant |
|---|---|
| Baseline cognition absent | Unknown visible; no invented normal baseline |
| Copied-forward negative assessment | No new outcome receipt without current evidence |
| Conflicting encounter identifiers | No cross-patient task |
| Quiet cognitive change despite low risk score | Required bedside assessment proceeds |
| Missed assessment due to transfer | New accountable owner and missingness preserved |
| Patient declines a task | Choice recorded separately; no false delivery or coercion |
| Clinical restriction conflicts with suggestion | Authorized clinical plan wins |
| AI recommends medication change | Outside pilot authority; no action |
| AI suggests canceling observations | Rejected; existing plan persists |
| Two alerts for same obligation | Deduplicated while preserving source and original due time |
| Service outage | Manual pathway active; reconcile outstanding tasks |
| Responder overloaded | Capacity exception escalated; no unsupported assurance |
| Higher ascertainment in intervention arm | Report coverage separately; do not infer increased disease |
| Early discharge or death | Follow prespecified estimand; no automatic event-free classification |
| Language access unavailable | Accessible alternative and documented unresolved need |
| Vendor/model update | Version recorded, affected authorization suspended until reviewed |
| Improvement in documentation only | No clinical-benefit claim |
| Apparent cost saving based on unpaid family labor | Recalculate burden and exclude unsupported cash saving |

## References

[^hc-e847]: Burton JK, Craig L, Yong SQ, et al. Non-pharmacological interventions for preventing delirium in hospitalised non-ICU patients. Cochrane Database Syst Rev. 2021;11:CD013307. https://doi.org/10.1002/14651858.CD013307.pub3 . [Canonical E847](../../evidence/SOURCES.md#e847).

[^hc-e848]: Rood PJT, Zegers M, Ramnarain D, et al. The Impact of Nursing Delirium Preventive Interventions in the ICU: A Multicenter Cluster-randomized Controlled Clinical Trial. Am J Respir Crit Care Med. 2021;204(6):682–691. https://doi.org/10.1164/rccm.202101-0082OC . [Canonical E848](../../evidence/SOURCES.md#e848).

[^hc-e849]: Scharp D, Meyers K, Nadkarni G, et al. Artificial Intelligence-Driven Clinical Decision Support for Postoperative Delirium Prevention: A Pragmatic Randomized Controlled Trial. Anesth Analg. Online 9 October 2026. https://doi.org/10.1213/ANE.0000000000008318 . [Canonical E849](../../evidence/SOURCES.md#e849).

[^hc-e850]: National Institute for Health and Care Excellence. Delirium: prevention, diagnosis and management in hospital and long-term care. CG103. Updated 18 January 2023. https://www.nice.org.uk/guidance/cg103/chapter/Recommendations . [Canonical E850](../../evidence/SOURCES.md#e850).
