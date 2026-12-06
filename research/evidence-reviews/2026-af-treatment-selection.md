# Atrial fibrillation: decision-support evidence, treatment eligibility and endpoint integrity

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Targeted extraction, methodological critique and research proposal. Not a systematic review, formal GRADE appraisal, guideline or recommendation for any individual. All C438–C444 have independent appraisal pending.

## Search and inclusion

Targeted web-indexed searches: “randomized trial electronic clinical decision support anticoagulation atrial fibrillation”; “clinical decision support anticoagulation atrial fibrillation randomized systematic review”; “BRAIN-AF randomized clinical trial futility”; title and DOI correction searches for the three chosen reports. Direct primary PubMed/PMC access to CDS-AF; direct PMC HTML of Amin et al. and corrected Nature Medicine HTML plus PMC correction for BRAIN-AF. This purposive sample investigates process versus clinical outcomes and dynamic eligibility, not the overall treatment evidence. ARTESiA and NOAH-AFNET 6 were identified but primary direct access was blocked in this pass; they remain candidates for a dedicated synthesis and are not used to derive numerical claims here. No exhaustive database screening, pooled reanalysis, supplement verification or independent appraisal.

## Extraction matrix

| Claim | Observation | Boundary |
|---|---|---|
| C438 | 43 Swedish clinics; adherence 73.0% vs 71.2%; adjusted effect 0.016 (0.003–0.028).[^hc-e751] | Historical process measure and dynamic patient denominators; no AI effect. |
| C439 | Secondary thromboembolic events 49 vs 47/1,000 (P=.64); significant bleeding 12 vs 16/1,000 (P=.04).[^hc-e751] | Secondary outcomes; verify clustering, definitions, ascertainment and multiplicity; not equivalence. |
| C440 | Review Results RR 1.06 (0.98–1.14) for prescription; Table 3 RR 1.04 (0.96–1.12).[^hc-e752] | Unresolved discrepancy, both intervals cross one. |
| C441 | Review reports secondary embolic-event RR 0.11 (0.01–0.83); Table 3 grades evidence very low and lists eight vs zero events.[^hc-e752] | Do not promote clinical benefit without primary-study extraction reconciliation. |
| C442 | BRAIN-AF primary HR 1.10 (0.86–1.40), 130/610 vs 126/623, futility stop.[^hc-e753][^hc-e754] | Selected low-risk AF; medication trial, not AI; interval-censored composite. |
| C443 | 234/256 primary events were cognitive decline; safety analysis reported two vs five major bleeds.[^hc-e753][^hc-e754] | Sparse events and distinct analysis populations; no safety equivalence. |
| C444 | New clinical indication during follow-up in 75/611 vs 78/624.[^hc-e753][^hc-e754] | Descriptive within trial, not intervention efficacy. |

## Source-integrity investigation

### CDS-AF

The 2018 trial randomized clinics, not individuals. Baseline groups were 7,370 and 6,009 patients with AF; final groups were 8,292 and 6,508. The adjusted treatment-effect estimate is not necessarily the simple difference between displayed percentages. Preserve the final denominator and clinic-level adjustment. Secondary clinical rates refer to patients with AF, not merely those who received a prescription. The investigators disclosed no competing interests. This historical intervention should not be used as current guidance, and transportability to other services with differing baseline adherence remains uncertain.[^hc-e751]

### Review: two discrepancies warrant explicit independent resolution

The 2024 review includes CDS-AF, so its pooled result is not independent replication. The primary prescription estimate differs between abstract/Results and Table 3. The Results indicate substantial heterogeneity (I² 87%); Table 3 assigns very low certainty. Both estimates have intervals spanning one. Do not select the larger estimate, average the two estimates or silently overwrite either. Retrieve the protocol, forest plot, extraction sheets and model specifications, check cluster-trial treatment, and request a correction or clarification through the appropriate scientific process if necessary.[^hc-e752]

A further issue is that the secondary embolic outcome table lists eight total usual-care events and none in CDS across three trials with 16,056 participants, while CDS-AF itself reports much larger nonzero incidence rates in both arms. Different endpoint definitions, time windows, eligible subsets, or transcription could explain the discrepancy; no particular explanation is established. Review the primary event tables and source-to-pool eligibility before trusting the pooled clinical estimate. The apparent statistical significance cannot overcome uncertain event provenance. The source record explicitly keeps this claim out of recommendations.[^hc-e751][^hc-e752]

### BRAIN-AF

