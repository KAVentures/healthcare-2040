# Estimands and independent measurement

Proposed framework. All mathematical examples are fictional; no clinical acceptance threshold is specified.

## Paired candidate comparison

For N eligible reference-assessed episodes, let L_old and L_new denote binary clinically material error indicators. In each prespecified group, count both-correct, old-only error, new-only error and both-error. The paired risk difference new minus old equals (new-only error minus old-only error)/N. Report the two discordant counts, not merely the net difference. For instance, 12 new-only and 18 old-only errors among 200 episodes yields −3 percentage points, but 12 episodes still regress. The uncertainty calculation must respect the paired design and clustering; a marginal confidence interval for each model is not a paired interval.

If m outcomes are unknown, and the known signed discordance sum is D, the no-assumption mean difference lies between (D−m)/N and (D+m)/N, assuming known labels are correct and each unknown paired difference lies in [−1,1]. Partial labels may narrow this range if justified. Logical bounds do not include sampling uncertainty.

## Calibration versus discrimination

Calibration concerns the relationship between predicted probability and observed outcome, while discrimination concerns ranking. Evaluate calibration-in-the-large, calibration slope, an uncertainty-aware calibration curve, and a proper score suitable for the model. Do not infer calibration from AUROC. The AKI and prospective-validation studies illustrate why these measures deserve separate treatment.[^hc-e570][^hc-e572] For generative tasks without meaningful probabilities, use task-specific verified error, abstention and action outcomes instead of inventing a calibration score.

## Mixture changes

Let group weights w_g sum to one and group-specific risks r_g. Aggregate risk is sum_g w_g r_g. Between two periods both weights and risks can change. One exact decomposition using baseline weights is sum_g w0_g(r1_g−r0_g) + sum_g (w1_g−w0_g)r1_g. This is descriptive; alternative reference weights yield a different allocation of the interaction. Standardize to a prespecified reference mixture and present actual period risks alongside it. Do not use standardization to conceal newly affected patients.

Fictional example: a common group comprises 90% of encounters, error decreases from 10% to 7%; a rare group is 10%, error increases from 10% to 25%. Overall error changes from 10% to 8.8%, yet the rare group regresses by 15 points. This is an algebraic example, not a medical effect. A retrospective image audit also reported a meaningful subgroup difference despite higher aggregate performance.[^hc-e575]

## Exposure estimand

Distinguish a candidate output, an output viewed, a decision influenced, an action performed and independently verified outcome. A patient may encounter several versions. Record actual deployment version and episode-level lineage; do not label all calendar-period encounters as exposed. For a release policy compare eligible episode outcomes under assigned policies and include rejected versions. Use descriptive exposure-based analyses separately. If a rollback occurs, report exposed opportunities prior to detection, during response, and after rollback until restoration.

## Delayed outcomes and multiplicity

Freeze maturity windows and observation eligibility before evaluation. Report immature, missing and verified labels separately. Do not automatically reset the monitor after a warning; this changes the false-alarm process. Prespecify repeated looks, severity gates, subgroup multiplicity and escalation. An alert is a hypothesis requiring investigation; a non-alert does not establish safety. Statistical monitoring and clinical escalation are complementary.

## Label and policy changes

Document reference label version and treatments that affect the outcome. A change in documentation, coding or measurement may change apparent accuracy without changing patient state. Preserve old and new definitions and adjudicate a paired bridge sample. If reference labels depend on model-influenced care, do not interpret a naive outcome comparison as intrinsic model performance.

## Review checklist

Clinical relevance, denominator, paired design, uncertainty, missingness, class counts, subgroup support, independence of test and training, version fidelity, outcome maturity, clinical action consequences, and falsification criteria must be recorded before a release decision. A favorable aggregate score cannot compensate for a failed severe-harm gate.

## References

[^hc-e570]: Davis SE, Lasko TA, Chen G, Siew ED, Matheny ME. Calibration drift in regression and machine learning models for acute kidney injury. J Am Med Inform Assoc. 2017;24:1052–1061. https://doi.org/10.1093/jamia/ocx030 ; https://pubmed.ncbi.nlm.nih.gov/28379439/ [Source record E570](../../../evidence/SOURCES.md#e570).

[^hc-e572]: Otles E, Oh J, Li B et al. Mind the Performance Gap: Examining Dataset Shift During Prospective Validation. Proceedings of Machine Learning Research. 2021;149:506–534. https://proceedings.mlr.press/v149/otles21a.html [Source record E572](../../../evidence/SOURCES.md#e572).

[^hc-e575]: Oakden-Rayner L, Dunnmon J, Carneiro G, Ré C. Hidden Stratification Causes Clinically Meaningful Failures in Machine Learning for Medical Imaging. Proc ACM Conf Health Inference Learn. 2020. https://pmc.ncbi.nlm.nih.gov/articles/PMC7665161/ ; https://pubmed.ncbi.nlm.nih.gov/33196064/ [Source record E575](../../../evidence/SOURCES.md#e575).
