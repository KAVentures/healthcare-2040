# Selected evidence recheck and counterevidence — review 14

30 November 2026. Targeted AI-assisted editorial verification, not a systematic review, formal risk-of-bias assessment or independent replication. This pass focuses on influential claims that shape the project's optimistic thesis.

## 1. Frontier reasoning: compare systems, not marketing categories

The Nature Medicine comparison E001 tested selected general-purpose models and specialized clinical tools using two medical benchmarks and a clinician-rated set of 100 real clinical queries. The indexed publisher record identifies Gemini, GPT-5.2, Claude, OpenEvidence, UpToDate and Google AI as the compared systems. It also reports excluded refusals in the non-refusal scoring analysis. A useful evaluation must consider refusal behavior alongside answer quality, especially when comparing systems with different response policies. The study supports head-to-head independent evaluation under specified conditions; it does not establish that a category of products is universally superior.

Newly registered correspondence E214 and reply E215 are directly relevant. Indexed publisher text identifies the critique and the authors' acknowledgment of possible contamination and evaluator affinity in the supplementary benchmarks. The reply maintains the study's conclusion for the real-query evaluation under its own conditions. Direct article retrieval was blocked for both letters; detailed arguments and their validity require full-text examination. Do not treat either side's conclusion as an independent replication.

For procurement, specify the same clinically meaningful tasks, information access, retrieval conditions, model versions and user workflow; include refusal, missing information, source fidelity, severe errors, latency, costs and independent adjudication. Re-evaluate as systems change. It is entirely possible that a more capable general-purpose model outperforms a specialized product for a task; specialization alone should not be presumed an advantage. It is also possible that a specialized workflow with better data and integration provides better real-world outcomes.

Sources: [E001](https://doi.org/10.1038/s41591-026-04431-5), [E214](https://doi.org/10.1038/s41591-026-04638-6), [E215](https://doi.org/10.1038/s41591-026-04637-7). Retrieval level: indexed publisher records; correspondence full text inaccessible.

## 2. Human–AI collaboration is an experimental variable

E002's 70-clinician randomized study explicitly compared alternative AI-first and AI-second opinion workflows and characterized itself as exploratory. Indexed article excerpts confirm the sequencing distinction and deviations from protocol among some participants. This is a task-level diagnostic-reasoning study, not a clinical outcome trial.

The earlier 50-physician trial E038 likewise motivates testing interaction design. A model's independent task score and the effect of giving that model to a clinician are different estimands. Compare actual configurations rather than assume that either human-only or human-plus-AI is categorically superior.

A useful future study should measure independent assessment, exposure sequence, anchoring, corrections, uncertainty, source access, and clinically material decision errors, and subsequently use prospective clinical outcomes where appropriate.

Sources: [E002](https://doi.org/10.1038/s41746-026-02545-1), [E038 published record](https://pubmed.ncbi.nlm.nih.gov/39466245/). Retrieval level: indexed publisher records and published PubMed record. Full independent appraisal pending.

## 3. Real-world primary care: a consequential null result

E006 is an important counterweight to reliance on reasoning benchmarks. The pragmatic trial was conducted in 16 Kenyan primary-care facilities, randomized clinical officers, and enrolled 9,691 patients managed by 103 clinical officers. The primary endpoint was a composite of treatment failure events within 14 days. The analyzed event counts were 102/4,693 (2.2%) in the assisted arm and 94/4,654 (2.0%) in control; adjusted odds ratio 0.77 (95% CI 0.55–1.08; p=0.13). The crude and adjusted contrasts differ in direction, so the adjusted estimate must not be presented as a raw event-rate reduction. The trial did not demonstrate a significant improvement on its primary endpoint. No serious adverse events were judged intervention-related; this is not evidence that rare harms are absent or that a different autonomous workflow would be safe.

Two authors held stock options in the healthcare organization. OpenAI provided in-kind cloud compute and API guidance; the published declaration states it did not participate in study design, analysis, interpretation, manuscript preparation or the publication decision. The trial is a specific implementation, population and follow-up period, not a final verdict on clinical LLMs.

A reasonable next research step is to investigate which mechanisms modify the effect: baseline care, model and interface, clinician interaction, task targeting, follow-up, and availability of recommended actions. Do not reclassify a null primary endpoint as success based on a favorable secondary or model score.

Source: [E006 PubMed abstract, figure captions and disclosures](https://pubmed.ncbi.nlm.nih.gov/42362867/). Full-text methods and independent appraisal remain outstanding.

## 4. Verification progress is worth studying

The MedVAL report E028 describes an evaluator-distillation method and reports average benchmark F1 increasing from 66% to 83% across ten language models. The task is factual consistency of generated medical text with inputs, not comprehensive clinical correctness or detection of all harmful decisions. A benchmark gain does not establish a corresponding reduction in patient harm. Nevertheless, it is directly relevant to the hypothesis that scalable verification could improve alongside generation.

Test conditional detection by material error class, actual correction, new errors introduced, common inputs, distribution shift and review burden. Evaluate independent monitors and simpler deterministic alternatives. Do not convert an average F1 score into a probability of safe clinical delegation.

Source: [E028](https://doi.org/10.1038/s41746-026-03084-5), indexed primary record; full appraisal pending.

## 5. Documentation and capacity

Indexed JAMA results E003 confirm the sample of 8,581 ambulatory clinicians, including 1,809 adopters, the reported 16-minute documentation-time reduction and the 0.49 additional weekly visits. The analysis is observational and uses distinct denominators for time and visit outcomes. Do not divide or combine these without a consistent exposure basis. The finding is compatible with several useful destinations of released time, including lower burden and additional care, but it does not establish nationwide savings.

Source: [E003](https://doi.org/10.1001/jama.2026.2253), indexed publisher record. Full extraction and confounding assessment pending.

## 6. Positive diagnostic and access evidence

The ACCESS trial E107 and the WHO coverage estimates E121/E155 were rechecked during the editorial consolidation. The ACCESS primary abstract confirms the group sizes and screening completion; its endpoint is not long-term vision. The Stringer gestational-age diagnostic study E191 and MASAI interval-cancer record E026 were located again. The MASAI direct abstract retrieval was incomplete in this pass, so do not mark its numerical results as newly verified.

## 7. Implications for all editions

Keep the central thesis ambitious: rapidly improving intelligence and verification may change which care designs are feasible. Strengthen it by explicitly distinguishing technical capability, actual use, whole-workflow effects, and patient outcomes. Publish null results and methodological debate beside favorable findings. Do not overstate the implications of either.

Search record: targeted web queries on 30 November 2026 for the exact titles or authors of E001–E003, E006, E026 and E028, and associated correspondence. No comprehensive screening, formal grading, independent review, data reanalysis or model execution. Important remaining work: obtain full text of correspondence, independently appraise primary studies, verify exact version and study-level links, and update recommendations only when evidence warrants it.