The report describes 1,238 enrolled and three exclusions before the final randomized population of 1,235; primary evaluable denominators sum to 1,233. The trial stopped at 256 of 410 planned primary events under a predefined futility rule. The outcome combines a cognitive score change with stroke or specified TIA; 234 of the 256 events were cognitive changes. Separate efficacy from safety populations, and do not infer that the drug reduced bleeding because the rare-event count was lower. The study involved adults aged 30–60 with a low baseline thromboembolic risk and no established indication at entry; clinical eligibility changed for some during follow-up.[^hc-e753] Its February 2026 correction addresses duplicate investigator names in the authorship lists, not an outcome change.[^hc-e754]

## Research implications

A proposed AI-enabled service should optimize appropriately adjudicated decisions rather than volume. Define false treatment, missed treatment, justified non-treatment, deferral, unavailable care and clinical uncertainty separately. Protect patient choice. Test conventional support as an active comparator, then the incremental AI effect. Preserve reassessment responsibility and the original source evidence. See [implementation and evaluation framework](../../implementation/workforce/AF_TREATMENT_SELECTION.md).

## Additional evidence checkpoint: device-detected AF

The ARTESiA primary report (4,012 participants) compared apixaban with aspirin in selected patients with device-detected subclinical AF. Stroke or systemic embolism rates were 0.78 versus 1.24 per 100 patient-years (HR 0.63, 95% CI 0.45–0.88) in the intention-to-treat population. Major bleeding rates were 1.71 versus 0.94 per 100 patient-years (HR 1.80, 95% CI 1.26–2.57) in the on-treatment population.[^hc-e755] These rates have different analysis populations; subtracting them to produce a single net benefit or a common-horizon number needed to treat would be misleading.

A study-level synthesis of ARTESiA and NOAH-AFNET 6 (6,548 participants) reported ischemic stroke RR 0.68 (0.50–0.92), major bleeding RR 1.62 (1.05–2.50), and all-cause mortality RR 1.08 (0.96–1.21). All synthesis authors were investigators in one or both trials. The synthesis is not independent replication of either trial.[^hc-e757] These are drug comparisons, not evidence that an AI detection or decision-support intervention improves outcomes. NOAH indexed primary extraction and canonical registration are now completed below; full methods appraisal and exhaustive correction checks remain outstanding.

### Proposed implementation extension

Require separate evaluation of signal verification, appropriate clinical assessment, shared decisions, actual treatment exposure and adjudicated benefit and harm. Compare AI against a staffed conventional service with equivalent access to diagnostic confirmation. Preserve competing events, follow-up, treatment switching, missing outcome ascertainment and differences between intention-to-treat and on-treatment estimands. Do not combine dissimilar event counts into a single utility without prespecified patient-informed weights and sensitivity analysis.

For procurement, require the supplier to demonstrate that improved detection does not merely shift unreviewed obligations into another queue. For clinical teams, retain the original signal, documented eligibility and qualified decision, including appropriate non-treatment. For patients, explain uncertainty and trade-offs in accessible language and preserve the ability to reconsider decisions. These are proposed service requirements, not validated clinical guidance.


## Registered device-detected AF evidence

The earlier source-limited checkpoint is now linked to E755–E757 and C445–C451. ARTESiA's randomized efficacy rate and on-treatment bleeding rate require distinct denominators.[^hc-e755] The NOAH-AFNET 6 primary efficacy and safety composites differ, and the trial stopped early.[^hc-e756] The two-trial synthesis reports stroke and major bleeding in opposite directions and no demonstrated mortality reduction.[^hc-e757] The synthesis adds no new participants. Primary NOAH indexed excerpts rather than directly retrieved full text were checked; the meta-analysis bibliographic identity was reconciled against the institutional abstract, while the discrepant PMID remains excluded. No clinical guidance or AI efficacy inference follows.

## References

[^hc-e751]: Karlsson LO, Nilsson S, Bång M, Nilsson L, Charitakis E, Janzon M. A clinical decision support tool for improving adherence to guidelines on anticoagulant therapy in patients with atrial fibrillation at risk of stroke: A cluster-randomized trial in a Swedish primary care setting (the CDS-AF study). PLoS Med. 2018;15(3):e1002528. https://doi.org/10.1371/journal.pmed.1002528 ; https://pubmed.ncbi.nlm.nih.gov/29534063/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC5849292/ [Canonical E751](../../evidence/SOURCES.md#e751). Direct PubMed metadata, abstract, disclosures and primary PMC HTML inspected 2026-12-06. Cluster randomized in 43 clinics in Östergötland, historical guideline-adherence process endpoint, changing patient counts, high baseline adherence. Secondary clinical events not a separately powered equivalence result. Included in E752. Independent appraisal pending.

