# Cardiovascular screening: constituent trials, ascertainment and patient outcomes

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.** 9 December 2026.

Targeted AI-assisted primary source audit and proposed implementation design. Not a systematic review, independent appraisal or clinical recommendation.

## Retrieval and identity

Direct publisher abstract for E716, full HTML Results/Methods/Discussion for E836 and E837, and indexed E717 review abstract and Table 1/Results were checked. E716 full article was subscription-restricted, review and primary PMC direct reopening failed, and original supplements were not independently appraised. The three primary trials are constituents of E717, not independent evidence in addition to that review.

| Trial | Population and intervention | Diagnostic outcome | Patient and resource outcomes |
|---|---|---|---|
| E716, EAGLE, 2021 | 120 clinical teams, 22,641 adults; cluster allocation, AI result access | New low EF by day 90: 2.1% vs 1.6% | Overall echo 19.2% vs 18.2%; positive-AI subset 49.6% vs 38.1% |
| E836, Taiwan, 2025 | 13,631 noncardiology inpatients; patient allocation | Day-30 new low EF 1.5% vs 1.1%; HR 1.50 (95% CI 1.11–2.03) | Echo HR 1.00 (0.92–1.09); mortality HR 1.00 (0.84–1.17); post hoc high-risk consultation 29.3% vs 23.5% |
| E837, Nigeria, 2024 | 1,232 randomized; 1,195 baseline-assessed mITT; combined digital stethoscope/12-lead ECG and intervention-only baseline echo | Digital-stethoscope endpoint 24/587 vs 12/608; OR 2.12 (1.05–4.27). US FDA-cleared 12-lead endpoint 20/587 vs 12/608; OR 1.75 (0.85–3.62) | Exploratory all-cause mortality 12/587 vs 3/608; HR 4.20 (1.18–14.87) |

[^hc-e716][^hc-e836][^hc-e837]

The three settings, device configurations, ascertainment protocols, time windows and effect measures differ. Do not pool the displayed HRs, ORs and proportions as though they were identical. E836 NCT05117970 differs from E187/E718 NCT05118035; do not assume these share a trial or independently establish replication without checking possible participant overlap.

## E717 review denominator audit

The review reports 37,467: 22,641 + 13,631 + 1,195 = 37,467. Using the three reported randomized counts instead gives 22,641 + 13,631 + 1,232 = 37,504, a difference of 37 Nigerian participants who did not complete baseline. This explains the specific reported total but does not independently reconstruct the outcome-specific denominator, effective sample size or pooled effect. The indexed review says EAGLE's clustering adjustment reduces its effective sample size to 12,216. Effective sample sizes are not participant counts. [^hc-e717]

The reported Results RR 1.36 (95% CI 1.12–1.64) is not a mortality effect. The previously documented pooled-estimate and GRADE narrative/table inconsistencies remain open. No reanalysis, correction or independent GRADE assessment is claimed.

## Safety evidence: do not infer either causation or reassurance

In the Nigerian trial, only 15 all-cause deaths were reported; cardiovascular mortality was five versus three, HR 1.75 (95% CI 0.42–7.33). The authors propose differential contact and death ascertainment as possible explanations for the all-cause mortality imbalance. Six deaths were ascertained from medical records and nine by contacting patients or relatives. Follow-up was limited. These considerations warrant independent investigation, not dismissal of the signal. The separate report of no serious adverse events related to study participation does not remove all-cause deaths from the outcome analysis. The trial's device-specific detection contrasts share groups; baseline echocardiography and follow-up differed, and the intervention was bundled. [^hc-e837]

Do not infer that the technology caused deaths, that the observed association is harmless, that all devices are equivalent, or that more detected disease automatically produces more benefit. Preserve all-cause mortality, cause-specific mortality, ascertainment, competing events, treatment received, accessibility and clinical burden separately.

## Proposed commissioning contract

Define the device, target condition, acquisition site, signal quality, eligible population, confirmation route and time horizon. Compare existing care, strengthened ordinary access and confirmation, bounded AI added to that service, and a separately evaluated changed delivery model. Preserve clinically indicated testing regardless of an algorithmic result.

