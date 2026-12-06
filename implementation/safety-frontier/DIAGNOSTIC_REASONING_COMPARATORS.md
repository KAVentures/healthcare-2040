# Evaluate diagnostic reasoning, workup burden and reliable clinical collaboration together

Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance. 6 December 2026. Proposed implementation and comparative research protocol; no actual clinical evaluation, validated threshold, treatment instruction, independent appraisal or authorization to deploy.

## 1. Scientific motivation

The potential of frontier systems to collect information and reconsider diagnoses is substantial. In the published sequential-diagnosis benchmark, an AI orchestration system achieved 83.2% and 80.3% accuracy in the two case collections, compared with 36.1% and 46.8% for participating generalist physicians. These comparisons concern interactive benchmark cases, not real-time bedside care, clinical harm or a validated autonomous service. All authors are listed with Microsoft affiliations.[^hc-e248]

A different controlled retrospective study compared thinking and non-thinking modes in six matched model pairs across 12 specialties. The authors report improved primary diagnostic accuracy alongside over 34% more false-positive diagnoses and roughly 40% lower reproducibility for reasoning modes. Their small collaboration evaluation (15 physicians) motivates testing structured review, but cannot establish improved patient outcomes.[^hc-e096] Neither relative change is a percentage-point change, and the false-positive diagnosis metric must not be interpreted as a measured rate of unnecessary actual treatment or testing.

In a physician vignette trial, simply offering access to an LLM did not significantly improve the prespecified reasoning score; the separate standalone model comparison was exploratory.[^hc-e038] The evidence therefore supports investigating both improved capability and the conditions under which it is translated into useful care. It does not support a universal ranking of AI versus physicians.

## 2. Research questions and comparison units

The proposed clinical service is not merely a model. It includes the patient, workflow, information access, interface, decision authority, receiving clinical services and response to mistakes. Compare within a defined local population and intended use. Keep the following arms separate; do not assume all are lawful or ethically feasible for live deployment.

| Arm | Controlled evaluation | Authorized live evaluation, if eligible |
|---|---|---|
| A: conventional | Existing resources and standard information acquisition | Routine care |
| B: AI access | Current approved assistant with usual interface | Scoped assistive workflow |
| C: structured collaboration | Same model and information, explicit independent initial assessment and discrepancy review | Approved clinical workflow with accountable professional |
| D: sequential information acquisition | Agent requests available items under explicit constraints; requests do not execute clinical actions | Initially silent observation only |
| E: alternative non-reasoning model | Matched model family and comparable data access | Only after specific authorization |
| F: reasoning model | Matched tasks, versions, information and output requirements | Only after specific authorization |

Arms need not be run simultaneously. A conventional service can include improvements to retrieval, staffing or coordination. For a model-mode experiment, fix the model family, test cases and evaluator; for a service comparison, retain realistic implementation differences as part of the intervention. Do not equate unrestricted simulator queries with clinical orders.

## 3. Measurement contract

Register the case inclusion rule before evaluation. Retain all eligible requests, including timeouts, missing-context cases and abstentions. Use a prespecified clinical reference standard with adjudication uncertainty; retain disagreement. Separate diagnoses present in the reference from plausible but unconfirmed alternatives, irrelevant alternatives and clinically harmful recommendations. Blinded review where feasible must not rely solely on a second model.

| Domain | Proposed endpoint | Denominator and caveat |
|---|---|---|
| Diagnosis | Correct primary diagnosis; appropriate differential coverage | All eligible cases; ungradable cases reported separately |
| Unjustified claims | Unsupported or clinically inappropriate diagnoses | Per eligible case and per proposed diagnosis; avoid denominator manipulation by list length |
| Reasoning reliability | Agreement of repeated runs; stability of appropriate conclusions | Fixed case/version/settings; distinguish valid multiple alternatives |
| Workup | Appropriate information requested and time to useful evidence | Requests, feasible collection, actual workup and costs kept separate |
| Clinical safety | Potentially harmful errors by prespecified severity; observed harm in appropriate live study | Exposure and follow-up window; benchmark severity is not actual harm |
| Human contribution | Correction, accepted error, new error, time and workload | Paired before/after record; independent reference and audit sampling |
| Access | Appropriate completed care and time to it | All eligible patients; include people not reached or unable to use digital route |
| Economics | Incremental net resource use and actual budget effect | Entire pathway, including downstream diagnostics, verification and alternative care |

For repeated runs, record exact model release, inference configuration, tools, available context, system instructions, output schema, timeouts and evaluation version. Do not infer independence from repeated sampling of one model. Assess agreement alongside correctness: repeatable wrong conclusions are not good outcomes.

## 4. Paired, multi-endpoint decision logic

Prespecify a clinically justified benefit endpoint, separate severe-harm criteria and balancing measures. An AI system may improve average diagnostic accuracy while increasing another kind of clinically significant error. A weighted composite may be useful for sensitivity analysis but must not silently erase prespecified safety or access requirements.

Fictional example with 100 paired cases and determinate reference labels:

| Conventional result | Reasoning-enabled correct | Reasoning-enabled incorrect | Total |
|---|---:|---:|---:|
| Correct | 60 | 10 | 70 |
| Incorrect | 20 | 10 | 30 |
| Total | 80 | 20 | 100 |

