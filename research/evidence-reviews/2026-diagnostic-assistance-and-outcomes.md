# Diagnostic assistance, real-world outcomes and safe clinical learning

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Targeted extraction and proposed implementation design, not a systematic review, independent appraisal, clinical guideline or validated clinical protocol.

## Question and method

How can a health system realize the potential of improved diagnostic intelligence without confusing better answers, more suggested diagnoses, clinician acceptance or changed labels with improved health? Targeted web searches on 6 December 2026 for randomized emergency department diagnostic decision support, diagnostic error in hospitalized adults, and DDX-BRO 2025–2026 linked reports. Selected a retrospective harm-context study, a direct randomized clinical workflow comparison, a secondary discrepancy-method study and an accompanying mixed-methods report. This is not exhaustive; no duplicate screening, meta-analysis or independent certainty assessment. Direct publisher and PMC access for the first two reports was blocked; indexed primary text and bibliographic records were checked. Publisher HTML was opened for the discrepancy study; primary PubMed abstract was opened for the mixed-methods report.

## Evidence map

| Claim | Finding | Appropriate inference |
|---|---|---|
| C307 | 550/2,428 selected inpatient records with adjudicated error; reported 23.0% (95% CI 20.9–25.3%) | A high-risk setting warrants investigation; not a population-wide incidence or AI-preventable fraction. |
| C308 | 100/559 vs 119/645 composite risk; adjusted OR 0.96 (0.71–1.3), publisher Summary precision | No demonstrated superiority of the tested CDDSS. Not equivalence or an LLM-class conclusion. |
| C309 | 101 rated discrepancies among 1,204; AUC 0.94–0.95; 162 false-positive flags at the most sensitive reported cutoff | Coding-based triage may help allocate review, not classify all diagnostic error or harm. |
| C310 | 303 had neither subsequent hospitalization nor documented follow-up with GP/clinic; no documented follow-up assumed unchanged; kappa approximately 0.4 | Incomplete ascertainment and reference uncertainty matter; cannot infer error-free care. |
| C311 | Mixed-methods report described fewer senior consultations during intervention periods; 23% perceived support when asked | Advice substitution and workflow behavior merit investigation; no proof of clinical benefit or harm. |

[^hc-e661][^hc-e662][^hc-e663][^hc-e664]

DDX-BRO and its two secondary reports share one enrolled trial cohort. Treat the secondary analyses as complementary observations, not replications. The selected patients presented with symptoms such as abdominal pain, fever, syncope and other nonspecific symptoms; the diagnostic quality composite included events that do not necessarily represent preventable error. Treating physicians were not masked. The discrepancy study explicitly distinguishes its screen from adjudication of patient harm. An apparent diagnostic difference may reflect disease progression, new information or coding. Do not apply its threshold, AUC or observed prevalence to other sites as established parameters. [^hc-e662][^hc-e663][^hc-e664]

## Proposed architecture and responsibility

Build a versioned assistance layer with separate record ingestion, patient/encounter identity, time-indexed source evidence, working hypotheses, uncertainty, recommendation rendering, accountable clinician decision, actions and outcome ascertainment. Preserve the original record. Do not silently overwrite the clinician's assessment or substitute retrospective information into the original decision context. A proposed alternative diagnosis carries provenance and an explanation of information gaps; it does not automatically produce an order. Execution authority must be separately validated and lawful.

Use the existing [follow-up design](2026-result-access-and-responsibility.md) to create a named owner for clinically indicated reassessment, pending tests and unresolved information. Document how amended results, corrected identity, unexpected deterioration and patient-reported worsening reach that owner. The service must function without the AI layer. This proposal is not an instruction for individual clinical decisions.

### A worked clinical process example (fictional)