| Service requirement | Observable evidence | Failure route |
|---|---|---|
| Acquisition and applicability | Correct identity, valid signal, scope, version and explicit missingness | Ordinary qualified assessment |
| Detection | Time-stamped risk estimate and review owner | Abstain or escalate within local approved pathway |
| Confirmation | Actual qualified examination and result; distinguish referral from attendance | Funded receiving service and accessible fallback |
| Clinical response | Accountable assessment, indicated decision and actual treatment | Reconcile incomplete care, never auto-prescribe from a screen |
| Follow-up | Patient outcomes and adverse events through a common time horizon | Independent ascertainment and investigation |
| Change control | Device and model version, local scope, actual outcome monitoring | Restrict, pause or retire affected configuration |

Prespecify allocation, clinical scope, reference standards, unequal ascertainment, endpoint definitions, missingness and independent outcome assessment. For a screening study, record diagnosis, patient benefit and harms as separate outcomes. Compare role-specific echo and specialist capacity; a statistically nonsignificant overall utilization contrast is not a guarantee of workload equivalence. Evaluate missed disease in a suitable reference sample rather than assume untested patients are normal.

## Reproducible fictional capacity exercise

Suppose 1,000 eligible visits generate 100 positive signals; 70 are reviewed and 40 clinically appropriate confirmatory examinations are ordered. If 30 are completed, 10 ordered examinations remain outstanding and 30 positive signals have not been reviewed. These distinct groups must not be counted as completed care. If qualified review takes 10 minutes per reviewed signal and examination capacity is 30 minutes per completed examination, the observed workload is 700 review-minutes (11 hours 40 minutes) and 900 examination-minutes (15 hours). They are separate resources, not interchangeable savings. These assumptions are fictional; no clinical threshold or recommendation follows.

## Proposed review and acceptance tests

1. Invalid or missing signal: preserve uncertainty rather than classify as normal.
2. Positive signal with no receiving capacity: retain an accountable open obligation.
3. Negative signal but clinically indicated exam: maintain ordinary clinical authority.
4. Distinct models and devices: do not reuse evidence without scoped appraisal.
5. Higher detection but adverse outcome imbalance: escalate independent safety review.
6. Unequal follow-up contact: measure ascertainment differences and sensitivity.
7. Registry or report family disagreement: retain versions and verify trial identity.
8. Aggregate resource use unchanged while specialist demand rises: measure the actual constrained role.
9. Model update: preserve version and reassess the approved population.
10. Patient declines screening: accessible ordinary care remains.

These are proposed exercises, not performed clinical tests. Independent cardiology, obstetrics, methods, patient-experience and health-economics review remains outstanding.

## References

[^hc-e716]: Yao X, Rushlow DR, Inselman JW, et al. Artificial intelligence–enabled electrocardiograms for identification of patients with low ejection fraction: a pragmatic, randomized clinical trial. Nat Med. 2021;27:815–819. https://doi.org/10.1038/s41591-021-01335-4 ; https://pubmed.ncbi.nlm.nih.gov/33958795/ [Source record E716](../../evidence/SOURCES.md#e716).

[^hc-e717]: Ahmed AAO, Ahmed OAO, Ahmed RAO, et al. Artificial Intelligence-Enabled Electrocardiogram Screening for Detection of Low Ejection Fraction in Routine Care: A Systematic Review and Meta-Analysis of Randomized Controlled Trials. Ann Noninvasive Electrocardiol. 2026;31(6):e70248. https://doi.org/10.1111/anec.70248 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13716939/ [Source record E717](../../evidence/SOURCES.md#e717).

[^hc-e836]: Tsai DJ, Lin C, Liu WT, et al. Artificial intelligence-assisted diagnosis and prognostication in low ejection fraction using electrocardiograms in inpatient department: a pragmatic randomized controlled trial. BMC Med. 2025;23:342. https://doi.org/10.1186/s12916-025-04190-z ; https://pubmed.ncbi.nlm.nih.gov/40484925/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12147261/ [Source record E836](../../evidence/SOURCES.md#e836).

[^hc-e837]: Adedinsewo DA, et al. Artificial intelligence guided screening for cardiomyopathies in an obstetric population: a pragmatic randomized clinical trial. Nat Med. 2024;30:2897–2906. https://doi.org/10.1038/s41591-024-03243-9 ; https://pubmed.ncbi.nlm.nih.gov/39223284/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11485252/ [Source record E837](../../evidence/SOURCES.md#e837).
