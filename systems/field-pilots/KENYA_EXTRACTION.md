# E006 focused full-text extraction: Kenyan pragmatic cluster trial

3 December 2026. The primary PMC HTML was retrieved after publisher and PubMed direct-access failures. This is a targeted extraction of the published report, not independent reproduction, a full risk-of-bias appraisal, or a new study. Existing canonical source E006 is retained. [^e006]

## Reported estimates and population

| Item | Reported value | Location |
|---|---|---|
| Unit of randomization | Clinical officer | Methods |
| Sites and clusters | 16 facilities; 103 clinicians, 52 intervention, 51 control | Results |
| Recruitment | 22 April–16 July 2025 | Results |
| Screened | 17,626 | Results |
| Initial eligible encounters | 9,702 | Results |
| Analyzed primary outcome | 9,347 | Results, Table 2 |
| Control failures | 94 / 4,654 | Table 2 |
| Intervention failures | 102 / 4,693 | Table 2 |
| Primary adjusted OR | 0.77 (95% CI 0.55–1.08; P=0.13) | Table 2 |
| Additional adjustment | 0.72 (95% CI 0.50–1.03; P=0.07) | Table 2 |
| Bayesian marginal risk difference | −0.005 (95% credible interval −0.013 to 0.001) | Primary outcome |
| Documentation review | 2,000 encounters | Secondary outcomes |
| Appropriate diagnosis documentation | aOR 1.74 (95% CI 1.28–2.36) | Secondary outcomes |
| Appropriate treatment-plan documentation | aOR 1.71 (95% CI 1.25–2.34) | Secondary outcomes |
| Red-alert output review | 1,000 selected outputs; 31 rated somewhat unsafe/inappropriate, 11 unsafe/inappropriate | Clinical safety |
| LLM token cost | US$0.04 per intervention encounter, as reported | Results |

The primary endpoint was expert-adjudicated treatment failure within 14 days. The report did not establish superiority on this endpoint. Secondary documentation findings are distinct from patient outcomes; the selected red-alert denominator is not all model outputs. The investigators retained clinician decision authority. Serious harms were too uncommon to establish safety equivalence. The study targeted a 50% relative reduction, so modest effects may remain uncertain. Token cost excludes complete service costs. [^e006]

## Denominator reconciliation and reviewer questions

The Results describe exclusions after the initial eligible encounters:

| Reported exclusion | Intervention | Control | Total |
|---|---:|---:|---:|
| Withdrawal | 4 | 7 | 11 |
| Loss to follow-up | 61 | 29 | 90 |
| Potential allocation or exposure misclassification | 130 | 124 | 254 |
| Total | 195 | 160 | 355 |

The published abstract's 9,691 and Results' 9,702 differ by the 11 withdrawals. The Results and Methods descriptions of ITT handling warrant independent reconciliation: the Results describe excluding 254 potentially misclassified encounters, while the Methods state that deviations were retained for ITT but excluded for per-protocol. Do not silently resolve this wording difference; inspect the protocol, participant flow, analysis data and code before final appraisal. [^e006]

## Derived arithmetic (not the published adjusted effect)

From the analyzed counts, the crude risks are 2.173% versus 2.020%; intervention minus control is 0.154 percentage points. The crude difference and adjusted OR have opposite signs. Do not substitute the crude difference for the clustered model.

As a deliberately conservative sensitivity illustration, suppose the published arm-specific exclusion counts can be attached to the respective initial arm denominators. This reconstructs 4888 and 4814 encounters, summing to 9,702. If every excluded outcome is unknown, and every included label is correct, the logical risk intervals are:

| Arm | Reconstructed denominator | Unknown | Logical range |
|---|---:|---:|---|
| Intervention | 4888 | 195 | 2.087% to 6.076% |
| Control | 4814 | 160 | 1.953% to 5.276% |

The crude risk-difference range is -3.190 to 4.123 percentage points. This calculation is conditional on the reconstructed arm assignment; potential misclassification and withdrawals limit that assumption. It is not a recommended analysis, causal estimate, confidence interval, adjustment for clustering or a claim that the exclusions are all outcomes missing in the same statistical sense. The broad range demonstrates why provenance of exclusions matters.

## Design implications for Healthcare 2040

- Preserve the original source cohort, assigned and actual exposure, reasons for exclusion and follow-up attempts as separate data.
- Independently assess clinical outcomes, intermediate documentation, selected safety challenges and economic outcomes; never aggregate them into a single efficacy score.
- Preserve the difference between crude and adjusted contrasts and between frequent process errors and rare patient harms.
- Measure oversight, staffing, integration, recovery, patient access and physical service costs rather than treating token cost as total cost.
- Treat the result as specific to the studied workflow and population. It does not validate or invalidate the proposed German, Singaporean, Japanese, Indian or rural coordination pilots.
- Retrieve the protocol, supplements, analysis code/data and corrections for an independent appraisal before publication; no reviewer sign-off or independent replication is claimed.

## Reference

[^e006]: Agweyu et al. Generative AI-enabled clinical decision support system in primary care: a pragmatic, cluster-randomized trial. Nature Medicine 32, 3032–3039 (2026). https://doi.org/10.1038/s41591-026-04503-6 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13472850/ ; https://pubmed.ncbi.nlm.nih.gov/42362867/ [E006](../../evidence/SOURCES.md#e006). Primary HTML, Results, Table 2, Methods and Discussion; inspected 3 December 2026.
