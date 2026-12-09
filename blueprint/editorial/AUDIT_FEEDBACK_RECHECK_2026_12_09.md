# Audit and feedback: conventional comparator and version reconciliation

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.** 9 December 2026.

Targeted AI-assisted source recheck and original implementation proposal. Not a systematic review, independent appraisal or clinical authorization.

## Reproducible retrieval and evidence boundary

Searches: "audit and feedback effects professional practice CD000259.pub4 prescribing 6.1 2.2 to 4.5", "CD000259.pub5 prescribing 3.0 to 9.2", and "CD000259.pub5 correction". Indexed primary Cochrane publisher Results for both versions, and 2026 Table A and Summary of findings were available. Direct DOI opens failed. No full revision history, original study data, model code or supplementary appraisal was retrieved.

| Item | 2025 (E242) | 2026 (E525) |
|---|---|---|
| Overall review | 292 studies, 678 arms; 177 studies and 558 practice outcomes for main synthesis | Same reported counts and main result |
| Overall absolute effect | 6.2 percentage points (95% CI 4.1–8.2) | Same |
| Prescribing | Indexed Results prints 6.1, interval 2.2–4.5 (incompatible) | Indexed Results, Table A and Summary of findings: 6.1 percentage points (95% CI 3.0–9.2) |
| Prescribing denominator | Do not derive a separate estimate from historical inconsistent interval | 85 studies, 169 prescribing outcomes, 10,891 clusters; I² 99.5% for pooled RD |
| Interpretation | Historical version, retain discrepancy | Later version, internally consistent reported interval; not independent recalculation |

[^hc-e242][^hc-e525]

The median prescribing improvement in E525 is 2.0 percentage points (IQR −0.2 to 7.0), which is a different summary from the pooled estimated risk difference. The pooled prescribing effect is not a forecast for any clinic, and the two review versions must not be added as independent evidence. The review rates the prescribing evidence moderate; this project has not performed independent GRADE appraisal. Very high heterogeneity warrants explicit local uncertainty. [^hc-e525]

## Proposed commissioning decision

An AI-enabled learning system should compete against a service that is already capable of acting on evidence. Test whether the AI component improves decision quality, timeliness, implementation fidelity or outcomes beyond conventional feedback. A useful negative result is a conventional service that performs as well or better with less complexity.

| Configuration | Shared prerequisites | Distinct element |
|---|---|---|
| A: ordinary practice | Existing reporting, safety and clinical obligations | Baseline |
| B: strengthened conventional feedback | Protected review time, reliable denominator, responsible clinical owner and action plan | Structured feedback, human facilitation |
| C: B + bounded AI assistance | Same review capacity, governance, eligibility and intended action scope | Source-linked synthesis, draft feedback or prioritization |
| D: C + workflow change | Separate authorization, capacity and monitoring | Materially different delivery configuration; analyze separately |

A comparison of C with A alone cannot distinguish the contribution of the AI component from facilitation or resource changes. If a factorial design is feasible, predefine interactions and adequate cluster-level sample sizes.

## Proposed local protocol

Define eligible episodes before evaluating model output; enumerate exclusions and missing records. The accountable clinical owner and patient representatives select a clinically meaningful target, exclusions and balancing endpoints. Assess baseline rate and justified feasible improvement, not a generic target imported from the review. Register primary estimand, comparator, unit of randomization, time horizon and missingness plan; use blinded outcome adjudication where feasible. Evaluate underuse, overuse, exceptions, unintended treatment changes, patient access, equity, burden and independent clinical outcomes. Keep denominator definitions, source versions, dates and correction trails.

For cluster allocation, estimate sample size with methods appropriate to the design, intracluster correlation, baseline variation and attrition. Do not equate 10,891 clusters with a patient count. If secular changes or contamination cannot be managed, restrict causal conclusions. Distinguish process improvement from demonstrated health benefit.

## Example decision arithmetic (fictional)

Suppose 1,000 eligible episodes are observed and 700 meet a predefined desirable practice measure at baseline. If conventional improvement reaches 740 and the AI-assisted configuration reaches 755 on equivalent denominators, absolute differences are 4.0 points versus baseline for conventional improvement and 1.5 points for AI versus conventional. These figures are fictional, not evidence that either intervention works. Assignment, clustering, patient case mix, uncertainty, balancing outcomes and costs determine interpretation. If 15 additional appropriate actions require 30 minutes each of qualified review, incremental work is 7.5 hours; include that work rather than counting all model-produced feedback as free. A positive process contrast cannot override a serious safety signal.

## Proposed acceptance and failure tests

| Scenario | Expected observation |
|---|---|
| Wrong denominator or exclusion | Reject metric update pending accountable reconciliation |
| Source guidance changes | Versioned correction, trace affected feedback, reassess scope |
| Clinician disagrees | Independent review route and documented rationale |
| Feedback identifies possible overuse | No automatic denial of clinically indicated care |
| Feedback identifies possible underuse | Named receiving service and actual capacity |
| Patient not represented in data | Missingness visible; access alternatives maintained |
| Competing metrics | Prespecified outcome hierarchy and balancing measures |
| Dashboard viewed but no action | No completed-care claim |
| Workload exceeds capacity | Pause expansion and preserve ordinary care |
| Model output contains unsupported claim | Source verification and correction history |
| System fails | Existing reporting and safety processes continue |
| Negative incremental AI effect | Retain findings and consider conventional alternative |

These are proposed tabletop cases, not executed clinical tests.

## Responsibility and publication gates

Clinical service owner approves measure and action scope; independent evaluator assesses outcome and uncertainty; operational lead funds receiving work; procurement lead compares costs; patient representatives assess access and unintended harms. Neither the review nor a synthetic calculation grants permission to change individual care. Independent clinical and methods reviewers must inspect the full relevant sources, heterogeneity, target-specific outcome definition, version history and risk of bias before final publication.

## References

[^hc-e242]: Ivers N, et al. Audit and feedback: effects on professional practice. Cochrane Database Syst Rev. 2025;3:CD000259. https://doi.org/10.1002/14651858.CD000259.pub4 ; https://pubmed.ncbi.nlm.nih.gov/40130784/ [Source record E242](../../evidence/SOURCES.md#e242).

[^hc-e525]: Ivers N, et al. Audit and feedback: effects on professional practice. Cochrane Database Syst Rev. 2026;6:CD000259. https://doi.org/10.1002/14651858.CD000259.pub5 ; https://pubmed.ncbi.nlm.nih.gov/42325158/ [Source record E525](../../evidence/SOURCES.md#e525).
