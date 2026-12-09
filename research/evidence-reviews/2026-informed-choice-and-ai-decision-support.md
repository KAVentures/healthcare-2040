# Informed choice and AI-enabled decision support

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

5 December 2026. Targeted extraction and proposed implementation design. Not a systematic review, independent appraisal, clinical guideline or validated decision aid.

## Purpose and evidence method

The objective is to use increasingly capable medical intelligence to expand the patient's practical ability to understand and influence care, not to optimize the patient toward an institutional target. This is complementary to the [result access and responsibility programme](2026-result-access-and-responsibility.md).

Targeted web search, 5 December 2026: "Cochrane patient decision aids people facing health treatment screening decisions 2024 209 studies Stacey informed choice knowledge"; "AI generated patient decision aid shared decision making randomized trial patient decision aid generative AI clinical 2025 2026"; "randomized trial patient decision aid shared decision making emergency department chest pain choice 2016 BMJ Hess". Inclusion for this extraction: the current broad conventional aid review and a directly relevant randomized AI-enabled aid trial with available primary HTML. Not an exhaustive search, duplicate screening or formal GRADE reassessment. Recent communication trials were identified but are not treated as equivalent to decision-aid trials; no pooled estimate across these two sources.

## Evidence and counterweights

| Claim | Evidence | Constraint |
|---|---|---|
| C297 | Cochrane 2024: 209 RCTs, 107,698 participants; informed values-congruent choice RR 1.75 (95% CI 1.44–2.13), 21 studies, 9,377 participants; knowledge MD 11.90/100 (10.60–13.19), 107 studies, 25,492 participants | Review-author moderate/high certainty for these distinct endpoints; variable usual care; search ends March 2022; no evidence here of a generative AI increment |
| C298 | Encounter use: mean duration increase 1.50 min (0.79–2.20); preconsultation use: mean change −2.97 min (−7.84 to 1.90) | Separate subsets; not a direct timing comparison; no total-cost claim |
| C299 | Knee OA trial: analytic groups 101 vs 100; mean primary K-DQI 84.4 vs 71.4 (P=.0011) | Education-plus-preferences-plus-predictions vs education only; no isolated AI effect or equivalence claim |

[^hc-e641][^hc-e642]

The Cochrane review reports methodological reporting limitations and 34 studies with at least one high-risk-of-bias item. It identifies further work on adherence and downstream resource use. Review authors' certainty judgments are not project-specific independent appraisal. The orthopedic trial was single-center, unblinded, excluded 21 participants after randomization and did not adjust for multiple comparisons. Its authors disclose an institutional royalty agreement and note the absence of formal peer-reviewed original model-development and validation publication. The larger intervention package may account for the difference; independent replication and disaggregation are necessary. Do not equate satisfaction, decisional confidence, outcome prediction and treatment effectiveness.

## A modular service proposal

| Layer | Responsibility | Required separation |
|---|---|---|
| Clinical eligibility | Responsible clinician or separately validated authorized pathway | Exclude medically inappropriate alternatives; urgent care is not delayed for decision coaching |
| Evidence content | Independent clinical editorial group with patient partners | Comparable benefits, harms, time horizon, applicability and source dates; versioned corrections |
| Prediction | Authorized calibrated model with defined intended use | Prognosis vs comparative causal benefit; uncertainty, out-of-domain rejection and missing-data behavior |
| Preference elicitation | Patient, with accessible support | Separate stated preference from inferred values; allow revisions and non-digital participation |
| Shared decision | Patient and responsible clinician within applicable authority | No consent inferred from engagement; no hidden financial ranking |
| Execution and follow-up | Named clinical service | Record plan, availability, accepted referrals, unresolved work and escalation |

The risk model must not be a language model inventing probabilities. When a validated causal comparison is unavailable, state that personalized differences between options are unknown. Store source identifiers, intervention definition, population and horizon with every displayed estimate. When values are incomplete, avoid filling them from demographic proxies. Explanations must preserve option symmetry: compare like endpoints, denominators and time horizons, and allow questions and corrections.

## Proposed local pilot

Choose a bounded, preference-sensitive clinical pathway with adequate access to all reasonable options. Exclude time-critical decisions from this initial research, maintain ordinary clinical escalation and document local legal requirements and device classification before deployment. Patient partners define the presentation, questions and outcomes; the institution retains responsibility for consent and clinical care.

Compare four arms where feasible: (A) staffed usual shared decision-making, (B) validated conventional aid, (C) B plus structured preference elicitation, (D) C plus a separately validated personalized prediction and explanation layer. Hold access to clinicians, options and follow-up constant. An alternative factorial design could isolate two components; justify interactions, sample size and feasibility rather than assuming a four-arm study is always best. If ordinary care is unsafe, repair it first.

