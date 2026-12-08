# Pharmacy verification as a reliable clinical service

Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance. 6 December 2026. Research and implementation proposal; no treatment instruction, prescribing or dispensing authority, staffing recommendation, product approval or independent scientific appraisal.

## 1. Opportunity and evidence

A safe medication pathway involves more than an accurate answer to a drug question. It requires the intended patient, a valid order, locally applicable information, review and resolution of material concerns, appropriately authorized dispensing or administration, and follow-up. Information systems can make some of this work faster and more reliable, but they cannot be credited with clinical benefit solely for producing alerts.

A September 2026 retrospective crossover used a locally hosted, quantized Qwen3-14B system and exact drug-code matching to a 583-entry package-insert knowledge base. It evaluated 213 historical prescriptions, with two junior pharmacists counterbalanced across review conditions. All sampled prescriptions were covered by the knowledge base. The study involved no change to care. Results concern the selected prescription classifications, not medication-related harm.[^hc-e688]

| Outcome | Unaided pharmacist | Collaborative review |
|---|---:|---:|
| Overall correct classification | 176/213 | 207/213 |
| Reference-inappropriate prescriptions identified | 34/62 | 61/62 |
| Reference-appropriate prescriptions correctly classified | 142/151 | 146/151 |
| Mean review interaction time | 2.33 min | 1.12 min |

The difference in correct classifications is 31/213, or 14.55 percentage points. The paper reports 33 prescription pairs improved and 2 worsened. Unlike a same-reviewer comparison, each prescription was reviewed by different pharmacists in the two conditions. Counterbalancing addresses some aggregate differences, not every rater or carryover effect. A nonsignificant specificity result is not proof of equivalence.

The independent reference included 62 inappropriate prescriptions, giving the sample a prevalence of about 29%. There were no confirmed interaction or physicochemical incompatibility errors. Longitudinal drug history, allergy and organ-function information were unavailable to the model. The recorded human review time excluded precomputed model inference (reported as 15–30 seconds per prescription). All are important limits when transferring the result.[^hc-e688]

The same study measured explicit unsupported assertions on the same prescription set. Plain and augmented modes affected 42 and 10 prescriptions respectively, with paired counts of 33 plain-only, 1 augmented-only, 9 both and 170 neither. The net change is 32/213 or 15.02 percentage points. This is a technical error measure, not a clinical adverse-event rate. Severity and assertions outside flagged problems were not comprehensively assessed.[^hc-e688]

The 77-participant randomized verification simulation offers counterevidence to a simplistic account of collaboration. The adjusted odds ratio for correct answers was 1.58 with AI assistance, but accuracy was 26.1% when the recommendation was wrong. Participants accepted 73.9% of incorrect suggestions. These conditional results are not patient-event probabilities. They motivate evaluation of review behavior, including unflagged orders and incorrect suggestions, rather than a universal requirement or dismissal of AI support.[^hc-e203]

A serious conventional comparison is PINCER: 72 UK practices randomized to a pharmacist-led IT/education/support intervention or simple electronic feedback. The three historical hazardous prescribing/monitoring indicators were reduced at six months, with odds ratios 0.58, 0.73 and 0.51. The intervention bundled professional attention and information tools; it cannot establish a separate AI effect or direct reduction in harm.[^hc-e689]

## 2. Service architecture and responsibility

| Layer | Design proposal | Required evidence before exposure |
|---|---|---|
| Identity and context | Patient, order, version, effective time, provenance, applicable authorized clinical data | Correct matching, stale-data detection, permitted access |
| Medication knowledge | Versioned local reference, licensed sources, explicit product/formulation/code mapping | Coverage, applicability, correction process, expiry |
| Deterministic checks | Validated structured data presentation and locally approved bounded rules | Appropriate rules, unit tests, known limitations |
| AI support | Source-linked advisory assessment, explicit missing evidence and scope | Version-specific accuracy, unflagged errors, calibration and review burden |
| Human review | Accountable authorized pharmacist and clinician routes | Competence, time, escalation, independent evaluation |
| Execution and follow-up | Separate proposal, authorized order change, receiving acknowledgment and actual resolution | Idempotence, handoff ownership, verification and correction |

