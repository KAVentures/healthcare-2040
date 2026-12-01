# Capability, assurance and clinical autonomy — review 05

**Date:** 30 November 2026. Targeted review for #2, #3, #7 and #18. AI-assisted, provisional, not a systematic review, independent appraisal or medical-device authorization.

## Executive position

The practical question is changing from whether machines can perform useful medical cognitive work to which systems can reliably perform which tasks, under which constraints, at what cost, and compared with what care. Healthcare 2040 should explicitly anticipate the possibility of rapid improvement. A conservative procurement organization can underestimate future model capability, while a technically optimistic developer can underestimate clinical deployment complexity. Neither bias should determine policy.

Capability and safety are separate measurable dimensions, but they are not independent in their mechanisms. More capable models can improve retrieval, recognition of uncertainty, error detection and verification. More elaborate reasoning can also introduce false positives, persuasive unsupported arguments or greater opportunities for failure. Better components do not necessarily yield a better system. The central objective is to measure the performance of the entire deployed workflow.

## 1. Clinical autonomy predates general-purpose language models

Abràmoff et al. (E087, https://doi.org/10.1038/s41746-018-0040-6) enrolled 900 people in a pivotal prospective study of autonomous diabetic retinopathy detection in primary-care offices. The abstract reports sensitivity 87.2% (95% CI 81.8–91.2), specificity 90.7% (95% CI 88.3–92.7), and imageability 96.1% (95% CI 94.6–97.3). The study describes subsequent FDA authorization for the defined detection task. Several authors disclosed financial interests in the device manufacturer. [^hc-e087]

This is strong evidence that the category of clinically deployed bounded autonomy is not purely hypothetical. It does not show general-purpose clinical autonomy, comparative patient outcomes, or suitability outside the indicated workflow. Staff acquisition of images, exclusion criteria, an image-quality process, referral and treatment capacity remain part of the care system. A 2026 observational report (E088) associates a deployed autonomous screening pathway with increased presentation to eye care among at-risk patients; full extraction and confounding assessment are still required. [^hc-e088]

The policy implication is not to classify every future medical decision identically. Define an action envelope, validate the entire pathway, and permit proportionate autonomy when justified.

## 2. Rapid capability progress is real but uneven

Existing project review 01 documents comparative frontier-model medical reasoning, automated checking and the distinction between reasoning tasks and outcomes (E001–E032). Newly inspected studies illustrate why the deployment architecture is crucial. [^hc-e001][^hc-e002][^hc-e003][^hc-e004][^hc-e005][^hc-e006][^hc-e007][^hc-e008][^hc-e009][^hc-e010][^hc-e011][^hc-e012][^hc-e013][^hc-e014][^hc-e015][^hc-e016][^hc-e017][^hc-e018][^hc-e019][^hc-e020][^hc-e021][^hc-e022][^hc-e023][^hc-e024][^hc-e025][^hc-e026][^hc-e027][^hc-e028][^hc-e029][^hc-e030][^hc-e031][^hc-e032]

A 2026 controlled study in a lower-middle-income setting (E089, https://doi.org/10.1038/s44360-025-00007-8) reported 58 completing physicians and mean diagnostic reasoning scores of 71.4% with GPT-4o access versus 42.6% with conventional resources; adjusted difference 27.5 percentage points (95% CI 22.8–32.2). Full article access was blocked in this pass; numerical results were checked in the indexed primary record. The setting and training may modify the effect. Do not transport this effect to routine patient outcomes. [^hc-e089]

A 92-physician randomized simulated management-reasoning study (E090) reported a 6.5-percentage-point improvement with GPT-4 assistance (95% CI 2.7–10.2), based on the indexed abstract. This differs from the earlier 50-physician diagnostic vignette trial (E038), which did not show a significant improvement from providing LLM access. These are not contradictions requiring one study to be discarded: tasks, workflows, users and resource baselines differ. [^hc-e038][^hc-e090]

The 2026 clinician-AI collaborative trial (E002) and deliberately erroneous advice experiment (E039) further support studying interaction architecture and safety controls rather than assuming assistance automatically adds benefit. An AI-first approach should be compared with independent parallel assessments, conventional review, and exception-based monitoring. [^hc-e002][^hc-e039]

## 3. From isolated questions to longitudinal tasks

The next benchmark frontier should represent incomplete information, staged diagnostic questions, decisions to obtain additional information, interventions, follow-up, tool availability and changing patient state. MedR-Bench (E095), ClinDiag-Framework (E094), PrIME-LLM (E106), and sequential-diagnosis research (E093) are existing work in this direction. BRIDGE (E092) addresses multilingual clinical-text tasks: the indexed abstract describes 87 tasks from 59 sources across nine languages. These benchmarks are useful for evaluation design, not proof of clinical deployment. [^hc-e092][^hc-e093][^hc-e094][^hc-e095][^hc-e106]

A benchmark should not reward a correct final answer obtained through excessive testing, invented evidence, failure to escalate, or an inappropriate sequence. Nor should a model be penalized for appropriately refusing an out-of-scope task or identifying missing information. Clinical consequence, time and resource use should be considered alongside correctness.

E096 compares accuracy and safety across reasoning and non-reasoning model configurations; its full methods require appraisal. Dynamic red-teaming (E008), frontier multimodal robustness (E027), and MedGuard-Bench (E031) reveal limitations not captured by conventional knowledge tests. CSEDB (E104) explicitly includes safety and effectiveness metrics. Evaluation sets should evolve as older tasks saturate. Developer system cards are valuable discovery sources but need independent comparison: E105 explicitly describes the move to HealthBench Professional because original HealthBench has become less informative for recent models. [^hc-e008][^hc-e027][^hc-e031][^hc-e096][^hc-e104][^hc-e105]

## 4. Assurance technology as a source of accelerated progress

Automated validation such as MedVAL (E028) makes the hypothesis of cheaper, more scalable checking worth serious investigation. Selective prediction work provides complementary methods. E091 reports favorable retained-case error reductions at 80% coverage on temporal splits of an early-sepsis prediction dataset. This result is task-specific and retrospective; it does not validate autonomous triage, other patient populations or any LLM confidence score. [^hc-e028][^hc-e091]

A credible safety case should measure:
- Initial error probability and clinical severity by action and population.
- Detection conditional on the actual error class, not overall checker accuracy.
- Whether a detected error is actually corrected, without introducing another error.
- Recovery after undetected or late failures and whether escalation arrives in time.
- New failures caused by checks, delayed access, false alarms, or unavailable receiving services.
- Correlated errors, subgroup effects, distribution shift and operational outages.

A weaker model plus a cheap but unreliable monitor is not necessarily preferable to a better model with a different assurance design. Compare model–monitor pairs, deterministic checks, independent clinical review, source-grounding, human escalation, and simpler non-AI alternatives on the same task.

## 5. What general AI acceleration implies — and does not imply

METR's task-horizon programme (E097–E098) measures agent success as a function of human expert time in selected technical tasks. Its November 2026 report describes rapidly increasing research-relevant capability and difficulty measuring increasingly long tasks. Such work is a legitimate reason to plan for rapid general capability improvements rather than extrapolate from old chatbot capabilities. [^hc-e097][^hc-e098]

However, a technical task horizon at 50% success is not a clinical safety threshold. Medical data access, physical examinations, social context, continuity, rare serious harm, legal authority and receiving capacity differ from technical benchmarks. Do not apply a software-task doubling time directly to medical autonomy. Maintain scenario assumptions separately and update using clinical-specific evidence.

## 6. A faster but more rigorous implementation cycle

A credible approach is to establish reusable evaluation, authorization, monitoring, data and integration infrastructure now. Then newer models can be tested promptly on locked and newly refreshed tasks. Use statistical and clinical criteria specific to the intended action; avoid repeating unrelated governance work when it is demonstrably reusable. Rapid model releases should increase the rate of evaluation, not bypass it.

The FDA's August 2025 final guidance on predetermined change control plans (E099) illustrates an existing regulatory mechanism for certain defined device changes. It is not unrestricted authorization to swap models. FDA clinical decision support guidance (E100) further illustrates why exact software functionality matters. Use local legal expertise, identify applicable intended use and review material changes. [^hc-e099][^hc-e100]

SPIRIT-AI (E101), CONSORT-AI (E102), TRIPOD+AI (E103), and DECIDE-AI (E040) support transparent evidence reporting appropriate to study design. No reporting checklist is proof of acceptable safety. [^hc-e040][^hc-e101][^hc-e102][^hc-e103]

## 7. Research priorities and falsification

Test whether conditional severe residual error rates decrease, whether appropriate coverage expands, whether review burden falls without greater patient harm, and whether effects survive prospective local evaluation. Track multiple systems and configurations; preserve failures, comparisons and non-adopters.

Reject an acceleration claim for a defined task if observed patient outcomes fail a prespecified margin, severe residual errors remain unacceptable, subgroup harm increases, monitoring cannot keep up, or safe fallback cannot be maintained. Conversely, do not treat hypothetical harm as evidence that a validated, bounded workflow must remain indefinitely manual. Compare observed harms and benefits against feasible care, including delayed and inaccessible care.

The proposed strategy is optimistic: prepare for the ability to delegate substantially more cognitive work, and make the process of earning that delegation efficient. It remains empirically conditional.

## Search log and limitations

Targeted web searches on 30 November 2026 included autonomous diabetic-retinopathy trials; randomized physician reasoning assistance; clinical LLM benchmarks and sequential diagnosis; medical safety and red-teaming; selective prediction and conformal methods; general AI time horizons; FDA change control; and AI clinical study reporting. Primary abstract E087 was opened and conflicts checked; E089/E090/E093 direct retrieval was restricted or failed, so only indexed abstracts were used. Other articles and official guidance were inspected through indexed primary or institutional records, not systematically full-text appraised. No formal screening, risk-of-bias assessment, GRADE rating, or independent review. Further research is required before quantitative comparisons across studies or clinical recommendations. [^hc-e087][^hc-e089][^hc-e090][^hc-e093]

## References

Source identities are reproduced from the canonical evidence register. Existing access and appraisal limitations are unchanged; this structural migration is not a new appraisal or a complete audit of uncited prose.

[^hc-e001]: Vishwanath et al. General-purpose large language models outperform specialized clinical AI tools on medical benchmarks. Nature Medicine (2026). https://doi.org/10.1038/s41591-026-04431-5 [Source record E001](../../evidence/SOURCES.md#e001).

[^hc-e002]: Everett et al. From tool to teammate in a randomized controlled trial of clinician-AI collaborative workflows for diagnosis. npj Digital Medicine (2026). https://doi.org/10.1038/s41746-026-02545-1 [Source record E002](../../evidence/SOURCES.md#e002).

[^hc-e003]: Rotenstein et al. Changes in clinician time expenditure and visit quantity with adoption of artificial intelligence–powered scribes: a multisite study. JAMA (2026). https://doi.org/10.1001/jama.2026.2253 [Source record E003](../../evidence/SOURCES.md#e003).

[^hc-e004]: OECD. Scaling Artificial Intelligence in Health (2026). https://doi.org/10.1787/a436e12d-en [Source record E004](../../evidence/SOURCES.md#e004).

[^hc-e005]: WHO Europe. Governments across Europe and Central Asia unanimously adopt new vision for AI in health care (29 October 2026). https://www.who.int/europe/news/item/29-10-2026-governments-across-europe-and-central-asia-unanimously-adopt-new-vision-for-ai-in-health-care [Source record E005](../../evidence/SOURCES.md#e005).

[^hc-e006]: Agweyu et al. Generative AI-enabled clinical decision support system in primary care: a pragmatic, cluster-randomized trial. Nature Medicine (2026). https://doi.org/10.1038/s41591-026-04503-6 [Source record E006](../../evidence/SOURCES.md#e006).

[^hc-e007]: Ambient AI Scribes in Clinical Practice: A Randomized Trial. NEJM AI (2025). https://doi.org/10.1056/AIoa2501000 [Source record E007](../../evidence/SOURCES.md#e007).

[^hc-e008]: Addressing benchmarking gaps in large language models for health and medicine with dynamic red-teaming. Nature Health (2026). https://doi.org/10.1038/s44360-026-00152-8 [Source record E008](../../evidence/SOURCES.md#e008).

[^hc-e009]: Challenges for human oversight in detecting system malfunctions in AI-assisted medical diagnostics. npj Digital Medicine (2026). https://doi.org/10.1038/s41746-026-03410-x [Source record E009](../../evidence/SOURCES.md#e009).

[^hc-e010]: A multicenter assessment of human oversight of generative AI outputs in simulated clinical decision making. npj Digital Medicine (2026). https://doi.org/10.1038/s41746-026-03294-x [Source record E010](../../evidence/SOURCES.md#e010).

[^hc-e011]: WHO. Ethics and governance of artificial intelligence for health: guidance on large multi-modal models. https://www.who.int/publications/i/item/9789240084759 [Source record E011](../../evidence/SOURCES.md#e011).

[^hc-e012]: OECD/European Commission. Health at a Glance: Europe 2026. https://doi.org/10.1787/64707ff8-en [Source record E012](../../evidence/SOURCES.md#e012).

[^hc-e013]: Greenhalgh et al. Beyond Adoption: NASSS framework. https://pubmed.ncbi.nlm.nih.gov/29092808/ [Source record E013](../../evidence/SOURCES.md#e013).

[^hc-e014]: Damschroder et al. Updated CFIR. https://pubmed.ncbi.nlm.nih.gov/36309746/ [Source record E014](../../evidence/SOURCES.md#e014).

[^hc-e015]: Transportability in healthcare research: a review of practical applications and statistical methods. https://pubmed.ncbi.nlm.nih.gov/41864067/ [Source record E015](../../evidence/SOURCES.md#e015).

[^hc-e016]: Patient flow in emergency departments: a comprehensive umbrella review of solutions and challenges across the health system. https://pubmed.ncbi.nlm.nih.gov/38443894/ [Source record E016](../../evidence/SOURCES.md#e016).

[^hc-e017]: Emergency department crowding in the modern era: a systematic review (2018–2025). https://pubmed.ncbi.nlm.nih.gov/41554283/ [Source record E017](../../evidence/SOURCES.md#e017).

[^hc-e018]: Mitigating hallucinations in healthcare AI: a systematic review of evidence-based strategies. https://doi.org/10.1186/s12913-026-14851-1 [Source record E018](../../evidence/SOURCES.md#e018).

[^hc-e019]: FDA. AI-enabled medical devices list and related guidance. https://www.fda.gov/medical-devices/digital-health-center-excellence/artificial-intelligence-enabled-medical-devices [Source record E019](../../evidence/SOURCES.md#e019).

[^hc-e020]: From Decision Support to Delegated Clinical Action: Governing the Autonomy Gradient of AI-Driven Clinical Decision Support Systems. https://www.jmir.org/2026/1/e108260/ [Source record E020](../../evidence/SOURCES.md#e020).

[^hc-e021]: Effect of Previsit AI-Generated Document Summaries on Consultation Time and Patient–Physician Communication — AI-INFOCARE randomized controlled trial. https://doi.org/10.1056/AIoa2600136 [Source record E021](../../evidence/SOURCES.md#e021).

[^hc-e022]: Human-AI Collaboration in Healthcare: A Scoping Review. https://doi.org/10.1038/s41746-026-02918-6 [Source record E022](../../evidence/SOURCES.md#e022).

[^hc-e023]: WHO. Health workforce. https://www.who.int/teams/health-workforce/10 [Source record E023](../../evidence/SOURCES.md#e023).

[^hc-e024]: NHS England. Guidance on the use of AI-enabled ambient scribing products in health and care settings. https://www.england.nhs.uk/long-read/guidance-on-the-use-of-ai-enabled-ambient-scribing-products-in-health-and-care-settings/ [Source record E024](../../evidence/SOURCES.md#e024).

[^hc-e025]: FDA. Artificial Intelligence-Enabled Device Software Functions: Lifecycle Management and Marketing Submission Recommendations (draft guidance, January 2025). https://www.fda.gov/regulatory-information/search-fda-guidance-documents/artificial-intelligence-enabled-device-software-functions-lifecycle-management-and-marketing [Source record E025](../../evidence/SOURCES.md#e025).

[^hc-e026]: Gommers et al. Interval cancer, sensitivity, and specificity comparing AI-supported mammography screening with standard double reading without AI in the MASAI study. Lancet (2026). https://doi.org/10.1016/S0140-6736(25)02464-X ; abstract: https://pubmed.ncbi.nlm.nih.gov/41620232/ [Source record E026](../../evidence/SOURCES.md#e026).

[^hc-e027]: Evaluating the robustness and readiness of large frontier models in health AI applications. Nature Medicine (2026). https://doi.org/10.1038/s41591-026-04501-8 [Source record E027](../../evidence/SOURCES.md#e027).

[^hc-e028]: Aali et al. Toward expert-level medical text validation with language models. npj Digital Medicine (2026). https://doi.org/10.1038/s41746-026-03084-5 [Source record E028](../../evidence/SOURCES.md#e028).

[^hc-e029]: OpenAI. Introducing HealthBench (12 May 2025). https://openai.com/index/healthbench/ [Source record E029](../../evidence/SOURCES.md#e029).

[^hc-e030]: Holistic evaluation of large language models for medical tasks with MedHELM. Nature Medicine (2026). https://doi.org/10.1038/s41591-025-04151-2 [Source record E030](../../evidence/SOURCES.md#e030).

[^hc-e031]: Assessing safety and trustworthiness of large language models in medicine. Communications Medicine (2026). https://doi.org/10.1038/s43856-026-01881-3 [Source record E031](../../evidence/SOURCES.md#e031).

[^hc-e032]: Safety and security of large language models in healthcare. Nature (2026). https://doi.org/10.1038/s41586-026-10687-1 [Source record E032](../../evidence/SOURCES.md#e032).

[^hc-e038]: Goh et al. Large Language Model Influence on Diagnostic Reasoning: A Randomized Clinical Trial. JAMA Network Open (2024). https://doi.org/10.1001/jamanetworkopen.2024.40969 [Source record E038](../../evidence/SOURCES.md#e038).

[^hc-e039]: Qazi et al. Automation Bias in Large Language Model-Assisted Diagnostic Reasoning among Physicians Trained in AI Literacy — A Randomized Clinical Trial. NEJM AI (2026). https://doi.org/10.1056/AIoa2501001 ; https://pubmed.ncbi.nlm.nih.gov/42932681/ [Source record E039](../../evidence/SOURCES.md#e039).

[^hc-e040]: Reporting guideline for the early stage clinical evaluation of decision support systems driven by artificial intelligence: DECIDE-AI (2022). https://pmc.ncbi.nlm.nih.gov/articles/PMC9116198/ [Source record E040](../../evidence/SOURCES.md#e040).

[^hc-e087]: Abràmoff et al. Pivotal trial of an autonomous AI-based diagnostic system for detection of diabetic retinopathy in primary care offices (2018). https://doi.org/10.1038/s41746-018-0040-6 [Source record E087](../../evidence/SOURCES.md#e087).

[^hc-e088]: Autonomous AI-assisted diabetic retinopathy screening at primary care is associated with increased presentation to eye care by at risk patients (2026). https://doi.org/10.1038/s41746-026-02460-5 [Source record E088](../../evidence/SOURCES.md#e088).

[^hc-e089]: Large language model diagnostic assistance for physicians in a lower-middle-income country: a randomized controlled trial (2026). https://doi.org/10.1038/s44360-025-00007-8 [Source record E089](../../evidence/SOURCES.md#e089).

[^hc-e090]: GPT4 assistance for improvement of physician performance on patient care tasks: a randomized controlled trial. https://pmc.ncbi.nlm.nih.gov/articles/PMC12380382/ [Source record E090](../../evidence/SOURCES.md#e090).

[^hc-e091]: Conformal selective prediction with cost aware deferral for safe clinical triage under distribution shift (2026). https://doi.org/10.1038/s41598-026-40637-w [Source record E091](../../evidence/SOURCES.md#e091).

[^hc-e092]: BRIDGE: benchmarking large language models for understanding real-world clinical practice texts (2026). https://doi.org/10.1038/s41551-026-01719-2 [Source record E092](../../evidence/SOURCES.md#e092).

[^hc-e093]: Sequential diagnosis with language models (2026). https://pubmed.ncbi.nlm.nih.gov/42912144/ [Source record E093](../../evidence/SOURCES.md#e093).

[^hc-e094]: Grounding large language models in clinical diagnostics (2026). https://doi.org/10.1038/s41467-026-70274-w [Source record E094](../../evidence/SOURCES.md#e094).

[^hc-e095]: Quantifying the reasoning abilities of LLMs on clinical cases (2025). https://doi.org/10.1038/s41467-025-64769-1 [Source record E095](../../evidence/SOURCES.md#e095).

[^hc-e096]: The accuracy-safety trade-off of large reasoning models in clinical diagnostics (2026). https://doi.org/10.1038/s41467-026-78520-x [Source record E096](../../evidence/SOURCES.md#e096).

[^hc-e097]: METR. Task-completion time horizons of frontier AI models, September 8, 2026. https://metr.org/time-horizons/ [Source record E097](../../evidence/SOURCES.md#e097).

[^hc-e098]: METR. AI R&D-relevant model capabilities are improving rapidly and are getting harder to measure, November 20, 2026. https://metr.org/blog/2026-11-20-q4-2026-capability-update/ [Source record E098](../../evidence/SOURCES.md#e098).

[^hc-e099]: FDA. Marketing Submission Recommendations for a Predetermined Change Control Plan for Artificial Intelligence-Enabled Device Software Functions, final guidance August 2025. https://www.fda.gov/regulatory-information/search-fda-guidance-documents/marketing-submission-recommendations-predetermined-change-control-plan-artificial-intelligence [Source record E099](../../evidence/SOURCES.md#e099).

[^hc-e100]: FDA. Clinical Decision Support Software, final guidance January 2026. https://www.fda.gov/regulatory-information/search-fda-guidance-documents/clinical-decision-support-software [Source record E100](../../evidence/SOURCES.md#e100).

[^hc-e101]: SPIRIT-AI extension (2020). https://doi.org/10.1038/s41591-020-1037-7 [Source record E101](../../evidence/SOURCES.md#e101).

[^hc-e102]: CONSORT-AI extension (2020). https://doi.org/10.1038/s41591-020-1034-x [Source record E102](../../evidence/SOURCES.md#e102).

[^hc-e103]: TRIPOD+AI statement (2024). https://doi.org/10.1136/bmj-2023-078378 [Source record E103](../../evidence/SOURCES.md#e103).

[^hc-e104]: Clinical Safety-Effectiveness Dual-Track Benchmark (2026). https://doi.org/10.1038/s41746-025-02277-8 [Source record E104](../../evidence/SOURCES.md#e104).

[^hc-e105]: OpenAI, GPT-6.2 in ChatGPT system card: evaluations used to assess high biological capabilities (November 2026). https://deploymentsafety.openai.com/gpt-6-2-chatgpt/evaluations-used-to-assess-high-biological-capabilities [Source record E105](../../evidence/SOURCES.md#e105).

[^hc-e106]: Large Language Model Performance and Clinical Reasoning Tasks (2026). https://doi.org/10.1001/jamanetworkopen.2026.4003 [Source record E106](../../evidence/SOURCES.md#e106).
