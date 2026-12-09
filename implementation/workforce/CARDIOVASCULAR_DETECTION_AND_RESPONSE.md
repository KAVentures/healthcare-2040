# Cardiovascular detection, actual clinical response and financing

Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance. 6 December 2026. Research and implementation proposal, not clinical advice, screening recommendations or authority to deploy.

## 1. Evidence: distinguish four questions

An AI-enabled ECG is not one intervention. A service may estimate low ventricular function, estimate deterioration risk, classify a rhythm, or support an acute pathway. The label, target population, diagnostic reference, model version, clinical response and outcome must remain distinct.

| Question | Source-checked evidence | Boundary |
|---|---|---|
| Can a tool increase diagnosis? | EAGLE: 22,641 adults, 2.1% versus 1.6% newly diagnosed low EF. [^hc-e716] | Not evidence of better survival; cluster and ascertainment appraisal needed. |
| Can a clinical response bundle improve outcomes? | Taiwan AI-ECG trial: 3.6% versus 4.3% mortality at 90 days; HR 0.83 (95% CI 0.70–0.99). [^hc-e187] | Specific alert plus physician response, not an autonomous treatment effect. |
| Does more detection always yield clinical benefit? | LOOP: stroke/systemic embolism HR 0.80 (95% CI 0.61–1.05) despite increased AF detection and anticoagulation. [^hc-e236] | Conventional monitoring, null superiority not equivalence. |
| Does improvement necessarily save money? | Same Taiwan mortality trial economic report: $402 incremental mean cost over 90 days (95% CI 61–735). [^hc-e718] | Payer costs, not total social cost; linked report, not replication. |

### 2026 review: do not conceal reporting inconsistencies

Ahmed and colleagues pooled three trials with a reported total enrollment of 37,467. Results section 3.3.1 gives cluster-adjusted RR 1.36 (95% CI 1.12–1.64) for new low EF diagnoses. The review combines different clinical settings, thresholds and follow-up periods, including a combined digital-stethoscope/ECG intervention. EAGLE is a constituent study. In the same article the summary and GRADE table use different pooled figures, and the GRADE table rates both diagnostic yield and echo referral evidence low, in conflict with high and moderate narrative ratings. We retain the section-specific result and explicitly mark the certainty disagreement unresolved; no independent grading is asserted. The reported absence of a significant increase in referral rates in two pooled trials is not proof of no additional receiving workload.[^hc-e717]

### Constituent trial audit and adverse-outcome boundary

EAGLE's overall echo use (19.2% vs 18.2%) does not conceal increased use in positive AI-ECGs (49.6% vs 38.1%). The Taiwan inpatient detection trial NCT05117970 is distinct from the 90-day mortality trial NCT05118035; the former reported diagnosis HR 1.50 (1.11–2.03), but 30-day mortality HR 1.00 (0.84–1.17). Post hoc specialist consultation increased among high-risk patients. [^hc-e716][^hc-e836] In SPEC-AI Nigeria, the combined service's digital-stethoscope detection contrast was favorable, the 12-lead contrast inconclusive, and exploratory all-cause mortality higher (12/587 vs 3/608, HR 4.20, 1.18–14.87). Sparse events and possible differential ascertainment preclude attributing the deaths to the screening device. [^hc-e837] Preserve the signal and assess actual receiving care. The review's reported total mixes randomized and baseline-assessed denominators. [^hc-e717] See [the primary-study audit](../../blueprint/editorial/CARDIOVASCULAR_CONSTITUENT_RECHECK_2026_12_09.md).

### Mortality and economics: linked reports

The Taiwan economic analysis uses the same cohort and registration (NCT05118035) as the mortality trial. Its Table 1 reports mean costs of $6,204 and $5,803, an incremental estimate of $402 (95% CI 61–735), and $59,500 per death averted with a very wide interval (−$4,657 to $385,950). The displayed rounded means subtract to $401; retain the authors' $402 estimate rather than substituting arithmetic on rounded values. The reported ratio is not an incremental cost per measured QALY. The analysis excludes several implementation, training, maintenance, family and future care costs. Its willingness-to-pay and horizon do not automatically transfer to another jurisdiction. More clinical attention can be worthwhile even if it increases spending.[^hc-e718]

LOOP is an important counterexample to interpreting detection as patient benefit. In a selected population of 6,004 older adults, diagnoses increased from 12.2% to 31.8%, with more anticoagulation. The primary clinical outcome did not differ significantly; major bleeding estimates were also uncertain. This is not a rule to withhold treatment from a particular patient or a direct evaluation of AI-ECG.[^hc-e236]

## 2. Proposed service architecture

