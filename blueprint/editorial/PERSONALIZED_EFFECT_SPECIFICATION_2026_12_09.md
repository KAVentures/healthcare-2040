# Personalized outcome prediction and comparative treatment effects — decision specification

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.** 9 December 2026.

Proposed research and procurement specification, not a clinical guideline or validated prediction service.

## Evidence boundary

The 2020 PATH Statement distinguishes risk-based analyses of randomized trial evidence from treatment-effect models with treatment-by-covariate interactions. The 2025 scoping review describes 65 selected reports (162 trials), with 31 risk models and 41 effect models. Its authors judged 24 reports (37%) to identify credible and clinically important heterogeneity. The model counts may exceed the number of reports. The review cannot establish the fraction of all patients or trials with actionable heterogeneity, or the validity of any given clinical model. [^hc-e830][^hc-e831]

Source retrieval: indexed final journal and PubMed abstracts, indexed primary PMC excerpts and BMJ TARGET publisher summary checked 9 December. Direct PMC opening challenged. The related 2024 report is not counted as independent replication. Full-text, supplementary and independent methods appraisal remain pending.

## Four distinct outputs

| Output | Target quantity | Minimum scientific question |
|---|---|---|
| Prognosis | Probability of a defined outcome in a specified population under a defined care context | Is the prediction calibrated for the intended context? |
| Comparative benefit | Contrast of expected potential outcomes under specified alternatives | Can the treatment contrast be identified, estimated and transported? |
| Individual preference | The person's expressed priorities, burdens, acceptable trade-offs and goals | Did the person understand the options and have an accessible, voluntary discussion? |
| Decision and delivery | Qualified clinical decision and execution with a responsible service | Were eligibility, authority, actual access and follow-up verified? |

Observed prognosis is not necessarily a causal contrast. Randomized evidence may support conditional average treatment effects under appropriate analysis; the counterfactual outcomes of a single person are not jointly observable. Observational emulation requires explicit treatment strategies, eligibility, time zero, outcome, causal contrast, identifying assumptions, analysis and sensitivity. TARGET is reporting guidance, not evidence that an emulation has eliminated bias. [^hc-e314]

## Worked examples — entirely hypothetical

Suppose a valid randomized estimate of a risk ratio of 0.8 is transportable across two baseline-risk strata with 10% and 40% outcome risks under the specified comparison strategy. Under the assumed constant relative effect, predicted risks under the alternative would be 8% and 32%, absolute reductions 2 and 8 percentage points respectively. These are arithmetic consequences of assumptions, not clinical estimates. The constant relative effect may not hold; competing events, treatment-specific harms, uncertainty and effect modification must be assessed separately.

Suppose two patient subgroups have predicted treated risks of 8% and 32%. Those quantities alone cannot determine treatment benefit: without corresponding expected risks under a specified alternative, a comparison is unidentified. Nor does an observed difference in risks among treated and untreated individuals establish causality when assignment depends on prognosis.

## Proposed procurement data contract

Record a versioned decision ID, eligibility and setting, intervention and alternative including actual service availability, outcome definition and horizon, estimand, source and model identifiers, development and validation cohorts, treatment-effect identification assumptions, missing-input behavior, uncertainty, calibration and external transport evidence, harm endpoints, conflicts, and qualified owner. Explicitly label whether the result is prognostic, comparative, hypothetical, unsupported or unavailable. Separate suggested action from clinical authorization, patient agreement, and completion. Do not silently fill missing values or substitute an unvalidated population.

## Comparative pilot

Use the existing four-arm informed-choice design: adequate ordinary care, validated conventional aid, structured preference elicitation, then separately validated prediction/explanation. Compare prediction and explanation only when the intended estimate is scientifically justified. Where decision quality is the primary outcome, record clinical harms, treatment access, downstream outcomes and burden separately; do not attribute all intervention effects to AI or to the model. Include eligible nonusers and assess missingness. Independent methods and clinical reviewers should inspect prespecified analyses, overfitting, validation and uncertainty, transportability, adverse effects, patient comprehension, and whether the model altered choices in an informed and clinically appropriate way.

## Failure tests

- A prognostic model is relabeled as comparative benefit: reject the label; require a causal contrast.
- An intervention and comparator have different outcome horizons: withhold the numerical comparison until reconciled.
- A new population lacks validation: mark applicability unknown; retain ordinary support and access.
- A high-risk estimate prompts an automatic treatment decision: prevent unauthorized action.
- A treatment effect is inferred from observational uptake without an identification strategy: reject causal wording.
- A patient changes their priorities or asks for more time: preserve the revision and clinically appropriate alternatives.
- A model update changes risk without changing the source record: retain both versions and obtain qualified review.
- A supplier provides only discrimination metrics: require evaluation matched to the decision, including calibration and comparative validity where relevant.
- A positive decision-quality score is interpreted as improved survival: preserve the measured endpoint and investigate downstream outcomes separately.
- A person cannot access the chosen option: record unmet need and receiving capacity instead of labeling the decision completed.

No test is represented as clinically executed. The proposal extends the [informed-choice companion](../../research/evidence-reviews/2026-informed-choice-and-ai-decision-support.md) and must be adapted to local clinical, legal and ethical requirements.

## References

[^hc-e830]: Kent DM, Paulus JK, van Klaveren D, et al. The Predictive Approaches to Treatment effect Heterogeneity (PATH) Statement. Ann Intern Med. 2020;172(1):35–45. https://doi.org/10.7326/M18-3667 ; https://pubmed.ncbi.nlm.nih.gov/31711134/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC7531587/ [Source record E830](../../evidence/SOURCES.md#e830).

[^hc-e831]: Selby JV, et al. Predictive Modeling of Heterogeneous Treatment Effects in RCTs: A Scoping Review. JAMA Netw Open. 2025;8(7):e2522390. https://doi.org/10.1001/jamanetworkopen.2025.22390 ; https://pubmed.ncbi.nlm.nih.gov/40694348/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12284745/ [Source record E831](../../evidence/SOURCES.md#e831).

[^hc-e314]: Transparent reporting of observational studies emulating a target trial: the TARGET Statement. BMJ. 2025;390:e087179. https://doi.org/10.1136/bmj-2025-087179 ; https://pubmed.ncbi.nlm.nih.gov/40903028/ [Source record E314](../../evidence/SOURCES.md#e314).
