# Core safety evidence recheck: documentation fidelity and independent judgment

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.** 9 December 2026.

Targeted AI-assisted source and passage recheck following the pinned core docket at revision 3e2716af4ad5f19e464a07b81b95e75c30cc44b7. Not independent scientific appraisal or clinical authorization.

## Retrieval and outcome definitions

Direct primary PMC12173386 HTML (Methods, Results, Discussion) and JMIR Med Inform e86474 HTML were inspected; final Qazi et al. abstract was accessible via indexed PubMed and publisher excerpts (direct full text blocked). Searches included the exact PubMed identifiers, "evaluating large language models for drafting emergency department encounter summaries", and "automation bias physicians AI literacy randomized diagnostic reasoning". Earlier preprint estimates were not substituted for the final journal report.

| Source | Population and design | What the result supports | What it does not support |
|---|---|---|---|
| E829 (C589) | 100 held-out, selected historical adult ED discharge notes; GPT-4-0613 and GPT-3.5-turbo-0613 applied to same notes | 33/100 versus 10/100 summary outputs without any of three assessed error categories; GPT-4 category rates 10% inaccurate, 42% unsupported, 47% omission | Current model error rate, aggregate sum of overlapping categories, actual harm, or comparison with human summaries |
| E829 (C590) | Same study; post-hoc severity and definition analyses | Mean potential-harm score 0.57/7 (SD 1.11); three errors rated ≥4/7. After excluding particular categories post-hoc, 47% of GPT-4 summaries error-free versus 33% originally | Observed injuries, clinically safe exclusion categories, independent replication or prespecified rate |
| E511 (C591) | 31 volunteer physicians; 7,545 drafts, 356 evaluated | 64 reviewed drafts with omissions, 41 with hallucinations, 19 with errors rated serious or imminent potential risk if uncorrected | All-draft prevalence, independently adjudicated harm, causal effect, or universal scribe quality |
| E039 (C014) | 44 physicians, completed 20-hour AI-literacy course; randomized exposure to flawed vs correct suggestions in vignettes | Adjusted reasoning score difference −14.0 percentage points (95% CI −18.9 to −9.1) | Natural error prevalence, effect of training itself, comparative benefit against unaided clinical care, clinical harm |

[^hc-e829][^hc-e511][^hc-e039]

The historical ED evaluation excludes structurally incomplete or long source notes, and patients admitted from the ED. Its reviewers used the input note as the reference; a source can itself omit or misstate facts. In the post-hoc sensitivity analysis, redacted content and plausible but undocumented advice were sometimes excluded. A summary must not represent a plausible new instruction as already issued. The intended clinical product may separately prepare an explicitly labeled proposal for qualified approval; this differs from source fidelity.

The prospective scribe pilot's 356/7,545 is an evaluation fraction, not a denominator for extrapolating serious errors to all generated drafts. In a purely hypothetical binary missing-outcome exercise assuming all 7,545 drafts are distinct eligible outputs, the 19 observed potential-severity labels and 7,189 unevaluated drafts imply crude worst-case bounds from 19/7,545 to (19+7,189)/7,545, approximately 0.25%–95.53%. This arithmetic is not an estimate of actual severity incidence, and does not address self-review misclassification. Its purpose is to show why the sample mechanism matters.

## Proposed service verification contract

Separate the source event, observed clinician statement, source note, generated assertion, unresolved evidence gap, proposed new instruction, approved clinical decision, signed documentation, communication and actual completion. In particular:

| Failure mode | Evaluation and disposition |
|---|---|
| Unsupported statement | Verify against authoritative available input; mark unsupported, not merely plausible |
| Contradiction | Preserve competing records and timeline; qualified reconciliation |
| Clinically material omission | Compare required context with source and intended task; record missingness, not negative finding |
| Interim plan substituted for final | Preserve effective times and decision status |
| Proposed follow-up represented as issued | Keep proposal separate until explicitly authorized and communicated |
| Model and reviewer agree incorrectly | Independent source-based adjudication; track correlated errors |
| Review workload becomes excessive | Evaluate completion, delays, unreviewed exceptions and ordinary-care fallback |
| Patient requests clarification | Accessible qualified contact and correction path |
| Model/version changes | Replay held-out and refreshed cases; assess affected scope and material changes |

Evaluate a credible human-documentation or conventional-template comparator, AI draft with review, and alternative source-linked checking configurations. Predefine document and episode denominators; sample both flagged and unflagged outputs, include cases with unavailable sources, estimate uncertainty at the proper cluster level and follow actual downstream outcomes. Severity judgments should have independent review and disagreement records. A reduction in editing or increase in agreement does not prove a reduction in clinical harm. Do not equate notes written with care completed.

For workflow design, compare reviewer-first and AI-first alternatives using representative tasks; deliberately perturbed cases can test detection conditional on error, but estimate naturally occurring error incidence separately. Qualified clinical authority and the receiving service remain essential. The intent is to enable safe evidence-based progress, not preserve arbitrary manual duplication or assume advanced models cannot improve.

## Passage disposition

The policy screening paragraph is qualified to describe a possible cost effect rather than an observed cost estimate; the clinician-facing and policy safety sections now cite measured error mechanisms; the public edition describes potential harm and training limitations without implying injury rates. Adjacent duplicate E038 markers were removed. All changes remain subject to actual human source and passage review.

## References

[^hc-e829]: Williams CYK, Bains J, Tang T, et al. Evaluating large language models for drafting emergency department encounter summaries. PLOS Digit Health. 2025;4(6):e0000899. https://doi.org/10.1371/journal.pdig.0000899 ; https://pubmed.ncbi.nlm.nih.gov/40526634/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12173386/ [Source record E829](../../evidence/SOURCES.md#e829).

[^hc-e511]: Taylor SL et al. Quality of Clinical Notes Created by Ambient Listening Generative AI: Pragmatic Prospective Pilot Study. JMIR Med Inform. 2026;14:e86474. https://doi.org/10.2196/86474 ; https://pubmed.ncbi.nlm.nih.gov/41996389/ [Source record E511](../../evidence/SOURCES.md#e511).

[^hc-e039]: Qazi IA et al. Automation Bias in Large Language Model-Assisted Diagnostic Reasoning among Physicians Trained in AI Literacy — A Randomized Clinical Trial. NEJM AI. 2026. https://doi.org/10.1056/AIoa2501001 ; https://pubmed.ncbi.nlm.nih.gov/42932681/ [Source record E039](../../evidence/SOURCES.md#e039).
