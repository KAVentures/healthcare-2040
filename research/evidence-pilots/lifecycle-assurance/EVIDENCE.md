# Targeted evidence review: lifecycle assurance

Search date 4 December 2026. Queries included calibration drift in acute kidney injury, drift detection and model updating, performance gaps during prospective validation, monitoring a blood-culture prediction tool, systematic review of temporal shift, hidden stratification, and label-agnostic shift remediation. Sources were primary PubMed records, proceedings, publisher abstracts and PMC. Inclusion: directly relevant clinical prediction, evaluation or methodological studies. Exclusion: marketing, untraceable numbers and unrelated technical benchmarks. This is a targeted review, not an exhaustive systematic review or independent appraisal.

| Claim | Design | Finding | Limitation |
|---|---|---|---|
| C268 | retrospective longitudinal validation | Seven AKI prediction models developed using 2003 VA hospital admissions were evaluated across nine subsequent years. Discrimination was maintained, while calibration declined with increasing risk overprediction.[^hc-e570] | Indexed abstract; predictive performance not clinical effect. |
| C269 | methodological evaluation | The authors evaluated an adaptive sliding-window calibration-drift detection method in simulated data and clinical case studies; the method identified drift and returned data windows intended to inform updating.[^hc-e571] | No numerical effect extracted; no prospective patient outcome or automatic update authorization. |
| C270 | prospective validation with retrospective comparisons | Among 26,864 prospectively evaluated encounters, AUROC was 0.767 (95% CI 0.737–0.801) and Brier score 0.189 (0.186–0.191), versus retrospective AUROC 0.778 (0.744–0.815) and Brier 0.163 (0.161–0.165). The authors attributed the gap primarily to infrastructure rather than temporal shift.[^hc-e572] | Not randomized; decomposition relies on study design and assumptions; no clinical outcome. |
| C271 | real-time longitudinal observational evaluation | In 3,035 unique adult ED visits with blood cultures, mean monthly AUROC, AUPRC and Brier scores were 0.78, 0.41 and 0.10. No metric points outside the reported statistical control ranges were detected over the year.[^hc-e573] | No detected signal does not rule out clinically important drift, subgroup harm or future deterioration. |
| C272 | systematic review | A systematic review included 15 of 4,457 identified publications; calibration deterioration was reported in 11 and discrimination deterioration in three. The authors found mitigation more consistently preserved calibration than discrimination.[^hc-e574] | Counts of studies, not patient risks or pooled intervention effects; overlap with primary studies unresolved. |
| C273 | retrospective error audit | In a retrospective CXR-14 model audit, pneumothorax AUROC was 0.87 overall, 0.94 for the chest-drain subgroup and 0.77 without drains; 80% of test pneumothoraces had a drain.[^hc-e575] | Dataset/model specific; not clinical deployment or incidence; no subgroup CI extracted. |
| C274 | retrospective prognostic study | A prognostic study used records from general internal medicine wards of seven Toronto hospitals between January 2010 and August 2020 to evaluate label-agnostic shift detection and transfer or continual learning for mortality prediction.[^hc-e576] | Primary indexed record only; no numerical performance claim extracted; not prospective outcome evidence. |

## Evidence boundaries

Calibration and discrimination can move differently: the AKI study provides a longitudinal example, and the temporal-shift review identifies related observations across heterogeneous studies.[^hc-e570][^hc-e574] The review count is not a probability that a particular deployment will deteriorate. The drift detection method identifies a candidate window for adaptation; a statistical signal is not permission to automatically change a clinical model.[^hc-e571]

The prospective infection model comparison separated time and data-pipeline differences; its findings motivate running a version on the real infrastructure rather than relying solely on retrospective data warehouses.[^hc-e572] A contrasting one-year observational evaluation reported stable monitored metrics, so the proposed lifecycle permits a justified decision to retain a model.[^hc-e573] Neither comparison establishes patient benefit from monitoring.