Randomization unit should reflect contamination (patient-level with isolated delivery; clinician or service cluster if training changes practice). Prespecify primary endpoint and estimand; use validated decision-specific knowledge and values-congruence instruments, assess missingness and outcome ascertainment, and independently adjudicate serious safety concerns. Record eligibility, invitation, actual use, decline, missing outcome and care completion. Report intention-to-treat estimates, absolute differences, intervals and clustering assumptions. Do not label nonsignificant differences equivalent.

Measure decision regret, treatment-specific outcomes, waiting for the chosen option, errors in individual estimates, understanding of uncertainty, accessibility, inappropriate steering, clinician time, interpreter time, patient time, and total pathway expenditure. Examine whether groups with low digital access receive the same opportunity. The goal is informed and medically appropriate choices, not maximizing adherence to a system recommendation.

## Governance, economics and international adaptation

A public purchaser should require portable option content, declared conflicts, independent calibration evidence, accessible human alternatives and audit rights. Vendors must not use a commission or procedure-volume target to rank options. Disclose clinically unavailable alternatives transparently, then address capacity separately. Do not offer a theoretical choice without explaining actual waiting times and travel or cost constraints.

A proposed cost ledger separates content maintenance, model evaluation, local integration, consultation time, interpretation, patient time, treatment costs and downstream care. Calculate incremental cost per additional informed choice only for comparable denominators and positive incremental decision quality; report health outcomes independently. Do not assume consultation-time savings from conventional studies or monetize avoided procedures without appropriateness and patient-outcome evidence.

In tax-funded systems, protect access to reasonable options from throughput targets. In multipayer arrangements, require disclosure of patient charges and coverage constraints without allowing them to masquerade as clinical recommendations. In resource-constrained systems, use accessible low-bandwidth or printed decision support with referral arrangements. These are adaptable design proposals, not legal statements or claims of country-specific validation.

## Stop, correct and resume

Prespecify local safety stopping criteria for materially misleading option descriptions, fabricated probabilities, unrecognized urgent needs, systematic steering, denied alternative routes, unconsented use of personal data, and unexplained subgroup degradation. Preserve the authoritative record, disable the unsafe layer, inform affected services, review whether patients need corrected communication, and test the revised version before resuming. Maintain the conventional decision support and clinical route during downtime.

## Comparative-effect specification

The [prediction and treatment-effect specification](../../blueprint/editorial/PERSONALIZED_EFFECT_SPECIFICATION_2026_12_09.md) extends the proposed prediction layer with explicit estimands, comparator, validation requirements and failure tests. It separates prognosis from causal benefit and independently reviewed decisions. See C592–C593; neither the PATH methods statement nor the selected scoping review validates a particular clinical model. [^hc-e830][^hc-e831]

## Open research questions

Does personalization add benefit beyond a well-designed conventional aid and preference elicitation? How does it affect clinically appropriate treatment uptake, health and resource use? Can independently validated estimates remain calibrated under a different case mix and service capacity? Does giving people time before consultation improve decision quality and reduce rework without shifting unpaid work onto patients? How can the service support people who want to delegate decisions while preserving voluntary choice? These remain hypotheses.

## References

[^hc-e641]: Stacey D, Lewis KB, Smith M, et al. Decision aids for people facing health treatment or screening decisions. Cochrane Database Syst Rev. 2024;1:CD001431. https://doi.org/10.1002/14651858.CD001431.pub6 ; https://www.cochrane.org/evidence/CD001431_patient-decision-aids-help-people-who-are-facing-decisions-about-health-treatment-or-screening [Source record E641](../../evidence/SOURCES.md#e641).

[^hc-e642]: Jayakumar P, Rathouz PJ, Lin E, Trutner Z, Uhler LM, Andrawis J, Koenig KM, Tsevat J, Bozic KJ. Shared decision making using digital twins in knee osteoarthritis care: a randomized clinical trial of an AI-enabled decision aid versus education alone on decision quality, physical function, and user experience. EClinicalMedicine. 2025;89:103545. https://doi.org/10.1016/j.eclinm.2025.103545 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12528923/ [Source record E642](../../evidence/SOURCES.md#e642).

[^hc-e830]: Kent DM, Paulus JK, van Klaveren D, et al. The Predictive Approaches to Treatment effect Heterogeneity (PATH) Statement. Ann Intern Med. 2020;172(1):35–45. https://doi.org/10.7326/M18-3667 ; https://pubmed.ncbi.nlm.nih.gov/31711134/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC7531587/ [Source record E830](../../evidence/SOURCES.md#e830).

[^hc-e831]: Selby JV, et al. Predictive Modeling of Heterogeneous Treatment Effects in RCTs: A Scoping Review. JAMA Netw Open. 2025;8(7):e2522390. https://doi.org/10.1001/jamanetworkopen.2025.22390 ; https://pubmed.ncbi.nlm.nih.gov/40694348/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12284745/ [Source record E831](../../evidence/SOURCES.md#e831).
