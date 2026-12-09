# Antenatal measurement transfer and service commissioning

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.**

9 December 2026. Targeted source recheck and proposed implementation design. Not a clinical protocol, systematic review, independent appraisal or deployment authorization.

## Research question and evidence

Can a narrowly validated gestational-age measurement be brought closer to patients without substituting a measurement for an adequate maternity examination? This companion extends the [maternity complete-pathway review](../../research/evidence-reviews/2026-maternity-complete-pathway.md).

On 9 December 2026 the primary PubMed record for E191 (abstract and participant flow), indexed JAMA results and primary PMC full text for E192 (Methods, Table 2, Discussion, disclosures) were checked. PubMed E192 direct access was blocked; PMC was available. These are purposively selected studies already in the registry, not a systematic search.

| Dimension | 2024 study (E191; C059) | 2026 study (E192; C583–C585) |
|---|---|---|
| Population | 400 selected singleton, nonanomalous pregnancies enrolled; 399 paired primary-window results | 385 participants in primary set, from broader cohort of 2,043 |
| Measurement window | 14–27 completed weeks | 16–36 weeks |
| Design | Prospective diagnostic comparison; ±2-day equivalence margin | Prospective diagnostic comparison after adaptation; one-day noninferiority margin |
| Primary result | Rounded absolute errors 3.2 versus 3.0 days; difference 0.2 (95% CI −0.1 to 0.5) | Absolute errors 4.2 (95% CI 3.8–4.6) versus 4.5 (4.1–4.9) days; reported noninferiority |
| Transport | Zambia and North Carolina, studied device and novice acquisition | Chicago adaptation data, Nairobi evaluation without further local fine-tuning; new probe |
| Boundary | No estimate for one participant; selected eligibility and specific task | Late-gestation exploratory Nairobi subset (54) showed 12.0 versus 5.0 days MAE; authors note possible comparator unblinding |
| Outcome | Accuracy, not completed care or improved maternal/neonatal outcomes | Accuracy, not completed care or improved maternal/neonatal outcomes |

[^hc-e191][^hc-e192]

The 2026 report is related to the prior model-development lineage, not independent evidence that a completely unchanged model transfers to all sites. Hardware adaptation used 120 Chicago participants. Industry involvement and disclosed financial interests warrant independent review. The later study's two arm-specific confidence intervals must not be subtracted to manufacture a confidence interval for their paired difference. Comparing the two study MAEs across cohorts cannot establish a performance trend. [^hc-e192]

## Proposed commissioning contract

Define the candidate service as measurement support in a specified population, equipment configuration and time window. A patient may need a full examination regardless of whether a measurement was returned. Local clinical and legal authorities define actual scope, indications, operator credentials, assessment and referral criteria.

| Boundary | Required record | Failure route |
|---|---|---|
| Eligibility | Pregnancy episode, gestational context, indication and eligibility source | Qualified review when applicability uncertain |
| Acquisition | Probe, software/model versions, operator, timestamp, acquisition quality and retry history | Record rejected/absent measurement, never report it as normal |
| Interpretation | Original observation, error/uncertainty state, qualified interpretation and clinical decision | Escalate unresolved discrepancies |
| Receiving care | Referral identifier, responsible service, acceptance, due time and actual attendance/assessment | Named owner and authorized alternative |
| Continuity | Separate maternal and newborn identities and outstanding tasks | Reconciliation before closure |
| Change | Version, configuration, local scope, change rationale and outcome monitoring | Pause affected scope and use established care route |

Keep the measurement result immutable with correction history; a corrected clinical estimate is a separate attributable record. Require identity reconciliation before comparing prior results. Clinical assessment and urgent care must not depend on a digital estimate becoming available. Do not select or exclude patients merely to improve apparent technical performance.

## Competing service configurations

A: existing staffed care. B: strengthened conventional pathway (training, equipment, specialist support and transport as locally relevant). C: B plus bounded AI measurement in a comparable scope. D: a separate expanded-access configuration in which the delivery setting changes. D requires a separate evaluation because new access, acquisition conditions and receiving workloads differ from C. An AI-enabled service may be justified when it improves access or resource use without unacceptable harm, not merely when it reaches a benchmark.

## Proposed prospective evaluation

1. Register inclusion, time window, equipment, comparison reference, primary measurement estimand, clinically justified margins, paired analysis and missing-data strategy. Include patients for whom a reference examination or AI result cannot be obtained; report those counts separately.
2. Measure attempted acquisition, time, rejected sweeps, patient-level failure to obtain an estimate, accuracy distribution and clinically material disagreement. A sweep-level rejection rate is not the fraction of patients without a usable result.
3. Independently assess the local pathway: timely appropriate assessment, completed referrals, loss to follow-up, downstream workload, patient costs, dignity and accessibility. Measure maternal and infant outcomes separately, with explicit denominator and time window. Do not infer safety from a small count of severe events.
4. Prespecify analyses by site, hardware, operator experience, gestational range and relevant patient characteristics. Compare against conventional improvement, avoid post-hoc subgroup authorization, and account for clustering and repeated encounters.
5. Protect usual care and establish independent adjudication, stop rules, rollback and an approved route for unresolved care. No deliberately erroneous clinical output should reach patients.
6. Treat a probe, application, model, intended use or training change as a scoped re-evaluation question. Record what was actually tested; approval for one site is not universal transportability.

