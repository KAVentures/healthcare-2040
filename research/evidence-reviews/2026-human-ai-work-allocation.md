# Human–AI task allocation — review 03

29 November 2026 | Targeted evidence synthesis for #7 and #18 | AI-assisted; independent review pending

## The design question

The future unit of analysis is a task within a workflow, not an entire occupation or a generic model score. A physician, nurse, patient, AI system or deterministic software may each have a different comparative advantage depending on required information, physical action, uncertainty, consequence, preferences and accountability.

This framework deliberately permits greater AI delegation where evidence supports it. It also rejects the assumption that adding a human always eliminates a model failure, or that removing review is inherently safe.

## Evidence on collaboration

Goh et al. (E038, https://doi.org/10.1001/jamanetworkopen.2024.40969) randomized 50 physicians to use a large language model with conventional resources or conventional resources alone on clinical reasoning cases. Access to the model did not significantly improve the physicians' diagnostic reasoning in that study, whereas the standalone model performed better than both physician arms. This was controlled reasoning work, not live autonomous diagnosis. [^hc-e038]

The 2026 collaborative-workflow trial E002 (https://doi.org/10.1038/s41746-026-02545-1) provides evidence that the arrangement of clinician and AI contributions can affect reasoning scores. Compare it with E038 using model generation, case set, scoring, interaction order and training as possible effect modifiers. The studies do not establish which arrangement maximizes real patient benefit. [^hc-e002][^hc-e038]

Qazi et al. (E039, https://doi.org/10.1056/AIoa2501001) randomized 44 Pakistani physicians who had completed an AI-literacy program to clinical vignettes with correct or partly deliberately erroneous AI suggestions. The adjusted composite reasoning difference for the erroneous-suggestion group was -14.0 percentage points (95% CI -18.9 to -9.1). This is an experimental demonstration of vulnerability to erroneous advice, not a population-wide estimate of the prevalence or impact of naturally occurring LLM errors. Training alone is not a sufficient safety architecture. [^hc-e039]

The earlier review discusses model-based text checking (E028). Its benchmark improvements support investigating automated assurance as a complementary technology. The value of automated monitors must be evaluated on the precise error classes and populations that matter; same-family models may share failure modes. Clinical accountability and regulatory permission are separate questions. [^hc-e028]

## Hypothesis space

- **Assistive workflow:** clinician owns the task, AI drafts or retrieves. Compare output correctness, burden and whether suggestions change decisions.
- **Independent parallel workflow:** clinician and AI generate assessments separately before reconciliation. Test whether independence reduces anchoring at acceptable cost.
- **AI-first workflow:** AI generates a structured preliminary assessment; clinicians focus on checking uncertainty, missing data and exceptions. Compare against conventional and independent-first alternatives.
- **Bounded delegation:** permitted AI or deterministic system executes validated actions inside explicit scope, with monitoring and accessible escalation.
- **Human-first preference:** preserve clinician-led or patient-chosen interactions when relationship, physical examination, consent or complexity is central.

Do not select a universal winner. Design the comparative study to allow any architecture to win on a defined task. Measure accuracy, residual severe errors, time, rework, patient experience, escalation completion and inequality. A technically stronger model may still fail when information is missing, workflows are poorly integrated or the patient cannot access the next service.

## Workforce transition research

Distinguish tasks eliminated by simplification, tasks accelerated by automation, tasks delegated within scope, tasks expanded due to unmet need, and new tasks (assurance, patient navigation, integration, recovery). Analyze whole-team rather than physician-only workload, with paid and unpaid time separately recorded. Include nursing, administrative, allied-health and community staff.

Do not infer a predictable employment reduction from minutes saved. Demographic demand, unmet need, role restrictions, training and organizational choices may determine whether time becomes care, rest, shorter waits, cost savings or different work. Avoid imposing productivity quotas before measuring safe capacity. Monitor continuity and retained competency.

## Study protocol sketch

Pre-register a task taxonomy, patient eligibility, primary harm/benefit endpoints, intended use and comparator. In simulation, challenge each arm with missing, conflicting and misleading information, naturally occurring errors and predesigned stress cases. Preserve patient privacy and do not use unsafe suggestions in live care. Assess both errors corrected and new errors introduced by review; include false alarms, timeout, unresolved escalation and recovery quality.

For live implementation, move through shadow testing and appropriate approval into a prospective bounded pilot. Randomize at the appropriate clinician or service level where possible; account for contamination, time trends and repeated measures. Use blinded independent adjudication, monitor severe outcomes and report confidence intervals. Do not equate absence of statistical significance with equivalence. Set noninferiority margins through clinical and patient consultation, not retrospectively to obtain a favorable conclusion.

## Implementation frameworks to build on

DECIDE-AI (E040, https://pmc.ncbi.nlm.nih.gov/articles/PMC9116198/) addresses early live evaluation of decision support. SALIENT (E041, https://doi.org/10.1093/jamia/ocad088) integrates research reporting with stages of clinical implementation. FAIIR-H (E042, https://doi.org/10.1038/s41746-026-02705-3) synthesizes barriers and facilitators; FAIR-AI (E043, https://pubmed.ncbi.nlm.nih.gov/40790350/) offers review and monitoring resources. NHS England publishes lessons for real-world AI evaluations (E044). These are existing frameworks, not novel Healthcare 2040 contributions. Compare their applicability in the next review. [^hc-e040][^hc-e041][^hc-e042][^hc-e043][^hc-e044]

## Limitations and search log

Targeted search on 29 November 2026 for clinician-AI diagnostic randomized trials, automation bias and implementation frameworks. Abstracts and selected publisher results were inspected. No registered screening protocol, independent extraction or formal GRADE assessment. The examples cannot determine the safe level of autonomy for a particular patient, action or model. Extend to nursing tasks, patient preferences, routine monitoring, long-horizon agents, physical care and legal scope. See the shared evidence register and implementation toolkit.

## References

Source identities are reproduced from the canonical evidence register. Existing access and appraisal limitations are unchanged; this structural migration is not a new appraisal or a complete audit of uncited prose.

[^hc-e002]: Everett et al. From tool to teammate in a randomized controlled trial of clinician-AI collaborative workflows for diagnosis. npj Digital Medicine (2026). https://doi.org/10.1038/s41746-026-02545-1 [Source record E002](../../evidence/SOURCES.md#e002).

[^hc-e028]: Aali et al. Toward expert-level medical text validation with language models. npj Digital Medicine (2026). https://doi.org/10.1038/s41746-026-03084-5 [Source record E028](../../evidence/SOURCES.md#e028).

[^hc-e038]: Goh et al. Large Language Model Influence on Diagnostic Reasoning: A Randomized Clinical Trial. JAMA Network Open (2024). https://doi.org/10.1001/jamanetworkopen.2024.40969 [Source record E038](../../evidence/SOURCES.md#e038).

[^hc-e039]: Qazi et al. Automation Bias in Large Language Model-Assisted Diagnostic Reasoning among Physicians Trained in AI Literacy — A Randomized Clinical Trial. NEJM AI (2026). https://doi.org/10.1056/AIoa2501001 ; https://pubmed.ncbi.nlm.nih.gov/42932681/ [Source record E039](../../evidence/SOURCES.md#e039).

[^hc-e040]: Reporting guideline for the early stage clinical evaluation of decision support systems driven by artificial intelligence: DECIDE-AI (2022). https://pmc.ncbi.nlm.nih.gov/articles/PMC9116198/ [Source record E040](../../evidence/SOURCES.md#e040).

[^hc-e041]: Implementation frameworks for end-to-end clinical AI: derivation of the SALIENT framework (2023). https://doi.org/10.1093/jamia/ocad088 [Source record E041](../../evidence/SOURCES.md#e041).

[^hc-e042]: Framework for artificial intelligence implementation research in healthcare: synthesizing current evidence on barriers and facilitators (FAIIR-H, 2026). https://doi.org/10.1038/s41746-026-02705-3 [Source record E042](../../evidence/SOURCES.md#e042).

[^hc-e043]: A practical framework for appropriate implementation and review of artificial intelligence (FAIR-AI) in healthcare (2025). https://pubmed.ncbi.nlm.nih.gov/40790350/ [Source record E043](../../evidence/SOURCES.md#e043).

[^hc-e044]: NHS England. Planning and implementing real-world artificial intelligence (AI) evaluations: lessons from the AI in Health and Care Award. https://www.england.nhs.uk/long-read/planning-and-implementing-real-world-ai-evaluations-lessons-from-the-ai-in-health-and-care-award/ [Source record E044](../../evidence/SOURCES.md#e044).