An adult with a nonspecific presentation has an initial assessment. The assistance system organizes authorized history and findings, marks missing observations, and offers evidence-linked alternatives. The clinician checks whether further evaluation or a colleague's assessment is indicated, chooses a documented plan, and communicates uncertainty and follow-up. If new information arrives later, the original record remains unchanged and the team reassesses. If the initial and later coded diagnoses differ, an audit screen can flag the case; the audit asks whether a reasonable opportunity to diagnose existed at the original decision time and whether actual harm or delay occurred. The later diagnosis alone cannot answer that question.

| Failure mode | Candidate control | Test before deployment |
|---|---|---|
| Missing clinical observation presented as absent | Typed states: present, absent, unmeasured, conflicting | Inject missing and conflicting data; check rendered uncertainty |
| AI suggestion becomes apparent confirmed diagnosis | Separate hypothesis from signed assessment | Verify role, provenance and downstream display |
| Increased testing without clinical value | Independent appropriateness review; preserve test capacity | Measure tests, downstream procedures and delays |
| Reduced senior consultation without justification | Human advice route and transparent escalation | Observe workload and consultation patterns by risk |
| Later evidence overwrites prior uncertainty | Versioned as-of record | Replay amended results, delayed data and transfers |
| Unseen patients counted as correct diagnoses | Explicit unresolved state and representative sampling | Compare follow-up completeness across arms |
| Code discrepancy used to blame clinicians | Separate screening from protected expert review | Test against changed disease, refined diagnoses and coding variation |
| Urgent care delayed by software | Bypass and fallback | Simulate downtime and workflow interruption |

## Proposed comparative evaluation

Select a defined clinical setting and intended diagnostic task. Establish ordinary care quality and available diagnostic capacity; do not make a deficient comparator artificially weak. Compare A, staffed usual care; B, evidence-based conventional aid or structured reasoning support where appropriate; C, the same pathway with a bounded modern AI assistant. Hold access to clinical advice and tests constant unless a workflow redesign is itself the intervention. Evaluate different model versions as distinct configurations. A factorial or staged study may be justified, but avoid assuming absence of interaction between information retrieval, reasoning and clinical consultation.

Predefine eligible encounters, symptom categories, inclusion of nonusers, outcome windows, urgent exclusions, adjudication protocol and primary estimand. Randomize at the patient or clinician/site level as appropriate for contamination. If using a cluster crossover, model site and period, assess carryover and account for secular trends. Use blinded review where possible, with recorded decision-time evidence and subsequent outcomes separately available. Establish an independent safety process and stop for serious preventable errors or inability to ascertain outcomes. No research process may delay clinically necessary care.

Primary candidate endpoints include adjudicated missed diagnostic opportunities associated with clinically meaningful delay or harm; feasible choice and sample size require independent statistical input. Report diagnosis accuracy, time to appropriate treatment, reattendance, mortality or deterioration where relevant, and patient-reported understanding. Keep each endpoint distinct; avoid replacing a rare severe event with an unvalidated composite or combining events with incompatible importance.

### Audit design

Define the full eligible denominator N, flag status F, clinical review outcome Y and ascertainment R. Sample both F=1 and F=0 with known nonzero inclusion probabilities. If a stratum contains N_h cases and n_h sampled cases, simple random sampling gives weight N_h/n_h. Weighted estimates require a defensible sample design and explicit unresolved outcomes; do not treat R=0 as Y=0.

A transparent illustrative bound if e of n reviewed cases are adjudicated events and u are unresolved among the eligible N, with every other eligible case known event-free, is [e/N, (e+u)/N]. With sampling or imperfect adjudication, this simple finite-population bound is insufficient; use design-aware inference and sensitivity to reference errors. No clinical rates are assumed by this proposal.

As a thought experiment, if 100 flags are reviewed and 40 events found, the observed positive predictive value among those reviewed is 40%. Without an unflagged sample, total event incidence and sensitivity remain unidentified. If 900 unflagged cases exist, the logical event total can range from 40 to 940 under this information alone. This is fictional arithmetic, not an estimate of actual diagnostic error. Additional sampling narrows uncertainty under stated assumptions.

## Economic and operational evaluation

