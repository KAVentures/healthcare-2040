# Clinical translation: acknowledgement, evidence and accountable follow-up

Research and implementation guidance only. This package is not a clinical guideline or a local legal standard.

## The distinction that matters

An administrative task can be marked sent, received, reviewed or closed without all clinical follow-up having occurred. Conversely, an action may have occurred even if its acknowledgement is absent. A useful AI-enabled care system should preserve this distinction, rather than trying to make every uncertain record look complete.

A historical study of acknowledgement-tool use among 146 primary-care physicians in 13 affiliated practices reported 78% acknowledgement of nonurgent clinically significant results. It also reported clinician survey responses about actions and desired connections between acknowledgement and routine work.[^e650] This is evidence about one tool and network in 2015, not a measured contemporary AI failure rate or independently verified completion of all clinical follow-up. The US CDC diagnostic-excellence framework emphasizes closed-loop communication, defined follow-up responsibility, patient information about pending results and reliable sources of measurement.[^e651] It is useful context but does not define Swedish law, local clinical thresholds, or the efficacy of any new AI system.

## Proposed state vocabulary

| State | Evidence required | Do not infer |
|---|---|---|
| Dispatch recorded | Request identity, time, intended recipient | Receipt or performance |
| Receipt recorded | Actual receiving acknowledgement and provenance | Review, correct linkage or action |
| Review recorded | Documented accountable review and scope | Required follow-up completed |
| Action planned | Authorized decision, accountable owner, due context | Actual action |
| Action occurred | Independent evidence of what occurred, when, and for which obligation | Completion of every care need |
| Clinical completion | Locally defined, independently supported care outcome | That every prior electronic event was accurate |
| Unknown or discrepant | Conflicting/missing evidence, supported possible states, owner | Negative, positive or safely repeatable action |

In a real clinical workflow the responsible clinician may need to reassess an outstanding need before a technical discrepancy is resolved. No artificial requirement to wait for electronic verification should delay necessary care. The proposed ledger complements appropriate local records and clinical governance; it is not an alternative medical record.

## Verification-source assessment

1. Identify what the original evidence source actually measures and which earlier records it depends on.
2. Establish independent linkage to the relevant patient, obligation, semantic action and time. Two copies of a message do not automatically provide two independent observations.
3. Identify visible unavailability, silent error, persistent error, stale information and common upstream failure as distinct possibilities.
4. Evaluate independent verification against actual outcomes, including its staff burden, delay, failure modes and accessibility.
5. Where evidence remains inadequate, retain accountable unresolved status and conventional escalation; do not manufacture certainty or apply a blanket retry rule.

A persistent error can make a correctly repeated message indistinguishable from the wrong underlying event. The mathematical model demonstrates this under a fixed three-bit error support, not in an actual EHR. Diagnosability literature supplies technical context.[^e649] The proposed clinical evaluation must establish actual source reliability and outcome validity separately.

## Proposed acceptance catalogue

| ID | Isolated test | Expected evidence |
|---|---|---|
| UR-01 | Receipt exists without an actual effect | No false closure |
| UR-02 | Actual effect with missing receipt | Explicit uncertainty; no automatic inference of nonexecution |
| UR-03 | Multiple distinct required effects | Check every locally defined required condition |
| UR-04 | One observation unavailable | Retain erasure as missing, not negative |
| UR-05 | One reading silently wrong | Evaluate compatible states and observation limits |
| UR-06 | Repeated same-source reading is persistently wrong | No unjustified corroboration from repetition |
| UR-07 | Two interfaces read the same upstream record | Test shared dependencies rather than count interfaces |
| UR-08 | Independent source available at additional cost | Verify independence, reliability and real burden |
| UR-09 | Independent source unavailable | Preserve accountable unresolved need |
| UR-10 | Wrong patient or obligation linkage | Detect identity mismatch; appropriate correction path |
| UR-11 | Observation becomes stale during reconciliation | Separate time and actual current status |
| UR-12 | New event arrives after verification | Reassess scope and current indication |
| UR-13 | Clinician acknowledges but follow-up remains necessary | Track actual required action and owner |
| UR-14 | Digital closure with incomplete care | Independently assess clinical outcome |
| UR-15 | Verification delays necessary care | Preserve conventional route and clinical authority |
| UR-16 | Technical metrics improve but outcomes do not | No clinical benefit claim |

UR-03 through UR-08 relate to mechanisms of the static model. UR-01/02 and UR-09–16 are future operational and clinical evaluations, not verified mechanisms or passed field tests. Use fictional nonclinical fixtures for failure injection. Patient privacy, security, access, equality and appropriate clinical authority require separate local review.

## Three audience perspectives

**Policymakers:** fund and evaluate independent clinical outcome ascertainment alongside digital workflow automation. Require explicit evidence for follow-up responsibility, source linkage and unresolved work rather than rewarding the number of tasks marked closed. Incorporate patient feedback, conventional alternatives and actual service burden.

**Healthcare professionals:** distinguish a missing acknowledgement, actual performed care and a justified clinical next step. Review current indication and available evidence with locally authorized responsibility. Do not equate electronic status or repeated notification with an independently established clinical outcome.

**Public:** when results or referrals are pending, people should be able to understand what remains unfinished and who can help. A notification alone is not always proof that the next step occurred. Services should explain uncertainty and provide an appropriate follow-up route; responsibility should not be transferred to patients merely because a portal displays information. The CDC guidance emphasizes patient engagement and pending-result information as contextual US guidance.[^e651]

## References

[^e649]: Sampath M, Sengupta R, Lafortune S, Sinnamohideen K, Teneketzis D. Diagnosability of discrete-event systems. IEEE Transactions on Automatic Control. 1995;40(9):1555–1575. https://doi.org/10.1109/9.412626. [Canonical E649](../../../evidence/SOURCES.md#e649). Institutional abstract and publisher-indexed metadata checked 2026-12-05; direct IEEE page blocked; no full-text appraisal.
[^e650]: Dalal AK, Pesterev BM, Eibensteiner K, Newmark LP, Samal L, Rothschild JM. Linking acknowledgement to action: closing the loop on non-urgent, clinically significant test results in the electronic health record. J Am Med Inform Assoc. 2015;22(4):905–908. https://doi.org/10.1093/jamia/ocv007. [Canonical E650](../../../evidence/SOURCES.md#e650). PubMed record and abstract checked 2026-12-05; historical single-network study, no full-text appraisal or AI-effect estimate.
[^e651]: Centers for Disease Control and Prevention. Core Elements of Hospital Diagnostic Excellence (DxEx). https://www.cdc.gov/patient-safety/hcp/hospital-dx-excellence/. [Canonical E651](../../../evidence/SOURCES.md#e651). Official Patient, Family, and Caregiver Engagement; Actions B; and Measurement C sections checked 2026-12-05. US guidance, not a local legal standard.
[^e648]: Chatterjee K, Doyen L, Henzinger TA, Raskin JF. Algorithms for Omega-Regular Games with Imperfect Information. Logical Methods in Computer Science. 2007;3(3):4. https://doi.org/10.2168/LMCS-3(3:4)2007. [Canonical E648](../../../evidence/SOURCES.md#e648). Previously source-checked abstract-level methodological context.

Independent critical appraisal remains pending. The references motivate technical distinctions and clinical evaluation questions; they do not supply the parameters or validate the conclusions as clinical outcomes.
