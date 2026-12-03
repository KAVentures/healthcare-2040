# Prospective trial of closed-loop handoff reliability

**Research proposal only.** Requires independent clinical and statistical review, patient involvement, privacy approval, appropriate authorization, and locally approved escalation and fallback arrangements. No specific clinical action, time window or threshold is established here.

## Question and hypotheses

Does context-aware AI-supported transfer improve independently verified timely completion of necessary care beyond an optimized conventional structured handoff? Does it preserve or improve patient safety, receiving-team workload, equity and continuity when multiple transfers occur? The package effect and the component effect are separate questions. A non-AI comparator is necessary because both promising and null findings exist for conventional handoff programmes.[^hc-e554][^hc-e555] Generated notes may have high automated similarity but inferior clinical ratings; an assessment based only on text scores is inadequate.[^hc-e557]

### Arms

- A: current approved care with existing required clinical safeguards.
- B: structured conventional handoff with source-linked facts, unresolved tasks, receiving acknowledgment, clarifications and accepted ownership.
- C: identical B workflow plus AI-assisted retrieval, draft generation, discrepancy detection and suggested task extraction, with the same clinical permissions, fallback and staffing policy.

Use the same clinical indication rubric in all arms. The intervention cannot remove required safety channels. If B changes receiving capacity, apply it equally to C or identify it as an additional randomized factor. Record model, retrieval, template, interface and workflow versions. B versus A estimates reform; C versus B estimates incremental AI package value. A trial of C versus A alone cannot isolate AI's contribution.

## Population and assignment

Choose a bounded setting such as ED-to-inpatient, shift-to-shift, or discharge-to-community; do not pool unlike transition types without a prespecified hierarchy. Include all eligible episodes at the decision to transfer care, including delayed, rejected, cancelled, redirected, unacknowledged and unobserved attempts. Record eligibility before intervention. Include patients requiring language support and non-digital access; document exclusions and reasons.

Randomize operationally separable clinical clusters with concurrent controls when feasible. Map shared clinicians, common source systems, bed pools and receiving queues before choosing the randomization unit. If exposure crosses arms, record it; use assigned-arm analysis as primary, not actual summary usage. If staged rollout is necessary, prespecify calendar and exposure time, learning and model-version changes using [phased rollout](../phased-rollout/PROTOCOL.md). Do not treat a shift, document or rating as a unique independent patient.

## Independent reference and observation

Create a prespecified clinician-approved rubric for clinically material source facts, uncertainties, required actions, timing, ownership, context changes and correct alternatives. Preserve contemporaneous source snapshots before viewing generated output. Include independently sampled episodes with no transfer note and no task identified by the AI. Use two qualified adjudicators with disagreement recorded and an independent resolution process; do not define truth as agreement with the source note alone. Separate missing source information, unresolved clinical uncertainty and objectively incorrect information. For transfers across organizations, verify receiving records through authorized access rather than treating sender status as outcome.

Observe patient-level and task-level outcomes, linked by approved pseudonyms. Sample all relevant channels and shifts with known selection probabilities; use appropriate weights. Include non-response and records that cannot be linked. Mask adjudicators to study arm where feasible, and assess masking limitations. Incomplete follow-up cannot count as no event. Record patient and clinician feedback using instruments chosen for the endpoint rather than assuming satisfaction reflects safety.

## Outcome plan

| Domain | Numerator | Denominator | Key distinction |
|---|---|---|---|
| Primary proposed effectiveness | Necessary tasks correctly completed by clinically approved deadline | All independently adjudicated necessary tasks in eligible episodes | Includes unflagged tasks and failed transfers |
| Primary proposed safety | Clinically material missed or delayed care, by severity | All eligible episodes or prespecified patient window | Independent clinical ascertainment |
| Information fidelity | Correct and current material facts, with uncertainty retained | All reference facts | False additions and omissions separate |
| Receiver understanding | Correct response to prespecified clarification/recall assessment | All sampled eligible receiving opportunities | Not delivery or opening |
| Ownership | Named receiving service explicitly accepts responsibility | All tasks requiring transfer | Source remains responsible until accepted or approved exception |
| Completion | Verified clinically appropriate action or approved non-action | All necessary tasks | Acknowledgment not completion |
| Patient experience | Informed understanding, access to contact and reported unresolved needs | All invited patients; response denominator | Non-digital channels, accessibility |
| Resource burden | Sending, receiving, clarification, escalation, correction and restoration minutes | All assigned episodes and staff roles | No workload transfer hidden |
| Unrelated necessary work | Verified timely completion | All sampled unrelated tasks | Shared attention displacement |
| Outcomes | Prespecified clinical outcomes and severity | All eligible patients with observation windows | No composite-only claims |
| Equity | Each endpoint by prespecified access groups | Each group denominator | Missingness and adverse tails |