Separate initial integration, evidence maintenance, validation, compute, review labor, additional testing, consultation changes, patient time, downstream treatment and harms. For each arm report total resource use over a comparable period and actual clinically appropriate completions. A shorter consultation can be a benefit, a burden transfer or lost diagnostic deliberation. A longer consultation may be justified by an improved decision. A rise in test ordering is not automatically harmful or beneficial.

For a proposed comparison, incremental resource cost per additional timely appropriate diagnosis is the cost difference divided by the increase in that endpoint, if denominators are comparable and the increase is positive. Report health outcomes and severe harms separately. Do not count diagnostic labels, accepted AI suggestions or avoided consultations as financial savings without verifying appropriateness and the actual use of released capacity. Prioritize bottlenecks in receiving clinical services as well as cognition.

## International implementation and decision gates

The same architecture can be adapted to tax-funded systems, multipayer systems and low-resource settings; legal authority, clinical capacity, local languages, data access, referral arrangements and device status need local review. Do not infer the results of a Swiss trial apply to another system.

First 30 days: identify the intended task, ordinary comparator, eligible denominator, missing outcome sources, review capacity and patient needs. Next 30 days: test shadow output for data integrity, clinical fidelity, uncertainty, consultation access, version changes and fallback. After local authorization, run a bounded comparative pilot with prespecified endpoints, data protection and monitoring. Review the result with clinicians, patients, statisticians and service managers. These are illustrative milestones, not a guaranteed timeline. Scale only when the evidence and operating conditions justify it. Withdraw or repair configurations with clinically important failures. Retain the conventional service while investigating unsafe assistance.

## Unresolved research questions

Which diagnostic tasks improve most from retrieval, reasoning, calibrated uncertainty or workflow changes? Does a second independently constructed assessment help more than a shared-context suggestion? Can a model recognize when it is operating outside its validated setting? Does additional diagnostic sensitivity cause excessive workup or improve meaningful outcomes? When is senior advice genuinely substitutable, and when is its loss unsafe? What outcome reference and ascertainment design can distinguish these mechanisms? These questions remain open.

## References


[^hc-e661]: Auerbach AD, Lee TM, Hubbard CC, et al. Diagnostic Errors in Hospitalized Adults Who Died or Were Transferred to Intensive Care. JAMA Intern Med. 2024;184(2):164–173. https://doi.org/10.1001/jamainternmed.2023.7347 ; https://pubmed.ncbi.nlm.nih.gov/38190122/ [Source record E661](../../evidence/SOURCES.md#e661).

[^hc-e662]: Hautz WE, Marcin T, Hautz SC, et al. Diagnoses supported by a computerised diagnostic decision support system versus conventional diagnoses in emergency patients (DDX-BRO): a multicentre, multiple-period, double-blind, cluster-randomised, crossover superiority trial. Lancet Digit Health. 2025;7(2):e136–e144. https://doi.org/10.1016/S2589-7500(24)00250-4 ; https://pubmed.ncbi.nlm.nih.gov/39890244/ [Source record E662](../../evidence/SOURCES.md#e662).

[^hc-e663]: Marcin T, Werthmüller N, Kölbener F, et al. Identification of diagnostic discrepancies as a quality assurance measure in emergency medicine – a validation study. Scand J Trauma Resusc Emerg Med. 2026;34:56. https://doi.org/10.1186/s13049-026-01572-x ; https://link.springer.com/article/10.1186/s13049-026-01572-x [Source record E663](../../evidence/SOURCES.md#e663).

[^hc-e664]: Hautz SC, Epprecht TP, Marcin T, Jankovska K, Krummrey G, Hautz WE. Effects and use of a computerized diagnostic decision support system during the diagnostic process in emergency medicine. A mixed-methods study. Diagnosis (Berl). Published online July 14, 2026. https://doi.org/10.1515/dx-2026-0025 ; https://pubmed.ncbi.nlm.nih.gov/42439063/ [Source record E664](../../evidence/SOURCES.md#e664).