A missing drug-code match should not silently become a generic answer presented as authoritative. Mark the knowledge coverage gap and route through an approved alternative. Source retrieval is not evidence that the recommendation accurately interprets the source. Preserve actual formulation, route, dose units, temporal context, indication and material uncertainties. Do not equate no flagged problem with a verified safe prescription.

Model outputs must remain advisory unless a separate task-specific clinical and legal authorization has been granted. A pharmacist accepting an alert is not identical to an authorized medication change, successful dispensing, or patient follow-up. Do not automatically replay actions when their previous effects are uncertain. A patient should have a practicable route to obtain clarification from their responsible care team without being required to use AI.

## 3. Comparative evaluation programme

Compare four service configurations: optimized conventional review and knowledge tools; conventional review plus deterministic checks; conventional review plus source-grounded AI support; and a redesigned combined service with explicit escalation and receiving capacity. Match the available information and ensure that conventional services receive a fair opportunity to improve. Consider paired controlled evaluations for technical questions, followed by appropriately approved cluster or individual comparative clinical studies when feasible.

Register the target population, order type, jurisdiction, actual intended use, model/reference versions, primary endpoint, severity taxonomy, review sampling and appropriate independent reference standard. Include consecutive eligible orders, not just model successes. Review false negatives and false positives, failed requests, unmatched codes, cases without longitudinal context, and all relevant patient groups. In a retrospective study, use time-appropriate references and prevent leakage from subsequent corrections. Report unresolved adjudication and missing outcomes.

Separate efficacy of a knowledge source, correctness of retrieval, reasoning, user decision, authorized execution, and clinical effect. To detect automation bias, use controlled cases with known erroneous advice and assess whether reviewers catch it. Do not deliberately introduce incorrect medication advice into live patient care. Record independent assessment and disagreements in proportionate workflows; evaluate whether added review time creates unsafe queues. Treat disagreement as a signal for assessment rather than evidence that either party is wrong.

## 4. Quantitative planning — explicitly fictional

For illustration only, consider 1,000 prescriptions with fixed sensitivity 0.95 and specificity 0.90. The following expected counts assume perfectly classified reference labels and no abstentions; fractional counts are expectations.

| Error prevalence | Expected true alerts | Expected false alerts | Expected missed errors | Alert positive predictive value |
|---|---:|---:|---:|---:|
| 5% | 47.5 | 95 | 2.5 | 33.3% |
| 10% | 95 | 90 | 5 | 51.4% |
| 30% | 285 | 70 | 15 | 80.3% |

This algebraic exercise shows why an impressive retrospective accuracy result at one site cannot determine alert burden in a different population. Sensitivity and specificity may also change with case mix; the fixed-rate assumption is deliberately illustrative, not a forecast. All-order clinical review and auditing unflagged cases remain distinct from reviewing alerts alone.

Suppose a fictional service releases 1.2 minutes of pharmacist interaction per order but adds 0.3 minutes of nonoverlapping preparation, 0.4 minutes of review and coordination, and 0.2 minutes of maintenance and recovery per order. Net time release is 0.3 minutes per order, or five hours per 1,000 orders. Inference latency may run in parallel, so elapsed time and labor must be measured independently. A five-hour release cannot justify a staffing reduction without role, scheduling, physical care, workload and safety assessment.

## 5. Acceptance cases

Proposed exercises, not performed tests: incorrect patient identity; unknown drug code; formulation mismatch; incompatible units; superseded order; missing relevant laboratory result; incomplete longitudinal drug list; duplicate order; unsupported interaction claim; outdated knowledge source; inconsistent model runs; correctly generated concern overlooked by reviewer; erroneous alert accepted; unflagged error; high alert volume; receiving pharmacist unavailable; authorized decision not executed; ambiguous previous execution; patient unable to access instructions; model update without compatible knowledge version; local inference outage; backup workflow overload.

For each, specify the clinically accountable owner, expected safe behavior, independent evidence, time to resolution, unresolved obligations, and effects on ordinary care. Never record a case as passed merely because a model gave an apparently reasonable explanation.

## 6. Implementation and measurement

Days 1–30: map existing medication review and handoffs, obtain staff and patient input, select high-value failure modes, and identify a conventional improvement comparator. Days 31–60: establish locally authorized context, licensed knowledge, coverage and update processes; design offline and silent evaluation; define review and fallback capacity. Days 61–100: conduct approved technical and workflow exercises, compare real workload and evaluate bounded live use only if separately authorized. Months 4–12: reassess version-specific outcomes, alert burden, downstream resolution and ordinary-care displacement.

