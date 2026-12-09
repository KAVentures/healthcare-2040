# Atrial fibrillation screening: compare strategies before expanding detection

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

9 December 2026 | Targeted source extraction and proposed service evaluation, not a systematic review, formal certainty appraisal, clinical guideline or deployment authorization.

## Research question and evidence boundary

Can an AI-enhanced rhythm-screening pathway improve meaningful outcomes beyond an adequately delivered conventional screening strategy, without unacceptable bleeding, burden or displacement? Separate the decision to invite a population from decisions concerning symptomatic assessment, rhythm confirmation and treatment. No universal screening or prescribing rule is proposed.

Targeted searches by trial name (LOOP, STROKESTOP, GUARD-AF, STROKESTOP II), DOI and PubMed identifier identified randomized conventional monitoring strategies. Direct primary PubMed records for LOOP and GUARD-AF opened; STROKESTOP and STROKESTOP II direct access failed, so only indexed primary abstracts/metadata support extraction. No individual data, pooling, exhaustive search or independent appraisal. Additional trials, linked economic analyses, registry histories, corrections and evidence syntheses require separate review.

## Comparative extraction

| Study | Assignment and service | Outcome and follow-up | Interpretation |
|---|---|---|---|
| LOOP (C083) | 6,004 Danish adults aged 70–90 with additional stroke risk, 1,501 vs 4,503; implantable monitoring vs usual care | Stroke/systemic embolism HR 0.80 (95% CI 0.61–1.05); median 64.5 months | More AF and anticoagulation, no demonstrated superiority; major bleeding HR 1.26 (0.95–1.69).[^hc-e236] |
| STROKESTOP (C609) | 28,768 allocated; 13,979 vs 13,996 analyzed after pre-invitation exclusions; 7,165 attended | Broad clinical composite HR 0.96 (0.92–1.00); P=.045; median 6.9 years | Invitation-level result; rounded interval; cannot substitute stroke alone or an attendee-only effect.[^hc-e838] |
| GUARD-AF (C610) | 11,905 ITT adults; 149 US primary-care sites; 14-day patch | Stroke hospitalization HR 1.10 (0.69–1.75); bleeding hospitalization HR 0.87 (0.60–1.26); median 15.3 months | Pandemic-related early recruitment stop, low events, no equivalence.[^hc-e839] |
| STROKESTOP II (C611) | Swedish biomarker-guided ECG invitation versus control | Stroke/systemic embolism HR 0.96 (0.86–1.06); median 5.1 years | No demonstrated superiority, not a replication of the broad composite endpoint.[^hc-e840] |

The LOOP correction is separately recorded as E826; its text has not been recovered and no correction to the reported endpoints is inferred. All four strategies concern conventional screening rather than the incremental effect of AI. Cross-trial differences in eligibility, monitoring intensity, participation, downstream treatment and ascertainment preclude comparing their HRs as a device ranking. The estimate for the broad composite cannot be treated as stroke prevention alone. Failure to show superiority cannot establish harm, equivalence or futility for another service.

## Proposed comparative service

Three locally eligible configurations: A, well-resourced ordinary care; B, conventional targeted screening with the same receiving team; C, otherwise matched screening with the explicitly versioned AI component. Define one common target population and invitation rules, exclusion criteria and independent clinical governance before allocation. If screening is already mandated locally, compare B and C rather than withhold required care. Symptomatic people remain entitled to appropriate existing evaluation independently of research participation.

Randomize invitations or service clusters as contamination warrants; use cluster-adjusted analysis when relevant. Preregister one primary patient-centered endpoint and time horizon, separate bleeding and other harms, competing death, participation and missingness, meaningful effect and safety thresholds. Report allocation, attendance, interpretable recording, confirmatory evaluation, clinical decision, actual access, follow-up and outcomes. Include people who decline or cannot access digital equipment in the invitation denominator. Do not reclassify informed refusal as technical failure. For rare clinical endpoints, an early feasibility study should report process and safety signals without claiming clinical benefit. Independent adjudication should be blinded where feasible; obtain outcomes from the same authorized sources across arms. Prespecify handling of treatment changes and secondary endpoints; report uncertainty, not only point estimates.

## Workflow and interfaces

| Event | Required receipt | Responsible service |
|---|---|---|
| Invitation offered | Eligibility snapshot, accessible contact options, consent/decline state | Primary care or community team |
| Recording received | Patient association, device/version, acquisition time, quality state, original trace | Acquisition service |
| Interpretation proposed | Trace reference, algorithm version, uncertainty, missing inputs | Authorized interpretation team |
| Finding confirmed or rejected | Clinically authorized decision and timestamp | Receiving clinician |
| Treatment considered | Current applicable guidance, risk context, informed preference, follow-up plan | Accountable clinical team |
| Care delivered or deferred | Actual receipt or explicit reason, owner, next review | Clinical/pharmacy service |
| Outcome ascertained | Source, date, blinded adjudication when feasible, missingness | Evaluation team |

Use stable encounter and finding identifiers, separately recorded provenance and a durable unresolved-work queue. A positive inference is not confirmation; a generated plan is not a prescription. A receipt must refer to the real action rather than an AI summary. On outage, invalid input or identity discrepancy retain access to conventional care, preserve outstanding obligations and reconcile before resuming automation. Restrict data access by purpose; separate research and clinical authority, ensure appropriate local consent/legal basis, retention and procurement review. Applicable medical-device and privacy obligations are jurisdiction-specific; no legal compliance finding is asserted.

