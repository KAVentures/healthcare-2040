# Clinical AI lifecycle assurance: change control with evidence, not update frequency

4 December 2026. A proposed research and implementation package, not an authorized clinical system.

A healthcare system should benefit from genuine improvements without assuming that every new version is better, that every signal demands retraining, or that a model approved on yesterday's infrastructure remains reliable today. The central distinction is between a data-pipeline defect, a shift in case mix, a change in outcome relationships, a change in treatment or measurement, a subgroup failure, and a genuinely beneficial model update. The appropriate response may be repairing a connector, adjusting an intercept, narrowing scope, preserving the existing model, adopting a revised model, or reverting to an approved non-AI pathway.

Selected studies motivate separate assessment of calibration, discrimination, prospective infrastructure, subgroup performance, and stability under monitoring.[^hc-e570][^hc-e571][^hc-e572][^hc-e573][^hc-e574][^hc-e575][^hc-e576] They do not prove that automatic retraining prevents harm. This package complements [versioned capability](../versioned-capability/README.md), [multisource surveillance](../multisource-safety-surveillance/README.md), and [closed-loop handoffs](../closed-loop-handoffs/README.md).

## Research and operational artifacts

- [Primary evidence](EVIDENCE.md) and [structured claims](extraction.json)
- [Comparative protocol](PROTOCOL.md), [estimands](ESTIMANDS.md), [telemetry](TELEMETRY.md)
- [Change contract](CHANGE_CONTRACT.md), [release gates](RELEASE_GATES.md), [rollback](ROLLBACK.md)
- [Subgroup and reference audit](SUBGROUPS.md), [procurement](PROCUREMENT.md), [economic analysis](ECONOMICS.md)
- [Implementation roadmap](IMPLEMENTATION.md), [Swedish pilot worksheet](SWEDEN_PILOT.md), [field dictionary](FIELD_RECORD.md)
- [Failure cases and review](FALSIFICATION.md), [worked scenarios](SCENARIOS.md), [model](MODEL.md), [code](model.mjs), [tests](test_model.mjs), [results](summary.json)

The study compares the current approved pathway, structured change control, and enhanced subgroup-aware release management. It does not impose universal clinical thresholds. Local authority and independent evidence determine actual use.

## References

[^hc-e570]: Davis SE, Lasko TA, Chen G, Siew ED, Matheny ME. Calibration drift in regression and machine learning models for acute kidney injury. J Am Med Inform Assoc. 2017;24:1052–1061. https://doi.org/10.1093/jamia/ocx030 ; https://pubmed.ncbi.nlm.nih.gov/28379439/ [Source record E570](../../../evidence/SOURCES.md#e570).

[^hc-e571]: Davis SE, Greevy RA Jr, Lasko TA, Walsh CG, Matheny ME. Detection of calibration drift in clinical prediction models to inform model updating. J Biomed Inform. 2020;112:103611. https://doi.org/10.1016/j.jbi.2020.103611 ; https://pubmed.ncbi.nlm.nih.gov/33157313/ [Source record E571](../../../evidence/SOURCES.md#e571).

[^hc-e572]: Otles E, Oh J, Li B et al. Mind the Performance Gap: Examining Dataset Shift During Prospective Validation. Proceedings of Machine Learning Research. 2021;149:506–534. https://proceedings.mlr.press/v149/otles21a.html [Source record E572](../../../evidence/SOURCES.md#e572).

[^hc-e573]: Schinkel M, Boerman AW, Paranjape K, Wiersinga WJ, Nanayakkara PWB. Detecting changes in the performance of a clinical machine learning tool over time. EBioMedicine. 2023;97:104823. https://doi.org/10.1016/j.ebiom.2023.104823 ; https://pubmed.ncbi.nlm.nih.gov/37793210/ [Source record E573](../../../evidence/SOURCES.md#e573).

[^hc-e574]: Guo LL, Pfohl SR, Fries J et al. Systematic Review of Approaches to Preserve Machine Learning Performance in the Presence of Temporal Dataset Shift in Clinical Medicine. Appl Clin Inform. 2021;12:808–815. https://doi.org/10.1055/s-0041-1735184 ; https://pubmed.ncbi.nlm.nih.gov/34470057/ [Source record E574](../../../evidence/SOURCES.md#e574).

[^hc-e575]: Oakden-Rayner L, Dunnmon J, Carneiro G, Ré C. Hidden Stratification Causes Clinically Meaningful Failures in Machine Learning for Medical Imaging. Proc ACM Conf Health Inference Learn. 2020. https://pmc.ncbi.nlm.nih.gov/articles/PMC7665161/ ; https://pubmed.ncbi.nlm.nih.gov/33196064/ [Source record E575](../../../evidence/SOURCES.md#e575).

[^hc-e576]: Subasri V et al. Detecting and Remediating Harmful Data Shifts for the Responsible Deployment of Clinical AI Models. JAMA Netw Open. 2025;8:e2513685. https://doi.org/10.1001/jamanetworkopen.2025.13685 ; https://pubmed.ncbi.nlm.nih.gov/40465297/ [Source record E576](../../../evidence/SOURCES.md#e576).
