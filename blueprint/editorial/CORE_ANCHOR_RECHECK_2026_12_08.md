# Core evidence recheck: capability, patient outcomes and coverage

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.**

8 December 2026. Targeted source extraction and cross-edition editorial review, not independent appraisal, systematic review or final approval. Parent revision [6a1ed0621ef4](https://github.com/KAVentures/healthcare-2040/tree/6a1ed0621ef4ea063a06cd994804079c92cd9a00). Companion to [6 December recheck](ENDPOINT_RECHECK_2026_12_06.md) and [ACCESS full-text recheck](ACCESS_FULL_TEXT_RECHECK_2026_12_08.md).

## Verified scope

| Claim | Source access on 8 December | Main result | Interpretation |
|---|---|---|---|
| C006 | Direct PubMed abstract, figure captions and disclosures; publisher/PMC blocked | 102/4,693 vs 94/4,654; adjusted OR 0.77 (0.55–1.08) | No demonstrated primary superiority, not equivalence |
| C013 | Direct primary PMC HTML Methods, Results, Tables 1–2 and Discussion | +2 percentage points (−4 to +8); exploratory standalone +16 (2 to 30) | Controlled task not autonomous clinical care |
| C576 | Same full HTML, Table 3 | −82 seconds (−195 to 31) | No demonstrated time benefit; p-value disagreement |
| C046–C047 | Direct WHO 2025 report summary | 4.6 billion in 2023 not fully covered; 2.1 billion in 2022 financial hardship | Distinct indicators and reference years |

## Kenyan trial: adjustment, clustering and completeness

The trial randomized clinical officers, not all 16 facilities as clusters. The report enrolls 9,691 under 103 clinical officers (52 intervention, 51 control); 9,347 are represented in analyzed denominators, leaving 344 outside the displayed primary outcome counts. The figure caption identifies withdrawal, loss to follow-up and protocol deviations; the detailed flow still requires full-text verification. Crude observed proportions are about 2.17% versus 2.02% (derived), a difference of +0.15 percentage points, whereas the reported adjusted OR favors intervention numerically. These are different analyses; do not reverse the direction of the crude comparison or treat the adjusted odds ratio as a relative risk. Do not assign the unrepresented patients to either arm without actual allocation counts. No intervention-related serious adverse events were identified by the study; rare harm or general equivalence is not excluded. Two authors reported stock options in the provider and OpenAI provided in-kind support, with no reported study-analysis role.[^hc-e006]

## Diagnostic reasoning: test the combination

The 2024 trial randomized 25 physicians to each group; 244 cases were completed (125 assisted and 119 control). The primary adjusted rubric result is +2 points (95% CI −4 to +8; p=.60). The exploratory LLM-only result was based on three runs, with median score 92%, versus 74% in the conventional-resource arm, and model-estimated difference +16 points (2 to 30). These are not independent clinical-service trial arms. Time per case was estimated at −82 seconds (−195 to 31); the Results prose reports p=.20 while Table 3 reports p=.15. Keep the effect and interval, flag the p-value rather than choose one or infer a correction. Neither finding establishes equivalence or cost saving. Primary vignettes were curated and lack clinical information gathering, treatment and follow-through. The rubric, model prompts, clustering and supplements require independent appraisal.[^hc-e038]

## Global need

The 2025 WHO/World Bank report uses revised indicators. Its official online summary was reopened; 2023 service coverage and 2022 financial hardship refer to different concepts and potentially overlapping groups. Not fully covered is not the same as no healthcare access. Do not add the two figures or interpret them as a population eligible for an AI intervention.[^hc-e121][^hc-e155]

## Consequences for the central argument

- Establish efficacy separately for decision support, standalone task performance, and care delivery. A task benchmark cannot adjudicate a real-world clinical pathway.
- Preserve patient outcomes as primary when evaluating the effect of an assistance programme; do not substitute a favorable secondary metric after null results.
- Investigate an improved workflow, stronger receiving service or other non-AI comparator, not only a newer model.
- Treat global unmet need as a reason to design for access and affordability, not as a quantified addressable market or promised benefit.
- Before a verified publication candidate, obtain the full Kenyan trial report and participant flow, both protocols and supplements, current correction histories and independent appraisal; reconcile exact passages and all downstream recommendations.

## References

[^hc-e006]: Agweyu A, Mwaniki P, Menon V, et al. Generative AI-enabled clinical decision support system in primary care: a pragmatic, cluster-randomized trial. Nat Med. 2026;32(8):3032–3039. https://doi.org/10.1038/s41591-026-04503-6 ; https://pubmed.ncbi.nlm.nih.gov/42362867/ [Canonical E006](../../evidence/SOURCES.md#e006). Direct primary PubMed abstract, figures and competing-interest statement opened 2026-12-08; publisher and PMC HTML blocked. 103 clinician clusters, 16 facilities; 9,691 enrolled and 9,347 analyzed, with post-enrollment exclusions. Raw counts differ in direction from adjusted OR. No demonstrated superiority, equivalence or rare-event safety. Penda Health stock options disclosed by two authors; OpenAI supplied in-kind support, no reported role in trial analysis or publication.

[^hc-e038]: Goh E, et al. Large Language Model Influence on Diagnostic Reasoning: A Randomized Clinical Trial. JAMA Netw Open. 2024;7(10):e2440969. https://doi.org/10.1001/jamanetworkopen.2024.40969 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11519755/ ; https://pubmed.ncbi.nlm.nih.gov/39466245/ [Canonical E038](../../evidence/SOURCES.md#e038). Direct primary PMC HTML Methods, Results, Tables 1–3 and Discussion inspected 2026-12-08. 50 physicians, 244 completed cases, three standalone model runs; primary rubric, exploratory standalone comparison, not patient care. Time contrast −82 seconds (95% CI −195 to 31); prose p=.20, Table 3 p=.15. No inferred correction. Supplement, scoring and independence appraisal pending.

[^hc-e121]: World Health Organization and World Bank. Tracking universal health coverage: 2025 global monitoring report. 2025. https://www.who.int/publications/i/item/9789240117808 [Canonical E121](../../evidence/SOURCES.md#e121). Official online report summary inspected, not complete report appraisal.

[^hc-e155]: World Health Organization. Tracking Universal Health Coverage: 2025 Global monitoring report, online summary. https://www.who.int/teams/health-financing-and-economics/global-monitoring-report/2025 [Canonical E155](../../evidence/SOURCES.md#e155). Direct HTML opened 2026-12-08; same report as E121.
