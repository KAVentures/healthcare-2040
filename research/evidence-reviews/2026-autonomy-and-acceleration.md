# Capability, assurance and clinical autonomy — review 05

**Date:** 30 November 2026. Targeted review for #2, #3, #7 and #18. AI-assisted, provisional, not a systematic review, independent appraisal or medical-device authorization.

## Executive position

The practical question is changing from whether machines can perform useful medical cognitive work to which systems can reliably perform which tasks, under which constraints, at what cost, and compared with what care. Healthcare 2040 should explicitly anticipate the possibility of rapid improvement. A conservative procurement organization can underestimate future model capability, while a technically optimistic developer can underestimate clinical deployment complexity. Neither bias should determine policy.

Capability and safety are separate measurable dimensions, but they are not independent in their mechanisms. More capable models can improve retrieval, recognition of uncertainty, error detection and verification. More elaborate reasoning can also introduce false positives, persuasive unsupported arguments or greater opportunities for failure. Better components do not necessarily yield a better system. The central objective is to measure the performance of the entire deployed workflow.

## 1. Clinical autonomy predates general-purpose language models

Abràmoff et al. (E087, https://doi.org/10.1038/s41746-018-0040-6) enrolled 900 people in a pivotal prospective study of autonomous diabetic retinopathy detection in primary-care offices. The abstract reports sensitivity 87.2% (95% CI 81.8–91.2), specificity 90.7% (95% CI 88.3–92.7), and imageability 96.1% (95% CI 94.6–97.3). The study describes subsequent FDA authorization for the defined detection task. Several authors disclosed financial interests in the device manufacturer.

This is strong evidence that the category of clinically deployed bounded autonomy is not purely hypothetical. It does not show general-purpose clinical autonomy, comparative patient outcomes, or suitability outside the indicated workflow. Staff acquisition of images, exclusion criteria, an image-quality process, referral and treatment capacity remain part of the care system. A 2026 observational report (E088) associates a deployed autonomous screening pathway with increased presentation to eye care among at-risk patients; full extraction and confounding assessment are still required.

The policy implication is not to classify every future medical decision identically. Define an action envelope, validate the entire pathway, and permit proportionate autonomy when justified.

## 2. Rapid capability progress is real but uneven

Existing project review 01 documents comparative frontier-model medical reasoning, automated checking and the distinction between reasoning tasks and outcomes (E001–E032). Newly inspected studies illustrate why the deployment architecture is crucial.

A 2026 controlled study in a lower-middle-income setting (E089, https://doi.org/10.1038/s44360-025-00007-8) reported 58 completing physicians and mean diagnostic reasoning scores of 71.4% with GPT-4o access versus 42.6% with conventional resources; adjusted difference 27.5 percentage points (95% CI 22.8–32.2). Full article access was blocked in this pass; numerical results were checked in the indexed primary record. The setting and training may modify the effect. Do not transport this effect to routine patient outcomes.

A 92-physician randomized simulated management-reasoning study (E090) reported a 6.5-percentage-point improvement with GPT-4 assistance (95% CI 2.7–10.2), based on the indexed abstract. This differs from the earlier 50-physician diagnostic vignette trial (E038), which did not show a significant improvement from providing LLM access. These are not contradictions requiring one study to be discarded: tasks, workflows, users and resource baselines differ.

The 2026 clinician-AI collaborative trial (E002) and deliberately erroneous advice experiment (E039) further support studying interaction architecture and safety controls rather than assuming assistance automatically adds benefit. An AI-first approach should be compared with independent parallel assessments, conventional review, and exception-based monitoring.

## 3. From isolated questions to longitudinal tasks

The next benchmark frontier should represent incomplete information, staged diagnostic questions, decisions to obtain additional information, interventions, follow-up, tool availability and changing patient state. MedR-Bench (E095), ClinDiag-Framework (E094), PrIME-LLM (E106), and sequential-diagnosis research (E093) are existing work in this direction. BRIDGE (E092) addresses multilingual clinical-text tasks: the indexed abstract describes 87 tasks from 59 sources across nine languages. These benchmarks are useful for evaluation design, not proof of clinical deployment.

A benchmark should not reward a correct final answer obtained through excessive testing, invented evidence, failure to escalate, or an inappropriate sequence. Nor should a model be penalized for appropriately refusing an out-of-scope task or identifying missing information. Clinical consequence, time and resource use should be considered alongside correctness.

E096 compares accuracy and safety across reasoning and non-reasoning model configurations; its full methods require appraisal. Dynamic red-teaming (E008), frontier multimodal robustness (E027), and MedGuard-Bench (E031) reveal limitations not captured by conventional knowledge tests. CSEDB (E104) explicitly includes safety and effectiveness metrics. Evaluation sets should evolve as older tasks saturate. Developer system cards are valuable discovery sources but need independent comparison: E105 explicitly describes the move to HealthBench Professional because original HealthBench has become less informative for recent models.

## 4. Assurance technology as a source of accelerated progress

Automated validation such as MedVAL (E028) makes the hypothesis of cheaper, more scalable checking worth serious investigation. Selective prediction work provides complementary methods. E091 reports favorable retained-case error reductions at 80% coverage on temporal splits of an early-sepsis prediction dataset. This result is task-specific and retrospective; it does not validate autonomous triage, other patient populations or any LLM confidence score.

A credible safety case should measure:
- Initial error probability and clinical severity by action and population.
- Detection conditional on the actual error class, not overall checker accuracy.
- Whether a detected error is actually corrected, without introducing another error.
- Recovery after undetected or late failures and whether escalation arrives in time.
- New failures caused by checks, delayed access, false alarms, or unavailable receiving services.
- Correlated errors, subgroup effects, distribution shift and operational outages.

A weaker model plus a cheap but unreliable monitor is not necessarily preferable to a better model with a different assurance design. Compare model–monitor pairs, deterministic checks, independent clinical review, source-grounding, human escalation, and simpler non-AI alternatives on the same task.

## 5. What general AI acceleration implies — and does not imply

METR's task-horizon programme (E097–E098) measures agent success as a function of human expert time in selected technical tasks. Its November 2026 report describes rapidly increasing research-relevant capability and difficulty measuring increasingly long tasks. Such work is a legitimate reason to plan for rapid general capability improvements rather than extrapolate from old chatbot capabilities.

However, a technical task horizon at 50% success is not a clinical safety threshold. Medical data access, physical examinations, social context, continuity, rare serious harm, legal authority and receiving capacity differ from technical benchmarks. Do not apply a software-task doubling time directly to medical autonomy. Maintain scenario assumptions separately and update using clinical-specific evidence.

## 6. A faster but more rigorous implementation cycle

A credible approach is to establish reusable evaluation, authorization, monitoring, data and integration infrastructure now. Then newer models can be tested promptly on locked and newly refreshed tasks. Use statistical and clinical criteria specific to the intended action; avoid repeating unrelated governance work when it is demonstrably reusable. Rapid model releases should increase the rate of evaluation, not bypass it.

The FDA's August 2025 final guidance on predetermined change control plans (E099) illustrates an existing regulatory mechanism for certain defined device changes. It is not unrestricted authorization to swap models. FDA clinical decision support guidance (E100) further illustrates why exact software functionality matters. Use local legal expertise, identify applicable intended use and review material changes.

SPIRIT-AI (E101), CONSORT-AI (E102), TRIPOD+AI (E103), and DECIDE-AI (E040) support transparent evidence reporting appropriate to study design. No reporting checklist is proof of acceptable safety.

## 7. Research priorities and falsification

Test whether conditional severe residual error rates decrease, whether appropriate coverage expands, whether review burden falls without greater patient harm, and whether effects survive prospective local evaluation. Track multiple systems and configurations; preserve failures, comparisons and non-adopters.

Reject an acceleration claim for a defined task if observed patient outcomes fail a prespecified margin, severe residual errors remain unacceptable, subgroup harm increases, monitoring cannot keep up, or safe fallback cannot be maintained. Conversely, do not treat hypothetical harm as evidence that a validated, bounded workflow must remain indefinitely manual. Compare observed harms and benefits against feasible care, including delayed and inaccessible care.

The proposed strategy is optimistic: prepare for the ability to delegate substantially more cognitive work, and make the process of earning that delegation efficient. It remains empirically conditional.

## Search log and limitations

Targeted web searches on 30 November 2026 included autonomous diabetic-retinopathy trials; randomized physician reasoning assistance; clinical LLM benchmarks and sequential diagnosis; medical safety and red-teaming; selective prediction and conformal methods; general AI time horizons; FDA change control; and AI clinical study reporting. Primary abstract E087 was opened and conflicts checked; E089/E090/E093 direct retrieval was restricted or failed, so only indexed abstracts were used. Other articles and official guidance were inspected through indexed primary or institutional records, not systematically full-text appraised. No formal screening, risk-of-bias assessment, GRADE rating, or independent review. Further research is required before quantitative comparisons across studies or clinical recommendations.