[^hc-e752]: Amin AM, Ghaly R, Abuelazm MT, et al. Clinical decision support systems to optimize adherence to anticoagulant guidelines in patients with atrial fibrillation: a systematic review and meta-analysis of randomized controlled trials. Thromb J. 2024;22:45. https://doi.org/10.1186/s12959-024-00614-7 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11134712/ ; https://pubmed.ncbi.nlm.nih.gov/38807186/ [Canonical E752](../../evidence/SOURCES.md#e752). Direct PMC primary review HTML, Methods, Results, GRADE Table 3 and discussion inspected 2026-12-06. Search through August 2023; includes E751, not independent replication. Results and Table 3 report inconsistent pooled prescription RR (1.06 versus 1.04), both intervals cross 1. Table also reports very low certainty for rare clinical events; cluster-adjustment and component data require reconciliation. No correction surfaced in targeted DOI/title search; not exhaustive. Independent appraisal pending.

[^hc-e753]: Rivard L, Khairy P, Talajic M, et al.; BRAIN-AF investigators. Anticoagulation to prevent ischemic stroke and neurocognitive impairment in atrial fibrillation: the BRAIN-AF randomized clinical trial. Nat Med. 2026;32:297–305. https://doi.org/10.1038/s41591-025-04101-y ; https://pubmed.ncbi.nlm.nih.gov/41501492/ [Canonical E753](../../evidence/SOURCES.md#e753). Direct corrected publisher HTML abstract, Results, primary and safety populations, early stopping and figures inspected 2026-12-06. 1,235 randomized after enrollment exclusions; selected age 30–60 and low baseline thromboembolic risk without established indication for thromboprophylaxis. Primary composite predominantly cognitive decline; interval-censored analysis. Few major bleeds, not safety equivalence. Publisher correction E754 is author-list only. Disclosed industry relationships; independent appraisal pending.

[^hc-e754]: Rivard L, Khairy P, Talajic M, et al. Publisher Correction: Anticoagulation to prevent ischemic stroke and neurocognitive impairment in atrial fibrillation: the BRAIN-AF randomized clinical trial. Nat Med. 2026;32(2):767. https://doi.org/10.1038/s41591-026-04245-5 ; https://pubmed.ncbi.nlm.nih.gov/41639380/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12920110/ [Canonical E754](../../evidence/SOURCES.md#e754). Direct PMC correction HTML, date and identity inspected 2026-12-06. Corrects duplicated investigator names across author and consortium lists; no numerical endpoint correction described. Same report E753, not a second efficacy study.

[^hc-e755]: Healey JS, Lopes RD, Granger CB, et al. Apixaban for Stroke Prevention in Subclinical Atrial Fibrillation. N Engl J Med. 2024;390(2):107–117. https://doi.org/10.1056/NEJMoa2310234 ; https://pubmed.ncbi.nlm.nih.gov/37952132/ [Canonical E755](../../evidence/SOURCES.md#e755). Primary PubMed metadata and abstract directly opened 2026-12-06. Efficacy intention-to-treat; safety on-treatment with post-discontinuation censoring. Full text and supplements not independently appraised. Trial-specific eligibility, comparator and switch rule.

[^hc-e756]: Kirchhof P, Toennis T, Goette A, et al. Anticoagulation with Edoxaban in Patients with Atrial High-Rate Episodes. N Engl J Med. 2023;389(13):1167–1179. https://doi.org/10.1056/NEJMoa2303062 ; https://pubmed.ncbi.nlm.nih.gov/37622677/ [Canonical E756](../../evidence/SOURCES.md#e756). Primary publisher and PubMed indexed text checked 2026-12-06; direct page retrieval blocked. Modified intention-to-treat denominator 2,536; primary efficacy and safety composites differ from ARTESiA; early stop for safety and informal futility assessment. Full text and supplements require independent appraisal.

[^hc-e757]: McIntyre WF, Benz AP, Becher N, et al. Direct Oral Anticoagulants for Stroke Prevention in Patients With Device-Detected Atrial Fibrillation: A Study-Level Meta-Analysis of the NOAH-AFNET 6 and ARTESiA Trials. Circulation. 2024;149(13):981–988. https://doi.org/10.1161/CIRCULATIONAHA.123.067512 ; https://experts.mcmaster.ca/scholarly-works/3309118 [Canonical E757](../../evidence/SOURCES.md#e757). Direct McMaster institutional bibliographic record and reproduced abstract checked 2026-12-06; publisher-indexed DOI corroboration. A search snippet associates PMID 37952187 with different pagination and DOI (067919); do not attach it pending identifier reconciliation. Includes E755/E756 only, not additional participants; author GRADE ratings not independent project appraisal. Full text and disclosure review outstanding.