| Stage | Required action and evidence |
|---|---|
| Acquisition | Correct patient, time, signal quality, equipment and authorized access; retain original ECG. |
| Inference | Exact version and task, scope, calibrated uncertainty, missing inputs, readable report. |
| Triage | Named accountable recipient; route urgency using locally approved protocol, never solely a generic risk score. |
| Review | Qualified interpretation with relevant clinical context; resolve discordant or unreliable inputs. |
| Confirmation | Appropriate independently verified diagnostic evidence, not merely an alert or order. |
| Decision | Accountable authorized clinician and informed patient discussion where applicable. |
| Delivery | Verify appropriate care and downstream handoff; avoid repeating an ambiguous prior action. |
| Follow-up | Preserve unresolved obligations, actual clinical outcomes, adverse events and accessible alternative routes. |

Do not allow the system to silently broaden a validated screening indication. Keep chronic detection, acute time-critical workflows and inpatient risk alerts separate. A failed prediction, missing data or unacknowledged result must not be interpreted as reassurance. If the receiving service cannot manage the work, use the authorized conventional route and document the limitation.

## 3. Comparative evaluation

First optimize routine ECG availability, interpretation, reporting and clinician escalation. Compare usual care, improved conventional service, bounded AI advisory support, and AI-supported redesigned response. Define an all-eligible population and actual exposure registry. Measure model false-negative and false-positive rates separately from clinical errors after review. Preserve unreviewed and unavailable cases. Evaluate different equipment, settings, demographic groups and clinically relevant presentations; use independent outcome ascertainment rather than assuming a second model is an error-free reference.

For a diagnostic-yield study, specify clinical indication, confirmatory test availability, reference and time horizon. Measure downstream treatment appropriateness and patient outcomes in separately powered evaluations. For inpatient alert trials, prespecify mortality or other relevant patient outcome, clinically significant harms, use of ordinary-care resources and actual escalation. Use cluster-aware methods when allocation occurs at clinician or ward level. Report intention-to-treat separately from use, acceptance and adherence.

## 4. Synthetic capacity and financing exercise

In a fictional service 1,000 tests generate 60 alerts in a week. Forty-five receive review, 30 are referred for appropriate further assessment, and only 20 receiving slots are available. An improved detector that generates 90 alerts does not by itself increase completed appropriate assessments. Even if review capacity rises to 90, the receiving constraint remains 20 under the stated assumptions. Real services have variation, urgency, patients already in the queue, alternative routes and differing service demands. This is a conservative capacity exercise, not a predicted wait or staffing requirement.

For fictional incremental cost of 400 currency units per eligible episode and absolute risk reduction of 0.007, the crude ratio is 400/0.007, about 57,143 currency units per event averted. At risk reduction 0.002 it is 200,000; if benefit is zero the ratio is undefined. These are illustrative assumptions, not a reanalysis or estimate of local cost-effectiveness. Joint uncertainty in costs and effects should be carried into net-benefit and budget analyses. Avoid reporting a single ratio as decisive when its denominator can approach or cross zero. Include opportunity cost of diagnostic and intensive-care capacity, patient costs, ongoing assurance, training and fallback.

## 5. Implementation and acceptance

Days 1–30: map actual ECG workflows, response and confirmation capacities, approved use, equity and baseline outcomes. Days 31–60: agree data and review boundaries, compare conventional alternatives, estimate receiving workload, fund fallback and register evaluation. Days 61–100: exercise controlled and silent workflows; bounded clinical evaluation only after authorization. Months 4–12: reassess clinical outcomes, treatment appropriateness, costs and ordinary care; do not expand solely because alerts or diagnoses increase.

Twenty proposed exercises, not performed tests: incorrect patient identity; poor signal; unsupported device; stale ECG; incomplete context; uncertain risk; false-negative warning; erroneous positive warning; unacknowledged result; simultaneous warnings; reviewer overload; conflicting interpretation; unnecessary repeated test; confirmatory service unavailable; prior diagnosis already known; duplicate referral; patient cannot access communication; receiving care fails; model change; technical outage with inadequate fallback. For each, require independently observed behavior, accountable owner, scope, response time, actual resolution and unresolved risks. No simulated exercise or published benchmark constitutes deployment authorization.

For treatment eligibility after rhythm detection, see [atrial fibrillation treatment selection and reassessment](AF_TREATMENT_SELECTION.md), with a comparative evidence review, active comparator and protected non-treatment pathway.

## References