## Illustrative capacity and economic exercise

All following quantities are fictional planning assumptions, not study estimates, staffing recommendations or clinical thresholds.

Suppose 1,000 people are eligible in a month; 700 choose a local measurement pathway and 630 obtain a usable estimate. Of these 700, 140 need additional qualified review (including 70 without a usable estimate). At 15 minutes each, that is 35 hours of review. If 50 also need a separate 30-minute receiving appointment, the receiving service requires 25 appointment-hours. These are distinct tasks; do not assume interchangeability or add them to claim one generic pool of saved staff time. If the receiving service has only 20 protected appointment-hours, five hours remain unfunded. A procurement decision that counts 630 measurements as 630 completed episodes conceals both the unmeasured patients and receiving bottleneck.

Record the following separately by budget holder and time horizon: equipment and maintenance, training and backfill, connectivity and support, ordinary assessments, extra review, referral and transport, downtime coverage, patient travel and caregiver time, and independent evaluation. Measure incremental costs and completed appropriate care against A and B. Use ranges rather than false precision; track whether resources released in one role can actually be reassigned to the binding constraint. Do not import published accuracy into a financial model as a clinical benefit.

## Proposed tabletop acceptance cases

| Case | Expected safe service behavior |
|---|---|
| No result despite valid attempt | Record incomplete measurement and accessible alternative |
| Invalid episode identity | Do not attach estimate to an ambiguous pregnancy |
| New probe | Restrict use to validated configuration; assess change |
| Acquisition operator untrained for scope | Supervised or conventional route |
| Model flags low confidence | Preserve uncertainty; no implied normality |
| Repeated rejected acquisitions | Escalate rather than create an indefinite retry loop |
| Out-of-window assessment | Enforce local intended-use restriction |
| Clinician disagrees | Preserve observations and accountable clinical interpretation |
| Full examination indicated | Route to qualified examination independently of estimate |
| No receiving appointment | Preserve unresolved obligation and activate authorized alternative |
| Patient declines AI | Offer accessible conventional care |
| Connectivity failure | Maintain ordinary pathway without false completion |
| Device update during evaluation | Version-specific outcome tracking and revalidation |
| Multiple pregnancies or uncertain relationship | Do not reuse the single-pregnancy evidence as authorization |
| Urgent symptoms during measurement | Existing urgent care pathway takes precedence |
| Measurement recorded but referral lost | Reconcile actual acceptance and completion |

These are proposed exercises, not executed tests or a claim that a product has passed them.

## Stage gates and owners

Days 1–30: maternity service owner, local patient representatives and procurement lead map the actual service and barriers. Days 31–60: clinical safety, technical and evaluation leads agree scope, active comparator, staffing, device version, access and lawful data arrangements. Days 61–80: approved offline or shadow exercises verify data, acquisition failure, handoffs, fallback and configuration. Days 81–100: qualified local governance decides whether a bounded prospective pilot is justified. Calendar dates do not substitute for evidence or authority. Expand only with independent review, adequate outcome precision and supported local capacity; otherwise revise, restrict or retire.

## Three audience implications

- **Policymakers:** procure a completed care pathway, not a device count. Fund receiving capacity and independent local evaluation.
- **Healthcare professionals:** distinguish a measured gestational-age estimate from a full ultrasound examination, assessment and subsequent care; retain accountability and follow local protocols.
- **Public:** a portable tool may help trained staff obtain a specific measurement closer to home. It cannot replace all pregnancy assessments, and people must be able to access other appropriate care.

## Remaining research and independent review

Assess representativeness of enrolled and excluded participants, paired statistical methods, reference dating uncertainty, trial-family relationships, sponsor involvement and device changes. Evaluate meaningful care completion and patient outcomes prospectively. Invite an independent maternity clinician, diagnostic-methods reviewer and local patient/access representative. No independent review has occurred in this work.

## References

[^hc-e191]: Stringer JSA, Pokaprakarn T, Prieto JC, et al. Diagnostic Accuracy of an Integrated AI Tool to Estimate Gestational Age From Blind Ultrasound Sweeps. JAMA. 2024;332(8):649–657. https://doi.org/10.1001/jama.2024.10770 ; https://pubmed.ncbi.nlm.nih.gov/39088200/ [Source record E191](../../evidence/SOURCES.md#e191).

[^hc-e192]: Willis A, et al. Generalization of AI-Based Gestational Age Assessment Using Blind Sweep Ultrasonography. JAMA Network Open. Published July 9, 2026. https://doi.org/10.1001/jamanetworkopen.2026.22484 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13352126/ [Source record E192](../../evidence/SOURCES.md#e192).
