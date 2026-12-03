# Prospective lifecycle assurance evaluation

**Research proposal only.** Local clinical leadership, statistician, safety and privacy reviewers and patient partners must approve the actual scope. No model update, action threshold, clinical deadline or automatic deployment is authorized by this text.

## Question

Does structured, version-specific release assurance reduce material failures and improve independently measured necessary-care outcomes compared with current approved release practice? Does subgroup-aware independent testing add value beyond a conventional aggregate release gate? A model can improve one metric while losing calibration or failing in a subgroup, and infrastructure can alter performance even when model weights do not change.[^hc-e570][^hc-e572][^hc-e575] Conversely monitoring may find no detected deterioration, so retention is a valid outcome.[^hc-e573]

## Design

A: current approved release practice, including all existing mandatory protections. B: documented dependency manifest, paired shadow replay, aggregate outcome review, staged rollout and approved fallback. C: B plus prespecified subgroup and interaction tests, independent source/label sampling, explicit delayed-outcome gate and exposure-budget enforcement. Use identical patient eligibility, clinical authority, fallback capability and outcome adjudication across arms. No arm deliberately exposes patients to an unapproved or known unsafe version. Begin with shadow evaluation; randomize only operationally safe and approved process variants. If no ethically appropriate randomized comparison exists, use a prespecified observational or simulated evaluation and state the causal limitations.

Compare B to A for ordinary release reform, and C to B for incremental assurance. Model quality and release governance are separate factors. Register all candidate versions, including rejected and withdrawn candidates. An analysis restricted to successful releases would condition on approval and obscure false halts and failures.

## Population and assignment

Choose a bounded task and clinical service. Freeze intended use, eligible episode definition, action permissions, reference rubric, model input timing and comparison windows before candidate evaluation. Define model and pipeline versions, including prompts, retrieval indices, terminology, policies, interface and receiving workflow. Preserve repeated person linkage locally and map shared source dependencies. If using cluster assignment, select operationally separable units and prespecify contamination, time effects, crossover and repeated observations. Compare paired versions on identical authorized prediction-time snapshots, never future information.

## Outcome plan

| Domain | Proposed numerator or measure | Denominator / unit |
|---|---|---|
| Clinical benefit | verified necessary care completed by approved window | all eligible episodes |
| Serious possible or actual harm | independently assessed events, severity-specific | all eligible episodes, fixed follow-up |
| Model material error | independently adjudicated incorrect output/action | all sampled eligible outputs incl abstentions and missing |
| Calibration | expected versus observed outcomes and calibration curve | eligible predictions with reference outcome; missingness explicit |
| Discrimination | prespecified AUROC/AUPRC where appropriate | prediction and outcome pairs; class counts |
| Subgroup regression | paired difference in clinically material error | each prespecified group, including unknown membership |
| Infrastructure fidelity | valid timely input, expected semantic transformation | eligible prediction opportunities |
| Release integrity | decisions consistent with approved gates | all candidate versions, not just releases |
| Delay and rollback | exposed opportunities before verified restoration | all affected episodes, with actual version |
| Workload | review, escalation, rollback and fallback effort | all roles and candidate versions |
| Equity/access | independently measured outcomes and missingness | subgroup-specific denominators |
| Opportunity cost | justified improvements delayed or rejected | all eligible candidates; uncertainty explicit |

Choose a primary patient-relevant endpoint and independently justified safety co-gates. Report absolute event counts, time windows, uncertainty and adverse tails. Model-level accuracy does not establish clinical benefit. No significant difference is not equivalence. Rare severe outcomes require a specific information plan and clinical escalation independent of aggregate thresholds.

## Reference assessment

A frozen independent sample includes ordinary, failed, abstained, no-output and out-of-scope boundary episodes. Do not select only model positives or disagreements. Use probability sampling where feasible with recorded weights; oversample high-consequence and rare prespecified strata. Reviewers assess clinically material correctness and patient outcomes separately. Retain source timing, missingness and disagreement. If clinical treatment changes an outcome, distinguish prediction target from treatment-mediated outcome and avoid labeling successful preventive care as a model failure without analysis.

## Analysis

Prespecify paired loss difference and subgroup margins, noninferiority or superiority estimands, multiplicity, sequential monitoring, sample size, reference uncertainty, clustering and missingness. Compare same-case predictions and record both directions of disagreement. Use held-out evaluation separate from adaptation, threshold selection and repeated tuning. Preserve delayed labels and never assume unavailable outcomes are negative. Assess calibration and decision-relevant utility, not only ranking. Evaluate actual exposure and intent-to-deploy decisions separately. Model adaptation triggered by monitoring requires a new frozen candidate and independent review, not evaluation on the same labels used to update.

## Monitoring and response

Shadow candidate outputs do not change care. A candidate may proceed to approved limited release only after evidence gates and receiving capacity are confirmed. Use locally approved exposure limits, review intervals and escalation paths. A serious possible missed-care signal triggers immediate clinical triage; technical or statistical uncertainty cannot delay required care. Preserve old and new version identifiers, affected episode inventory and actual task owners. Rollback must restore the authorized clinical pathway and reconcile affected patients; software availability alone is not recovery.

## Decision and publication

Independent clinical, methodological, patient, operations, data governance and security sign-off is required. Document disagreements, missing evidence, justified retention, corrective action, and review expiry. Publish negative and neutral results and all candidate dispositions, with approved aggregate data only. Do not infer universal release permission from a synthetic model or a successful local comparison.

## References

[^hc-e570]: Davis SE, Lasko TA, Chen G, Siew ED, Matheny ME. Calibration drift in regression and machine learning models for acute kidney injury. J Am Med Inform Assoc. 2017;24:1052–1061. https://doi.org/10.1093/jamia/ocx030 ; https://pubmed.ncbi.nlm.nih.gov/28379439/ [Source record E570](../../../evidence/SOURCES.md#e570).

[^hc-e572]: Otles E, Oh J, Li B et al. Mind the Performance Gap: Examining Dataset Shift During Prospective Validation. Proceedings of Machine Learning Research. 2021;149:506–534. https://proceedings.mlr.press/v149/otles21a.html [Source record E572](../../../evidence/SOURCES.md#e572).

[^hc-e575]: Oakden-Rayner L, Dunnmon J, Carneiro G, Ré C. Hidden Stratification Causes Clinically Meaningful Failures in Machine Learning for Medical Imaging. Proc ACM Conf Health Inference Learn. 2020. https://pmc.ncbi.nlm.nih.gov/articles/PMC7665161/ ; https://pubmed.ncbi.nlm.nih.gov/33196064/ [Source record E575](../../../evidence/SOURCES.md#e575).

[^hc-e573]: Schinkel M, Boerman AW, Paranjape K, Wiersinga WJ, Nanayakkara PWB. Detecting changes in the performance of a clinical machine learning tool over time. EBioMedicine. 2023;97:104823. https://doi.org/10.1016/j.ebiom.2023.104823 ; https://pubmed.ncbi.nlm.nih.gov/37793210/ [Source record E573](../../../evidence/SOURCES.md#e573).