Report eligible prescriptions, actual exposure, determinate and unresolved reference judgments, missed material errors, false alerts, receipt and action, actual medication harm where ascertainable, patient access, role-specific time, total incremental cost, and subgroup coverage. Treat patient outcomes separately from process endpoints. Publish favorable, null and unfavorable results; preserve independent review.

## Economic boundary: process improvement is not realized benefit

PINCER's linked five-year model reported deterministic costs and QALYs more favorable than probabilistic mean estimates; the latter were only £4.20 lower costs and 0.001 additional QALYs per practice, with 59% probability of cost-effectiveness at £20,000/QALY.[^hc-e825] These are historical modeled differences, not direct observations. Do not book a saving without actual cost records or infer prevented injuries from process indicators. Compare total staff, investigation, medication adjustment, follow-up, implementation and rework costs under equivalent service quality; measure independently adjudicated outcomes and uncertainty.

## References

[^hc-e688]: Liu Z, Ding Y, Chen J, Yan Z, Cheng X, Zhou W, Fu P, Wang Z. Locally Deployed Large Language Models for AI-Assisted Outpatient Prescription Review: Crossover Study. JMIR Med Inform. 2026;14:e97520. https://doi.org/10.2196/97520 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13620432/. [Canonical E688](../../evidence/SOURCES.md#e688). Direct PMC HTML bibliographic record, Methods, Results, Tables 2–3 and Discussion/Limitations checked 2026-12-06. Retrospective noninterventional single-hospital crossover, two junior pharmacists, different pharmacist within each prescription pair; 213 prescriptions, no patients affected. All test drugs covered by knowledge base; no confirmed interactions or incompatibilities. Measured review time excludes offline inference. Full supplementary and independent methods appraisal pending.

[^hc-e689]: Avery AJ, Rodgers S, Cantrill JA, et al. A pharmacist-led information technology intervention for medication errors (PINCER): a multicentre, cluster randomised, controlled trial and cost-effectiveness analysis. Lancet. 2012;379(9823):1310–1319. https://doi.org/10.1016/S0140-6736(11)61817-5 ; https://pubmed.ncbi.nlm.nih.gov/22357106/. [Canonical E689](../../evidence/SOURCES.md#e689). Direct PubMed metadata and corrected abstract opened 2026-12-06. Pragmatic practice-cluster randomized bundled pharmacist/IT intervention versus simple computerized feedback; 72 practices. Prescribing and monitoring process endpoints; no direct AI or patient-harm effect inference. Erratum listed; full report, correction and economic methods appraisal pending.

[^hc-e203]: Impact of AI assistance on pharmacist and pharmacy trainee accuracy and automation bias during medication order verification: A randomized simulation trial. Am J Health Syst Pharm. Published online 25 September 2026. https://doi.org/10.1093/ajhp/zxag259 ; https://pubmed.ncbi.nlm.nih.gov/42788619/. [Canonical E203](../../evidence/SOURCES.md#e203). Indexed primary PubMed and publisher abstracts rechecked 2026-12-06; direct PubMed opening blocked. Scenario-level randomized assistance, 77 participants including trainees; ten scenarios per participant. Conditional performance depends on model correctness and is not a clinical incidence estimate. Full-text and independent appraisal pending.

See [medication transition assurance](MEDICATION_TRANSITION_ASSURANCE.md) for recent randomized evidence on targeted follow-up, receiving-service capacity, medication intent versus actual use, and proposed workflow safety cases.

[^hc-e825]: Elliott RA, Putman KD, Franklin M, et al. Cost effectiveness of a pharmacist-led information technology intervention for reducing rates of clinically important errors in medicines management in general practices (PINCER). Pharmacoeconomics. 2014;32(6):573–590. https://doi.org/10.1007/s40273-014-0148-8 ; https://pubmed.ncbi.nlm.nih.gov/24639038/ [Canonical E825](../../evidence/SOURCES.md#e825). Direct primary PubMed abstract, bibliographic metadata and methods inspected 2026-12-08. Five-year NHS England perspective model combines E689 trial inputs with literature and tariffs; no independent cohort or observed QALY gain. Deterministic and probabilistic outputs differ substantially; original ratio and unrounded model inputs not verified. Full model, supplements and independent appraisal pending.