[^hc-e716]: Yao X, Rushlow DR, Inselman JW, et al. Artificial intelligence–enabled electrocardiograms for identification of patients with low ejection fraction: a pragmatic, randomized clinical trial. Nat Med. 2021;27:815–819. https://doi.org/10.1038/s41591-021-01335-4 ; https://pubmed.ncbi.nlm.nih.gov/33958795/. [Canonical E716](../../evidence/SOURCES.md#e716). Primary publisher abstract and data/code availability opened 2026-12-09; full article subscription-restricted. NCT04000087, 120 randomized teams, 22,641 patients. Overall echo use similar statistically, but among positive AI-ECGs higher in intervention; do not equate aggregate utilization with receiving workload. Diagnostic endpoint, not patient-outcome evidence. Constituent of E717; no double counting.

[^hc-e717]: Ahmed AAO, Ahmed OAO, Ahmed RAO, et al. Artificial Intelligence-Enabled Electrocardiogram Screening for Detection of Low Ejection Fraction in Routine Care: A Systematic Review and Meta-Analysis of Randomized Controlled Trials. Ann Noninvasive Electrocardiol. 2026;31(6):e70248. https://doi.org/10.1111/anec.70248 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13716939/. [Canonical E717](../../evidence/SOURCES.md#e717). Direct PMC HTML previously inspected 2026-12-06; indexed primary abstract, Results 3.2–3.3 and Table 1 rechecked 2026-12-09; direct PMC reopening blocked. Constituent trials E716/E836/E837 now individually registered. Reported 37,467 equals 22,641 + 13,631 + 1,195 (Nigeria mITT); all randomized total 37,504. Do not equate reported mixed analysis population with randomized denominator or cluster-adjusted effective size. Different devices, thresholds, time horizons and ascertainment; prior pooled-estimate and GRADE-table/narrative discrepancies remain unresolved. No new meta-analysis or independent certainty assignment.

[^hc-e718]: Hsieh PH, Lin C, Lin CS, et al. Economic analysis of an AI-enabled ECG alert system: impact on mortality outcomes from a pragmatic randomized trial. npj Digit Med. 2025;8:348. https://doi.org/10.1038/s41746-025-01735-7 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12152136/. [Canonical E718](../../evidence/SOURCES.md#e718). Direct PMC metadata, Table 1, cost analysis, sensitivity analyses and limitations opened 2026-12-06. Economic analysis of SAME trial as E187 (NCT05118035). 90-day payer perspective, excludes development/training/maintenance/admin, patient/family and future healthcare costs; incremental cost per death averted not a measured QALY estimate. Wide uncertainty; independent appraisal pending.

[^hc-e187]: Lin CS, Liu WT, Tsai DJ, et al. AI-enabled electrocardiography alert intervention and all-cause mortality: a pragmatic randomized clinical trial. Nat Med. 2024;30(5):1461–1470. https://pubmed.ncbi.nlm.nih.gov/38684860/ ; https://doi.org/10.1038/s41591-024-02961-4. [Canonical E187](../../evidence/SOURCES.md#e187). Direct PubMed metadata and primary abstract checked 2026-12-06. Multisite randomized intervention combining AI report and clinician warnings, 39 physicians and 15,965 patients. Primary 90-day all-cause mortality; response mechanism incompletely established. Linked economic report, not independent efficacy evidence.

[^hc-e236]: Svendsen JH, Diederichsen SZ, Højberg S, et al. Implantable loop recorder detection of atrial fibrillation to prevent stroke (The LOOP Study): a randomised controlled trial. Lancet. 2021;398(10310):1507–1516. https://pubmed.ncbi.nlm.nih.gov/34469766/ ; https://doi.org/10.1016/S0140-6736(21)01698-6. [Canonical E236](../../evidence/SOURCES.md#e236). Direct PubMed metadata, Methods/Findings and disclosures opened 2026-12-06. Four Danish centers, selected age/risk population, conventional implantable monitoring. Medtronic among funders and author disclosures; erratum listed and not separately appraised. Null primary superiority endpoint not equivalence or generalized screening conclusion.

[^hc-e836]: Tsai DJ, Lin C, Liu WT, et al. Artificial intelligence-assisted diagnosis and prognostication in low ejection fraction using electrocardiograms in inpatient department: a pragmatic randomized controlled trial. BMC Med. 2025;23:342. https://doi.org/10.1186/s12916-025-04190-z ; https://pubmed.ncbi.nlm.nih.gov/40484925/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12147261/ [Source record E836](../../evidence/SOURCES.md#e836).

[^hc-e837]: Adedinsewo DA, et al. Artificial intelligence guided screening for cardiomyopathies in an obstetric population: a pragmatic randomized clinical trial. Nat Med. 2024;30:2897–2906. https://doi.org/10.1038/s41591-024-03243-9 ; https://pubmed.ncbi.nlm.nih.gov/39223284/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11485252/ [Source record E837](../../evidence/SOURCES.md#e837).
