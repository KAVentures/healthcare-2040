# Home dialysis evidence discovery: remote monitoring, outcomes and patient choice

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. **Discovery and source-appraisal intake, with a limited canonical extraction update.** Not a systematic review, independent appraisal or clinical recommendation. HD-D01 and HD-D02 have been registered as E749 and E750 and narrowly scoped abstract observations C433–C437, with proposed reviewer routing and structural release regeneration. HD-D03 and HD-D04 remain local discovery identifiers and must not be used as evidence in the manuscripts. The [evidence policy](../../EVIDENCE_POLICY.md) governs the distinction between extracted and independently reviewed findings.

## Search log and selection

Targeted web-indexed searches on 6 December 2026: “randomized controlled trial remote monitoring peritoneal dialysis hospitalization mortality remote patient monitoring cluster randomized dialysis 2024 2025 2026”; “randomized trial shared decision making dialysis modality decision aid kidney failure patient decision aid dialysis conservative care trial”; “peritoneal dialysis remote monitoring randomized trial 2025 hospitalization mortality automated peritoneal dialysis”. Selected a cluster-randomized trial, recent systematic review, recent retrospective cohort and a candidate randomized decision-support study. Purpose: identify the strongest comparison and counterevidence, not estimate a pooled effect. No exhaustive database search, duplicate screening, correction-search completeness or independent methods review is claimed.

| Candidate | Bibliographic identity verified | Retrieval and promotion blocker |
|---|---|---|
| HD-D01 → E749 | Paniagua et al., 2025, NDT; DOI and PubMed match | Direct PubMed abstract and disclosure inspected; full PMC access blocked. Inspect cluster-level results, primary endpoint hierarchy, competing risks, missingness and original protocol. |
| HD-D02 → E750 | Radimaher et al., 2026, Renal Failure; DOI, publication date, PubMed match | Direct PubMed abstract and figure descriptions inspected. Retrieve full review, study list, risk-of-bias tables and sensitivity models. |
| HD-D03 | Taiwanese nationwide APD cohort, PubMed 42447366, 2026 | Search-indexed primary abstract only; direct PubMed and PMC challenged. Verify full metadata, design, confounding and temporal comparison. |
| HD-D04 | VIDEO-KD trial, JAMA Internal Medicine, 2026 | Indexed primary title and abstract excerpts; direct publisher and PMC blocked. Verify full metadata and complete results before extracting. |

## Priority appraisal questions

**HD-D01:** The trial reports two composite primary outcomes and component outcomes. Reconcile the abstract's first-event composite language with the exact prespecified endpoints and the cluster-adjusted analysis. Establish direction of each effect, reference group, uncertainty, numbers of hospitals and participants, follow-up and handling of transfers/death. Review the disclosure of relationships with the equipment supplier and funding role. Do not summarize the title alone; mortality component, hospitalization time-to-first-event and recurrent event rates answer different questions.[^hc-e749]

**HD-D02:** The review separates randomized from nonrandomized studies and examines sensitivity to inclusion of the cluster trial. Reconstruct the rate-based versus time-to-event analyses, figure 3's inversion of the cluster hazard ratio, and the authors' certainty judgments. Check overlap with HD-D01; the trial and review cannot be counted as independent efficacy replications. Preserve estimates that are uncertain or compatible with benefit and harm; do not equate observational association with trial effect. Record the review's search cutoff and assess later cohort publications separately.[^hc-e750]

**HD-D03:** Compare the indexed design's earlier conventional APD cohort and later remotely monitored cohort. Assess changes over time in case mix, facilities, dialysis practice, secular trends, treatment selection and follow-up. Confirm whether reported adjusted associations remain after plausible sensitivity analyses. Nonconcurrent historical exposure groups are not randomized; no causal estimate is extracted here.[^hd-d03]

**HD-D04:** Distinguish documentation of advance care planning, knowledge, preferences, actual received treatment, goal concordance, quality of life and adverse consequences. Verify exclusions, comparator attention, missingness and measurement timing. Preserve the possibility that a decision aid helps deliberation without establishing effects on survival or actual treatment. Do not infer endorsement of any modality or substitute technology for a qualified discussion.[^hd-d04]

## Canonical abstract extraction checkpoint