## Illustrative capacity and economic worksheet

All inputs below are invented planning assumptions, not estimated trial rates, device performance, staffing guidance or cost-effectiveness results. For 10,000 invitations, assume 50% participation, 90% usable traces and a 10% review-trigger rate among usable traces. This yields 5,000 attendees, 4,500 usable traces, 450 review triggers and 500 unusable traces. At 12 minutes per triggered review and 8 minutes per unusable trace reconciliation, initial qualified work is 90 + 66.67 = 156.67 hours. If a fraction of positive and uninterpretable recordings needs another encounter, add that capacity separately. With 40 qualified hours per week earmarked and no arrivals during clearance, this alone is 3.92 work-weeks; ongoing ordinary demand reduces available hours.

For a matched alternative assume 8% triggers at the same participation and usability, yielding 360 reviews, 72 hours and 138.67 combined hours. The 18-hour difference says nothing about diagnostic validity: the two strategies could differ in missed findings or unnecessary referrals. Do not reward a lower trigger rate unless independently verified missed-care risk and downstream outcomes remain acceptable. Evaluate outreach, non-digital access, equipment, consumables, qualified review, confirmatory care, treatment, adverse events and patient travel/time. Attribute costs to the actor bearing them and identify whether time release translates into staffed care or cash savings. Use local budget prices and actual estimates, sensitivity analysis and prospective outcome ascertainment. Avoid calculating a stroke-averted ratio from an imprecise or unproven benefit.

## Acceptance and equity exercises

The following are proposed tabletop cases, not passed tests:

1. Patient declines device but requests usual care.
2. Person cannot use a smartphone or read an invitation.
3. No stable telephone or mailing address.
4. Recording has poor contact or an incomplete segment.
5. Recording is assigned to the wrong patient.
6. Model flags a rhythm but source trace is unavailable.
7. Clinician rejects a model finding; disagreement is preserved.
8. Multiple notifications concern the same recording.
9. Confirmatory appointment unavailable before local due date.
10. Patient declines treatment after informed discussion.
11. Relevant clinical context changes before the decision.
12. Medication was ordered but not obtained.
13. Possible adverse event after treatment initiation.
14. Monitoring software changes during recruitment.
15. Receiving service loses access during outage.
16. Outcome data are missing disproportionately among non-attendees.
17. Additional screening crowds out ordinary symptomatic assessments.
18. Apparent reduction in referrals coincides with more missed findings.

For each, record expected safe state, responsible owner, actual evidence, exception and unresolved obligation. Compare invitation and completion by relevant, lawfully measured access strata; do not infer missing sensitive attributes. Offer accessible language and non-digital alternatives and measure actual access rather than merely availability.

## Decision and transfer

A Swedish tax-financed region may link invitation and follow-up through regional services; fragmented multipayer settings must explicitly assign who pays for confirmation and treatment. Lower-resource systems should compare against community and conventional ECG capacity without assuming continuous connectivity. These are proposed adaptations, not descriptions of legal entitlements or a prediction of cost savings. Advance only after independent appraisal, local authority, demonstrated receiving capacity and comparative evidence appropriate to the risk. An unfavorable result should redirect investment to ordinary access, better targeting or a different service rather than simply expand detection.

## References

[^hc-e236]: Svendsen JH, Diederichsen SZ, Højberg S, et al. Implantable loop recorder detection of atrial fibrillation to prevent stroke (The LOOP Study): a randomised controlled trial. Lancet. 2021;398:1507–1516. https://doi.org/10.1016/S0140-6736(21)01698-6 ; https://pubmed.ncbi.nlm.nih.gov/34469766/ [Source record E236](../../evidence/SOURCES.md#e236). Direct primary abstract rechecked 2026-12-09.

[^hc-e838]: Svennberg E, Friberg L, Frykman V, et al. Clinical outcomes in systematic screening for atrial fibrillation (STROKESTOP): a multicentre, parallel group, unmasked, randomised controlled trial. Lancet. 2021;398:1498–1506. https://doi.org/10.1016/S0140-6736(21)01637-8 ; https://pubmed.ncbi.nlm.nih.gov/34469764/ [Source record E838](../../evidence/SOURCES.md#e838).

[^hc-e839]: Lopes RD, Atlas SJ, Go AS, et al. Effect of Screening for Undiagnosed Atrial Fibrillation on Stroke Prevention. J Am Coll Cardiol. 2024;84(21):2073–2084. https://doi.org/10.1016/j.jacc.2024.08.019 ; https://pubmed.ncbi.nlm.nih.gov/39230544/ [Source record E839](../../evidence/SOURCES.md#e839).

[^hc-e840]: Gudmundsdottir KK, Svennberg E, Friberg L, et al. Randomized Invitation to Systematic NT-proBNP and ECG Screening in 75-Year-Olds to Detect Atrial Fibrillation: STROKESTOP II. Circulation. 2024;150:1837–1846. https://doi.org/10.1161/CIRCULATIONAHA.124.071176 ; https://pubmed.ncbi.nlm.nih.gov/39217615/ [Source record E840](../../evidence/SOURCES.md#e840).
