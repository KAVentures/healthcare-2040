# AI capability and safety in healthcare — evidence review 01

**Date:** 29 November 2026. **Status:** initial targeted evidence review for [#2](https://github.com/KAVentures/healthcare-2040/issues/2); AI-assisted, not independently peer reviewed, not a systematic review. This is a deliberately balanced snapshot, not an exhaustive November 2026 model leaderboard. Some papers were available only as abstracts or indexed records. Do not treat the findings as authorization for clinical use.

## Executive synthesis

The question is no longer simply whether an AI can answer medical questions. The more relevant question is which actions an appropriately designed AI-enabled system can perform well enough, in a defined population and workflow, to improve outcomes compared with available care.

There is evidence on both sides of the argument: impressive progress on clinical reasoning tasks, real benefits in some clinical deployments, improved automated validation techniques, and meaningful gaps in robustness and patient-outcome evidence. The optimistic and defensible conclusion is to accelerate evaluation and implementation where justified, while investing in assurance that allows greater task-specific autonomy as evidence improves.

## Evidence ladder

| Level | What it establishes | What it does not |
|---|---|---|
| Static medical knowledge or reasoning tests | Performance on defined tasks | Clinical safety or real-world effectiveness |
| Dynamic perturbation and adversarial evaluation | Some failure modes and robustness | Complete coverage of future failures |
| Blinded clinician-rated scenarios | Expert-assessed quality in representative tasks | Patient outcomes |
| Prospective silent or shadow deployment | Local workflow fit and expected error behavior without direct action | Effect of actual delegation |
| Controlled implementation study | Causal or associational effect in a defined setting, depending on design | Generalization to all settings |
| Post-deployment surveillance | Ongoing performance and emerging harms | Proof that rare future harm cannot occur |

## 1. Technical capability is advancing

Vishwanath et al. (E001, [source](https://doi.org/10.1038/s41591-026-04431-5)) evaluated GPT-5.2, Gemini 3.1 Pro and Claude Opus 4.6 against OpenEvidence and UpToDate Expert AI using 500 MedQA questions, 500 HealthBench examples, and 100 de-identified real physician queries. Twelve US clinicians reviewed the real-query responses, with 1,800 annotations. The general-purpose systems outperformed the specialized tools across these evaluations. [^hc-e001]

**Interpretation:** Do not assume medical branding makes a tool superior; procurement must test current general-purpose and specialized alternatives on identical intended-use tasks, with comparable tools, retrieval and resources. The tested generations are not assumed to be the newest on the review date. The result is not proof of safety in patient treatment.

Everett et al. (E002, [source](https://doi.org/10.1038/s41746-026-02545-1)) studied 70 clinicians in randomized diagnostic reasoning workflows. Scores were approximately 75% with conventional resources, 85% with AI first and 82% with AI second. The paper's results report an AI-alone mean of 87%; its median was about 90%. The adjusted differences versus conventional resources were 9.9 percentage points (95% CI 4.7–15.0) and 6.8 points (95% CI 4.0–9.6), respectively. AI-alone did not differ significantly from the collaborative arms. [^hc-e002]

**Interpretation:** Human–AI collaboration should be optimized and tested, not assumed superior to either component. Vignettes and scoring rubrics are not the same as actual patient care; small AI-alone sample, workflow effects and uncertainty limit generalization. The findings do not establish noninferiority of autonomous clinical treatment.

HealthBench (E029, [developer source](https://openai.com/index/healthbench/)) broadens evaluation beyond multiple-choice questions through 5,000 realistic simulated conversations and physician-written rubrics, developed with 262 physicians who practiced in 60 countries. The developer reported generational improvements on its own benchmark. MedHELM (E030, [source](https://doi.org/10.1038/s41591-025-04151-2)) is another candidate for a broader task taxonomy and evaluation suite. Use both as starting points, not proof of clinical deployment safety, and disclose developer involvement. [^hc-e029][^hc-e030]

## 2. Translation into actual care is heterogeneous

### Screening: an example of demonstrated clinical deployment potential

The MASAI randomized trial (E026, [PubMed](https://pubmed.ncbi.nlm.nih.gov/41620232/)) assigned 105,934 women to AI-supported or standard double-read mammography. Interval cancer incidence was 1.55 versus 1.76 per 1,000 participants; ratio 0.88 (95% CI 0.65–1.18), within the prespecified noninferiority margin of 20%. Sensitivity was 80.5% versus 73.8%; specificity was 98.5% in both arms. The intervention involved AI-supported reading allocation and detection assistance, not independent treatment. [^hc-e026]

**Implication:** A validated task-specific architecture can improve care without waiting for generalized autonomous reasoning. Local screening protocols, equipment, population, downstream diagnostics/treatment and overdiagnosis require separate assessment. This trial does not establish a mortality effect or validate generative AI.

### Decision support: a necessary reminder about endpoint choice

Agweyu et al. (E006, [PubMed](https://pubmed.ncbi.nlm.nih.gov/42362867/)) conducted a pragmatic cluster-randomized trial across 16 Kenyan primary-care facilities. The primary 14-day treatment-failure outcome occurred in 102/4,693 (2.2%) analyzed intervention patients and 94/4,654 (2.0%) analyzed controls; the adjusted OR was 0.77 (95% CI 0.55–1.08, p=0.13). Raw percentages and adjusted estimates should not be conflated. [^hc-e006]

**Implication:** The trial did not establish superiority on its primary endpoint. It also does not establish equivalence or the absence of rare severe harms. Full-text critical appraisal, adjustment variables and missing-data review remain necessary. The value of future models and workflow designs should be investigated rather than assumed to equal this intervention's result.

### Documentation: distinguish burden relief from capacity

Rotenstein et al. (E003, [source](https://doi.org/10.1001/jama.2026.2253)) studied 8,581 ambulatory clinicians at five US academic centers, 1,809 adopters. Difference-in-differences analysis associated adoption with 13.4 fewer EHR minutes (95% CI 9.1–17.7), 16.0 fewer documentation minutes (95% CI 13.7–18.3), both normalized to eight scheduled patient hours, and 0.49 additional weekly visits (95% CI 0.17–0.81). Outside-work EHR time did not change significantly. [^hc-e003]

**Implication:** Documentation relief is valuable even without large throughput gains. Do not divide daily minutes by weekly visits to infer a conversion ratio; align denominators, quantify review overhead and observe how released time is used. Evaluate prospective interventions jointly with scheduling and downstream capacity. Observational selection/confounding remain possible.

## 3. Safety technology is progressing, and safety remains a separate empirical question

Aali et al.'s MedVAL (E028, [source](https://doi.org/10.1038/s41746-026-03084-5)) is a concrete example of improved automated assurance. The study used 840 physician-annotated outputs across six tasks and reported average F1 increasing from 66% to 83% across ten language models following evaluator distillation. It reported noninferiority to a single human expert on a multiply annotated subset for its best studied configuration. The publisher marks the manuscript as unedited early access. [^hc-e028]

This matters because independent verification may itself become cheaper and more capable. But F1 is not a guarantee of clinically severe error recall, and the task is text validation, not autonomous management. Need independent replication, error-severity analysis, new settings, correlated failure tests and prospective clinical evaluation. An AI reviewer can share blind spots with the generator.

The counterevidence is equally relevant. Frontier-model stress testing (E027, [source](https://doi.org/10.1038/s41591-026-04501-8)) found brittle behavior after input alterations and evidence of shortcut reliance. Dynamic red-teaming (E008) extends safety assessment to robustness, privacy, fairness and factuality. Studies of oversight (E009–E010) raise the question whether review by busy humans detects failures reliably; these candidate papers require full extraction. MedGuard-Bench (E031) and a lifecycle safety/security review (E032) are priority follow-ups. [^hc-e008][^hc-e009][^hc-e010][^hc-e027][^hc-e031][^hc-e032]

**Conclusion:** The claim that AI safety is catching up is credible as a research hypothesis, and there is already concrete technical progress in assurance. It is not yet a demonstrated universal law or a defensible promise of general clinical autonomy by a particular year.

## 4. A research protocol for safety catching up

Define a task-action pair: exact input, population, intervention, permissions, exclusion criteria, potential actions, consequences, comparator, escalation route and model/system version. Repeat on locked and newly refreshed test sets, with real workflow evaluation where authorized.

Track jointly:
- Utility: appropriate completion, decision quality, coverage, latency, cost and patient outcomes.
- Safety: clinically material and severe errors per exposure, calibration, abstention, undertriage, inappropriate escalation and subgroup outcomes.
- Assurance: monitor sensitivity by error class, false alarm burden, residual harm, detection latency, common-mode failures, successful recovery.
- Evidence strength: prospective versus simulation, external validation, sample size, uncertainty, data completeness and model/version drift.

Compare human-only, AI-only in simulation, human–AI review-all and appropriately bounded AI with independent monitoring and escalation. Ensure no autonomous action is used in real care without the necessary approval and evidence. Use actual current-care baselines, including delays and missed diagnoses, but do not assume clinicians and AI have identical failure consequences.

An illustrative single-step model: if p is probability of a material harmful candidate action, m is probability the monitor misses it conditional on that action, and r is probability that subsequent recovery fails conditional on the missed harmful action, residual probability is p*m*r. This is the chain rule, not an independence assumption. It is insufficient for real deployment because errors can be correlated, intervention may introduce new failures, severity varies, and harm can arise through missed actions or false alarms. Do not multiply marginal monitor accuracy by marginal model accuracy as if independent. Estimate conditional quantities directly where possible.

For rare events, zero observed failures is weak evidence when the sample is small. A one-sided 95% upper binomial confidence bound after n independent exposures with zero events is 1 - 0.05^(1/n), approximately 3/n for large n. For example, 300 independent exposures with no failures still allow a rate near 1%; roughly 30,000 would be needed to bound a rate near 0.01%, even under ideal sampling. Cluster dependence and real-world heterogeneity may require more. These are mathematical illustrations, not acceptable clinical risk thresholds.

## 5. Scenarios for the implementation roadmap

| Scenario | What evidence would support it | Planning consequence |
|---|---|---|
| Accelerated safety and capability | Repeated independent improvements on refreshed tasks; prospective noninferiority/benefit; reliable monitoring; acceptable residual harm and cost | Expand bounded delegation sooner; prepare interoperable permissions and infrastructure now |
| Uneven improvement | Strong gains in documentation, coordination and reasoning tests, but persistent severe errors or limited validation in high-consequence tasks | Different autonomy levels per task; scale validated functions; continue targeted research |
| Slower safety or adoption | Failure rates or integration costs remain too high; weak patient outcomes; legal/workforce barriers | Use assistive or conventional redesign, keep systems modular, avoid lock-in and revisit evidence |

Do not assign numerical probabilities without a forecasting protocol. Plan for upside without relying on it. The model generation and year are not approval criteria.

## 6. Research priorities for the next iteration

1. Build a dated, version-pinned capability registry using MedQA, HealthBench, MedHELM and representative clinician tasks; include contamination and grader limitations.
2. Build a safety registry with severity-weighted outcomes, red-team perturbations, calibration and refusal/abstention, stratified by model and tool/retrieval conditions.
3. Systematically review prospective and randomized deployments by intervention and outcome; include null results, costs and conflicts.
4. Evaluate independent monitors, selective escalation and review burden; explicitly measure correlated failures and recovery.
5. Connect results to task-specific gates and country-context constraints, not universal model rankings.
6. Seek clinician and methods review. Update the three audience editions only after claim verification.

## Search and access notes

Targeted web and PubMed discovery, 29 November 2026: searches included "generative AI enabled clinical decision support Kenya pragmatic cluster randomized trial 2026 treatment failure confidence interval Penda", "clinical AI 2026 randomized controlled trial MASAI interval cancer mammography AI workload 2026", "medical AI safety benchmark 2026 longitudinal frontier models HealthBench hallucination calibration medical clinical tasks November 2026 independent evaluations", "medical large language model safety evaluation longitudinal HealthBench 2025 2026 medical hallucination latest frontier benchmark study November 2026", and "AI clinical oversight human detection errors 2026 generative AI simulated clinical decision making Schlicker". Primary publisher and PubMed records were reopened where accessible. This was purposive discovery with no registered screening protocol; no completeness claim. Nature article retrieval for E006 failed but indexed primary abstracts returned the effect estimate; E027 was abstract-access only; E031 and E010 direct retrieval failed. Further extraction and independent review remain necessary. Source IDs: [registry](../../evidence/SOURCES.md); [claim ledger](../../evidence/claims.json). [^hc-e006][^hc-e010][^hc-e027][^hc-e031]

## References

Source identities are reproduced from the canonical evidence register. Existing source-access and appraisal limitations are unchanged; this migration is not a new appraisal or a complete audit of uncited prose.

[^hc-e001]: Vishwanath et al. General-purpose large language models outperform specialized clinical AI tools on medical benchmarks. Nature Medicine (2026). https://doi.org/10.1038/s41591-026-04431-5 [Source record E001](../../evidence/SOURCES.md#e001).

[^hc-e002]: Everett et al. From tool to teammate in a randomized controlled trial of clinician-AI collaborative workflows for diagnosis. npj Digital Medicine (2026). https://doi.org/10.1038/s41746-026-02545-1 [Source record E002](../../evidence/SOURCES.md#e002).

[^hc-e003]: Rotenstein et al. Changes in clinician time expenditure and visit quantity with adoption of artificial intelligence–powered scribes: a multisite study. JAMA (2026). https://doi.org/10.1001/jama.2026.2253 [Source record E003](../../evidence/SOURCES.md#e003).

[^hc-e006]: Agweyu et al. Generative AI-enabled clinical decision support system in primary care: a pragmatic, cluster-randomized trial. Nature Medicine (2026). https://doi.org/10.1038/s41591-026-04503-6 [Source record E006](../../evidence/SOURCES.md#e006).

[^hc-e008]: Addressing benchmarking gaps in large language models for health and medicine with dynamic red-teaming. Nature Health (2026). https://doi.org/10.1038/s44360-026-00152-8 [Source record E008](../../evidence/SOURCES.md#e008).

[^hc-e009]: Challenges for human oversight in detecting system malfunctions in AI-assisted medical diagnostics. npj Digital Medicine (2026). https://doi.org/10.1038/s41746-026-03410-x [Source record E009](../../evidence/SOURCES.md#e009).

[^hc-e010]: A multicenter assessment of human oversight of generative AI outputs in simulated clinical decision making. npj Digital Medicine (2026). https://doi.org/10.1038/s41746-026-03294-x [Source record E010](../../evidence/SOURCES.md#e010).

[^hc-e026]: Gommers et al. Interval cancer, sensitivity, and specificity comparing AI-supported mammography screening with standard double reading without AI in the MASAI study. Lancet (2026). https://doi.org/10.1016/S0140-6736(25)02464-X ; abstract: https://pubmed.ncbi.nlm.nih.gov/41620232/ [Source record E026](../../evidence/SOURCES.md#e026).

[^hc-e027]: Evaluating the robustness and readiness of large frontier models in health AI applications. Nature Medicine (2026). https://doi.org/10.1038/s41591-026-04501-8 [Source record E027](../../evidence/SOURCES.md#e027).

[^hc-e028]: Aali et al. Toward expert-level medical text validation with language models. npj Digital Medicine (2026). https://doi.org/10.1038/s41746-026-03084-5 [Source record E028](../../evidence/SOURCES.md#e028).

[^hc-e029]: OpenAI. Introducing HealthBench (12 May 2025). https://openai.com/index/healthbench/ [Source record E029](../../evidence/SOURCES.md#e029).

[^hc-e030]: Holistic evaluation of large language models for medical tasks with MedHELM. Nature Medicine (2026). https://doi.org/10.1038/s41591-025-04151-2 [Source record E030](../../evidence/SOURCES.md#e030).

[^hc-e031]: Assessing safety and trustworthiness of large language models in medicine. Communications Medicine (2026). https://doi.org/10.1038/s43856-026-01881-3 [Source record E031](../../evidence/SOURCES.md#e031).

[^hc-e032]: Safety and security of large language models in healthcare. Nature (2026). https://doi.org/10.1038/s41586-026-10687-1 [Source record E032](../../evidence/SOURCES.md#e032).

## Version-specific extraction and trial-family follow-up — 3 December 2026

The [new evidence pilot](../evidence-pilots/versioned-capability/README.md) expands the original E001, E002 and E026 evidence families without pooling their different endpoints. It records E001 refusal denominators and conditional ratings, indexed critique and reply, and the MASAI earlier companion reports E467–E468. The latter are reports from the same trial, not independent replications. See the [extraction](../evidence-pilots/versioned-capability/MASAI.md) for access and correction-status limitations. No clinical safety equivalence or independent review is established.

## 8 December 2026 — MASAI primary endpoint recheck

The direct Lund University reproduction of the primary abstract and indexed primary journal confirm the previously extracted interval-cancer ratio and 20% margin. See [updated evidence review](../../research/evidence-reviews/2026-breast-screening-risk-selected-mri.md) and [canonical E026](../../evidence/SOURCES.md#e026). Direct full publisher retrieval remains blocked and no independent appraisal or superiority claim is made. Earlier access limitations are historical.