Hidden clinically meaningful subgroups can be obscured by aggregate discrimination. The pneumothorax experiment is a particular dataset and model, not an estimate of the prevalence of hidden stratification across all healthcare AI.[^hc-e575] The 2025 historical EHR study motivates further investigation of label-agnostic signals and adaptation, but direct full-text retrieval was unavailable here and no numerical adaptation effect is extracted.[^hc-e576]

## Independent review queue

- Obtain complete reports and supplements where only abstracts were available. Verify model versions, cohort definitions, prediction-time data availability, missingness and outcome labels.
- Reconcile overlapping study families in the systematic review; do not aggregate counts across primary reports and reviews.
- Review prospective versus retrospective infrastructure decomposition and confidence intervals, including label and time changes.
- Inspect control-chart definitions, time-series dependence, power, subgroup sampling and ascertainment in the stable monitoring study.
- Review the imaging subgroup reference annotation and class composition; examine transport to modern systems separately.
- Inspect the 2025 adaptation study's development/validation separation and subgroup effects. Distinguish retrospective estimates from prospective outcome evaluation.
- Search independently for prospective comparative patient-outcome evidence on controlled updates versus retaining existing care. Preserve null and adverse findings.

## References

[^hc-e570]: Davis SE, Lasko TA, Chen G, Siew ED, Matheny ME. Calibration drift in regression and machine learning models for acute kidney injury. J Am Med Inform Assoc. 2017;24:1052–1061. https://doi.org/10.1093/jamia/ocx030 ; https://pubmed.ncbi.nlm.nih.gov/28379439/ [Source record E570](../../../evidence/SOURCES.md#e570).

[^hc-e571]: Davis SE, Greevy RA Jr, Lasko TA, Walsh CG, Matheny ME. Detection of calibration drift in clinical prediction models to inform model updating. J Biomed Inform. 2020;112:103611. https://doi.org/10.1016/j.jbi.2020.103611 ; https://pubmed.ncbi.nlm.nih.gov/33157313/ [Source record E571](../../../evidence/SOURCES.md#e571).

[^hc-e572]: Otles E, Oh J, Li B et al. Mind the Performance Gap: Examining Dataset Shift During Prospective Validation. Proceedings of Machine Learning Research. 2021;149:506–534. https://proceedings.mlr.press/v149/otles21a.html [Source record E572](../../../evidence/SOURCES.md#e572).

[^hc-e573]: Schinkel M, Boerman AW, Paranjape K, Wiersinga WJ, Nanayakkara PWB. Detecting changes in the performance of a clinical machine learning tool over time. EBioMedicine. 2023;97:104823. https://doi.org/10.1016/j.ebiom.2023.104823 ; https://pubmed.ncbi.nlm.nih.gov/37793210/ [Source record E573](../../../evidence/SOURCES.md#e573).

[^hc-e574]: Guo LL, Pfohl SR, Fries J et al. Systematic Review of Approaches to Preserve Machine Learning Performance in the Presence of Temporal Dataset Shift in Clinical Medicine. Appl Clin Inform. 2021;12:808–815. https://doi.org/10.1055/s-0041-1735184 ; https://pubmed.ncbi.nlm.nih.gov/34470057/ [Source record E574](../../../evidence/SOURCES.md#e574).

[^hc-e575]: Oakden-Rayner L, Dunnmon J, Carneiro G, Ré C. Hidden Stratification Causes Clinically Meaningful Failures in Machine Learning for Medical Imaging. Proc ACM Conf Health Inference Learn. 2020. https://pmc.ncbi.nlm.nih.gov/articles/PMC7665161/ ; https://pubmed.ncbi.nlm.nih.gov/33196064/ [Source record E575](../../../evidence/SOURCES.md#e575).

[^hc-e576]: Subasri V et al. Detecting and Remediating Harmful Data Shifts for the Responsible Deployment of Clinical AI Models. JAMA Netw Open. 2025;8:e2513685. https://doi.org/10.1001/jamanetworkopen.2025.13685 ; https://pubmed.ncbi.nlm.nih.gov/40465297/ [Source record E576](../../../evidence/SOURCES.md#e576).