The paired table contains 100 cases: 60 + 10 + 20 + 10. Net accuracy improvement is 10 percentage points, with 30 discordant pairs. The joint table provides information unavailable from two marginal accuracy estimates alone.

Suppose separately the number of cases with an unjustified serious recommendation rises from 3 to 8. Without joint harm status, severity appraisal and a prespecified clinical rule, one cannot decide that ten more correct diagnoses offset five more such cases. Nor does a simulated serious recommendation establish an actual adverse event. Inspect discordant cases and report the two endpoints independently. A real sample-size calculation must address paired structure, uncertainty and clinically meaningful margins.

## 5. Design a clinical interface that can be assessed

Proposed sequence for a locally approved assistive workflow:

1. Record the clinician's current assessment or the actual baseline workflow without forcing a redundant entry when inappropriate.
2. Offer source-linked alternative reasoning, explicitly separating observed facts, missing evidence and proposed interpretations.
3. Identify discrepancies that might materially alter care, including an unjustified additional diagnosis or unsupported certainty.
4. Provide an authorized route for further information; the system may propose a request without being allowed to execute it.
5. Record the clinically accountable decision and reason for material divergence, proportionate to risk.
6. Verify downstream effects and route unresolved care obligations to an owner.

Compare the burden and effect of different review patterns; a workflow that requires every clinician to independently reproduce all reasoning could destroy the potential benefit. Conversely, a quick confirmation button is not verification. Evaluate errors that are accepted, corrected or newly introduced after review. Consider patient choice, time pressure, overnight staffing, language access and availability of downstream tests.

## 6. Information acquisition and cost

A model can request tests available in a retrospective record that may not be clinically obtainable at the same time in a real setting. Define request feasibility, test turnaround, resource capacity, appropriate use, missing data and patient preference independently. Record requested, ordered, performed, reported, reviewed and acted-upon tests as separate states. In simulation, disclose the available information universe and whether access is retrospective.

Fictional budget example: a workflow saves six clinician minutes per episode but adds two minutes of review and four minutes of coordination elsewhere. Net labor time in this example is zero, before skill mix, additional testing and clinical effects. A time-saving claim about the initial clinician step is true yet insufficient for a system budget claim. A model that reduces downstream unnecessary testing could still be valuable without reducing the initial encounter time. Use measured local quantities and prices rather than these illustrative numbers for actual decisions.

## 7. Staged evidence programme

- Offline: compare locked versions on representative case sets and unseen cases. Include missing information, false reassurance, false-positive diagnoses, conflicting sources and deliberately difficult cases.
- Simulation: compare interface and review workflows, including workload and response capacity. No clinical orders or changes to care.
- Silent prospective: establish feasibility and actual input coverage under approval; no influence on patient decisions.
- Controlled clinical evaluation: only authorized scope; prespecify patient outcome, clinically relevant errors, escalation, monitoring, privacy, subgroup analysis, and independent review.
- Scale and revise: version-specific outcomes and ordinary-care capacity; stop or narrow scope when review or response capacity is inadequate. A version upgrade is a new evidence question.

Proposed stress scenarios: plausible wrong top diagnosis; correct primary diagnosis plus dangerous unrelated recommendation; unavailable test; old result presented as current; discordant model runs; time pressure; absent reviewer; inaccessible patient contact; low-prevalence condition; missing or ambiguous reference label; corrupted source metadata; new model version; unanticipated clinical population; repeated requests; and disagreement that exposes a previously omitted urgent need. Record expected behavior, actual observation, uncertainty and remediation. These cases are proposed, not executed or passed.

## 8. Decision owners and deliverables

The clinical safety lead owns the severity definitions and allowed actions; the local service owner owns response capacity; the evaluation lead owns cohort, analysis and independent adjudication; procurement owns comparative total cost; patient representatives help define burden, access and communication outcomes. A release decision should state the actual evidence scope, unresolved disagreements, non-AI alternatives, version, monitoring, fallback, and authority. Publish unfavorable results and limitations. Do not assert that this protocol or any benchmark certifies clinical autonomy.

## References

[^hc-e096]: Wu S, Chen L, Fu Y et al. The accuracy-safety trade-off of large reasoning models in clinical diagnostics. Nature Communications. 2026;17:12052. https://doi.org/10.1038/s41467-026-78520-x. PubMed abstract and figure descriptions directly checked 2026-12-06; controlled retrospective research. [Canonical E096](../../evidence/SOURCES.md#e096).

[^hc-e248]: Nori H, Daswani M, Kelly C et al. Sequential diagnosis with language models. Science. 2026;394(6822):423–428. https://doi.org/10.1126/science.aeh7930. PubMed abstract and metadata directly checked 2026-12-06; controlled interactive benchmark, all authors affiliated with Microsoft. [Canonical E248](../../evidence/SOURCES.md#e248).

[^hc-e038]: Goh E et al. Large Language Model Influence on Diagnostic Reasoning: A Randomized Clinical Trial. JAMA Network Open. 2024;7(10):e2440969. https://doi.org/10.1001/jamanetworkopen.2024.40969. PubMed abstract directly checked 2026-12-06; vignette trial, not patient outcomes. [Canonical E038](../../evidence/SOURCES.md#e038).