| Claim | Preserved endpoint | Limitation |
|---|---|---|
| C433 | First primary composite: no reported difference in time to first event.[^hc-e749] | Not equivalence; full cluster analysis pending. |
| C434 | Second primary composite: earlier event in conventional APD, reported RMST contrast −0.86 months (P=.02).[^hc-e749] | Confirm exact horizon, clustering, competing events and multiplicity. |
| C435 | Secondary death component: 55 conventional versus 33 monitored; abstract sHR 1.69 (1.39–2.05).[^hc-e749] | Different estimand from primary composite. |
| C436 | Nonrandomized hospitalization IRR 0.73 (0.58–0.92); randomized evidence very uncertain.[^hc-e750] | Review authors' low certainty; overlapping E749 trial. |
| C437 | Randomized technique-failure OR 1.07 (0.37–3.08); nonrandomized transfer OR 0.69 (0.52–0.92).[^hc-e750] | Design strata and endpoint definitions matter; observational estimate dominated by one cohort. |

A targeted DOI/title correction search did not surface a correction to E749/E750; it is not exhaustive. Direct full texts remain unavailable in this pass. No independent appraisal, completed review or AI-specific treatment effect is claimed. Figure 3 of E750 explains that the E749 cluster-level time-to-first-admission estimate (conventional versus monitored HR 1.30, 95% CI 0.81–2.10) was inverted for sensitivity only; do not combine this with recurrent admission-rate estimates as though they are identical.[^hc-e750]

## Extraction template for promotion

For each source record: canonical ID allocation against current main, full citation, DOI/PMID, original publication and correction links, registered trial ID where relevant, source access status and exact locator, population, dates, intervention/version, comparator, unit of randomization or exposure selection, outcome definition and hierarchy, number analyzed versus assigned, follow-up, missing data and competing events, estimate and uncertainty, conflicts, overlap links, extracted/not assessed status, independent appraisal request.

For each claim: one outcome and comparison; preserve the distinction between observation and proposal; explicit numerator/denominator where supported, direction/reference group, time horizon and effect measure, limitations; assign a qualified primary reviewer and theme. Check existing source register for aliases before allocating IDs. Regenerate all release artifacts from the canonical graph; check all three manuscript footnotes and chapter routing. Do not mark the candidate promoted merely because a DOI resolves.

## Research question for the next implementation study

Does adding monitoring to an already adequately staffed, accessible home dialysis service improve patient-important outcomes without transferring unacceptable burdens? Does a separately evaluated AI component add benefit beyond that monitoring service? See [the proposed design](../../implementation/workforce/HOME_DIALYSIS_SERVICE_ASSURANCE.md), which distinguishes the registered source-limited observations from the proposed AI-specific evaluation. The service evaluation must retain death, transfer, missing telemetry, technology failures and people who decline monitoring, rather than evaluating only sustained users.

## References and candidate bibliography

[^hc-e749]: Paniagua R, Ramos A, Ávila M, et al. Remote monitoring of automated peritoneal dialysis reduces mortality, adverse events and hospitalizations: a cluster-randomized controlled trial. Nephrol Dial Transplant. 2025;40(3):588–597. https://doi.org/10.1093/ndt/gfae188 ; https://pubmed.ncbi.nlm.nih.gov/39165115/. [Canonical E749](../../evidence/SOURCES.md#e749); direct abstract/disclosure checked, full-text appraisal pending.
[^hc-e750]: Radimaher F, Ghafourifard M, Maghalian M. Digital health interventions for hospitalization, serum albumin, and peritonitis in patients undergoing peritoneal dialysis: a systematic review and meta-analysis. Ren Fail. 2026;48(1):2763887. Epub 24 November 2026. https://doi.org/10.1080/0886022X.2026.2763887 ; https://pubmed.ncbi.nlm.nih.gov/43074690/. [Canonical E750](../../evidence/SOURCES.md#e750); direct abstract and figure descriptions checked, independent appraisal pending.
[^hd-d03]: Remote Patient Monitoring-Enabled Automated Peritoneal Dialysis and Clinical Outcomes: A Nationwide Real-World Cohort Study from Taiwan. PubMed 42447366. https://pubmed.ncbi.nlm.nih.gov/42447366/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13549488/. Candidate HD-D03; indexed title and abstract checked, complete bibliographic identity and full text pending.
[^hd-d04]: Video Decision Support and Advance Care Planning in Older Adults With Advanced Kidney Disease: The VIDEO-KD Randomized Clinical Trial. JAMA Internal Medicine, 2026. https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/2855677 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13691914/. Candidate HD-D04; indexed primary title and excerpts checked, complete bibliographic identity and full text pending.