Clinical leaders and patient partners must set task-specific deadlines, safety margins, minimum observation time and rescue triggers before launch. Statistician sets cluster-adjusted sample size, multiplicity, sequential monitoring and missingness plan. Report absolute event counts, confidence intervals, effect scales, time windows and subgroup denominators. Do not equate no significant difference with noninferiority. A safety margin must be clinically justified and not chosen after observing data.

## Ascertainment and causality

The episode denominator is fixed before the handoff. Do not analyze medical errors only among those with a completed handoff as if randomized groups remained comparable: this can condition on a postallocation event, as the conventional ward study's assessment illustrates.[^hc-e555] Use all assigned episodes as the primary denominator; report descriptive per-delivered and per-accepted estimates separately. Distinguish transfer cancellation for clinical reasons from loss of ownership, and death, discharge, treatment refusal or legitimate indication change from missing outcomes. Prespecify competing events and appropriate time-to-event estimands. Do not infer patient benefit from improved process endpoints alone.

Use mixed models or design-based cluster analysis suited to the assignment unit, with baseline-adjustment plan and cluster-level sensitivity. Track repeated person episodes and shared receiving staff. For unverified outcomes, present logical bounds and prespecified missing-not-at-random sensitivity, not a single imputed optimistic estimate. Examine context completeness, handoff duration, receiver burden and clinical outcome separately. Report operational changes and failures, not just model changes. Prespecify version-specific analysis and freeze outcome rubric. Publish unsuccessful and neutral results.

## Staging and pause criteria

Shadow evaluation uses no care-changing output. Assistive deployment only produces drafts and contextual suggestions reviewed within an approved workflow. The sending and receiving responsibilities remain explicit. Bounded operational changes require independent review, sufficient receiving and rescue resources, source access, local clinical authorization and validated restoration. Pause the affected pathway for possible serious missed care, loss of task ownership, invalid identity linkage, inaccessible necessary source data, inability to escalate or unreliable outcome ascertainment. Any possible severe patient-care issue requires immediate local clinical triage; research reporting does not replace care.

At rollback preserve all unresolved tasks, source snapshots, owners, acknowledgments, correction history and approved alternative route. Reconcile sending and receiving queues and verify affected patients' outcomes, not simply software recovery. Record actual handoff and care status for patient communications. Continue outcome monitoring at approved intervals to detect rebound.

## Sign-off

Clinical owner approves task semantics and escalation. Receiving and sending teams approve capacity and roles. Patient partner approves understandable communication and contact. Independent reviewer checks outcome evidence and harm. Statistician approves estimand and sample size. Privacy/security leads approve data flow and integrity. Service manager approves recovery exercise and staffing. Record dissent, decision version, review date and unresolved issues. If B meets goals and C does not add clinically meaningful value, prefer B pending stronger evidence.

## References

[^hc-e554]: Starmer AJ et al. Changes in Medical Errors after Implementation of a Handoff Program. N Engl J Med. 2014;371:1803–1812. https://doi.org/10.1056/NEJMsa1405556 ; https://pubmed.ncbi.nlm.nih.gov/25372088/ [Source record E554](../../../evidence/SOURCES.md#e554).

[^hc-e555]: Tam P, Nijjar AP, Fok M et al. Structured patient handoff on an internal medicine ward: A cluster randomized control trial. PLoS One. 2018;13:e0195216. https://doi.org/10.1371/journal.pone.0195216 [Source record E555](../../../evidence/SOURCES.md#e555).

[^hc-e557]: Hartman V, Zhang X, Poddar R et al. Developing and Evaluating Large Language Model–Generated Emergency Medicine Handoff Notes. JAMA Netw Open. 2024;7:e2448723. https://doi.org/10.1001/jamanetworkopen.2024.48723 ; https://pubmed.ncbi.nlm.nih.gov/39625719/ [Source record E557](../../../evidence/SOURCES.md#e557).
