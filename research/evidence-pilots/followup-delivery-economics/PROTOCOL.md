# Prospective evaluation of follow-up delivery, capacity and incremental AI value

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

5 December 2026. **Protocol development draft, not registered, approved or ready for clinical enrollment.** This document specifies a proposed research design and a decision process. Local clinical and statistical investigators must select the population, outcome window, allocation unit, acceptable safety margins, sample size, consent and data-governance arrangements before any clinical exposure. No patient records belong in this public repository.

Companion documents: [follow-up delivery playbook](../../../implementation/portfolio/FOLLOWUP_DELIVERY_PLAYBOOK.md), [financing and capacity dossier](../../../implementation/portfolio/FOLLOWUP_CAPACITY_FINANCING.md), [closed-loop handoff protocol](../closed-loop-handoffs/PROTOCOL.md), [phased rollout protocol](../phased-rollout/PROTOCOL.md).

## 1. Research questions and claims to test

The primary decision is whether an AI-assisted coordination capability adds clinical and operational value beyond optimized conventional follow-up. The intervention is the complete service pathway, not the language model or a generated message in isolation.

| Question | Proposed comparison | Claim boundary |
|---|---|---|
| Can conventional reform improve appropriate follow-up? | Optimized conventional care versus existing approved care | Effect of the conventional package |
| Does AI add benefit? | Optimized conventional care with AI versus the same optimized conventional care without AI | Incremental AI package effect |
| Does the service remain safe? | Independently adjudicated clinical misses, delays and harms, plus displaced ordinary care | Setting-, version- and window-specific; no blanket safety claim |
| Does reduced review time release usable capacity? | Role-specific actual work and resource use across arms | Time saved, redeployment and cash effects distinct |
| Can the budget holder afford the service? | Actual and modeled incremental expenditures by period | Local affordability, not cost-effectiveness |
| Who benefits or loses access? | Prespecified groups, non-digital access and unaffected service cohorts | Distributional estimates with uncertainty and missingness |

The historical abnormal cancer-screening follow-up trial provides evidence for a conventional comparator, not a basis for assuming an incremental AI effect (C197).[^hc-e456] This proposed design also draws on the DECIDE-AI early clinical evaluation reporting framework and cluster-trial reporting guidance, neither of which supplies a sample size or a proof of efficacy.[^hc-e040][^hc-e547]

## 2. Choose a bounded clinical setting

Begin with one setting, such as a defined class of nonurgent outpatient test results or a specified discharge-result pathway. Do not mix materially different clinical indications, ownership boundaries, time windows or receiving services simply to increase sample size.

Before allocation or exposure:

- Define the original eligible obligation, the time at which it becomes eligible, the clinical indication, and the accountable service.
- Specify source systems and evidence that enumerate the complete cohort independently of the candidate AI's flag or task output.
- Agree the primary outcome window and clinical rubric for appropriate action, appropriate non-action, clinically justified revision, incomplete care, harm, and unresolved evidence.
- Include lawful and appropriate routes for people who do not use digital channels, require language or accessibility support, transfer, decline a proposed action or have incomplete records.
- Define what clinical responsibility remains when a patient moves between services. Do not treat a transfer request as accepted responsibility or a missed contact as patient refusal.
- Map protected ordinary care, shared clinicians, common receiving queues, staffing, model versions and data dependencies.

Investigators must document exclusions and reasons without using post-exposure information to select the primary cohort. Urgent needs follow current approved clinical routes; the research design must not delay necessary care. The data controller and clinical owners must approve actual observation and intervention scope.

## 3. Arms and fidelity

| Arm | Service package | Required comparability |
|---|---|---|
| A | Existing approved care, including every currently required safety channel | No removal of safeguards to create a contrast |
| B | Optimized conventional follow-up: independent roster, ownership, clinical review, accessible outreach, receiving coordination and reconciliation | Same relevant clinical permissions and outcome definitions as C |
| C | B plus a frozen AI-assisted capability such as authorized retrieval, draft preparation, discrepancy identification or worklist assistance | Record actual model, retrieval, prompt, interface, fallback and staff training versions |

If A and B cannot be separated safely or practically, the B-versus-C comparison alone can answer incremental AI value. It cannot estimate the full reform effect. If AI requires different staffing, information sources or clinical permissions, report that as part of the package rather than asserting the only change was AI. A factorial or other design may be justified locally to isolate a component, but this protocol does not mandate one.

Measure fidelity without conditioning the primary analysis on adoption: eligible episodes, actual exposure, version, reasons for nonuse, corrections, fallback, downtime, and relevant service capacity. Assigned care strategies include their real interruptions and nonuse. A pause does not remove prior eligible episodes.

## 4. Allocation, interference and study stages

**Preclinical:** use synthetic nonclinical effects to falsify source linkage, receipt semantics, partial effects, uncertain outcomes and inappropriate closure. Deliberately defective comparators remain isolated.

**Retrospective replay:** authorized time-pinned data, with evidence available to the candidate restricted to what was known at the decision boundary. Later evidence may be used for independent outcome adjudication, not to improve historical predictions. Quantify excluded, unlinked and unavailable records.

**Prospective silent evaluation:** no changes to clinical decisions or patient communications; assess worklist completeness, provenance, resource estimates, actual timing, human factors and independently observed outcomes. Silent evaluation does not establish a causal treatment effect.

**Early live evaluation:** only after separate authorization and local safeguards, with an appropriately scoped clinical team, stop authority, conventional fallback and independent monitoring. DECIDE-AI is relevant reporting context for early live evaluation; it is not itself a trial design or authorization.[^hc-e040]

**Comparative evaluation:** consider individual allocation if interference is manageable; otherwise use operationally separable clinical clusters with concurrent controls if justified. Map pooled queues, shared staff, common alerts and shared source updates before deciding the allocation unit. Where unavoidable interference changes the estimand, revise the design and report it rather than assuming observations are independent. If randomized phased rollout is needed, use the separate project protocol and account for calendar time, actual crossover, exposure duration and version changes. Cluster-trial reporting guidance is relevant for reporting design, assignment and participant/cluster flow.[^hc-e547]

## 5. Primary estimands and intercurrent events

Proposed effectiveness estimand: the difference between assigned strategies in the proportion of originally eligible obligations with independently adjudicated timely appropriate disposition by the prespecified window. A clinically appropriate documented non-action may count as appropriate disposition if the rubric defines and validates it; it does not count as a performed action. Define patient-level and obligation-level analyses separately and account for repeated obligations within patients.

The main contrast for AI is C minus B. B minus A is the conventional package effect. C minus A is a total package contrast, not an isolated AI effect. Specify the target population, assignment strategy, time window, outcome definition, handling of revisions or transfers, effect measure, and analysis before unmasking.

| Event during follow-up | Proposed treatment in the estimand |
|---|---|
| Clinically appropriate revision | Retain original roster entry; adjudicate the revised disposition against the rubric |
| Patient declines proposed care | Record actual choice and appropriate clinical response; do not assume completion or failure solely from refusal |
| Transfer to another service | Retain eligibility; ascertain actual ownership and outcome through authorized sources |
| New contraindication or changed indication | Independent clinical adjudication of appropriate revised decision |
| Death or other competing event | Prespecify clinically meaningful competing-event handling; do not impute completion |
| Withdrawal from research | Follow applicable approved data/consent rules; record what can lawfully be assessed and missingness |
| AI unavailable or paused | Retain assigned strategy and actual fallback/exposure record |
| Unknown action or outcome | Record uncertainty explicitly; do not convert to positive or negative outcome without an analysis assumption |

This table is a decision checklist, not a universal estimand. The final protocol must state how each event contributes to the primary outcome and why.

## 6. Independent clinical adjudication

Construct a clinician-approved reference rubric before reviewing comparative results. Use the actual original obligation, contemporaneous records, later outcome evidence with provenance, clinical reasoning, receiving records where authorized, and patient-reported evidence where appropriate. Do not define reference truth as agreement with an AI output, status field or source note alone.

Where feasible, mask adjudicators to study arm and candidate outputs. Document when masking is impossible and assess differential ascertainment. Use a prespecified double-review sample and independent disagreement resolution; retain disagreements, reasons, uncertainty and adjudication revisions. Assess reference coverage and possible missed events, not just agreement among reviewers who examined the same selected records.

Sample both closed and unresolved obligations, including records absent from AI flags. If complete review is infeasible, define an independent sampling frame, known selection probabilities, stratification, nonresponse treatment and design-weighted analysis. Record sampling weights separately from clinical severity or priority. Sample members of ordinary care that may be affected by shared staffing or queues; this is a separate outcome cohort.

## 7. Outcome dictionary and ascertainment

| Outcome | Numerator or measured quantity | Denominator / unit | Important exclusions or distinctions |
|---|---|---|---|
| Timely appropriate disposition | Independently adjudicated successes | All originally eligible obligations | Unknown retained and analyzed explicitly |
| Verified completed action | Necessary actions independently established as performed | All independently identified necessary actions | Appropriate non-action reported separately |
| Clinical miss or delay | Independently adjudicated material missed or delayed needs | Eligible obligations or patient windows as defined | Severity, time and preventability separate |
| Incorrect closure | Closed status contradicted by independently assessed actual outcome | All closed obligations and all eligible obligations, reported separately | Missing evidence not proof of incorrect closure |
| Unknown outcome | Insufficient independent evidence at cutoff | All eligible obligations | Distinguish unresolved care from missing observation |
| Patient communication | Actual appropriate contact and independently assessed understanding | All eligible communication opportunities | Include nonportal routes and nonresponse |
| Patient experience | Prespecified instrument and response | All invited and respondents separately | Satisfaction not a substitute for clinical safety |
| Staff resource use | Minutes for review, outreach, coordination, correction and fallback | Eligible obligations and staff roles, with observed coverage | Include work shifted to receiving teams |
| Ordinary-service displacement | Timely necessary care and resource use in unaffected roster | Prespecified independently enumerated ordinary-service episodes | Distinguish direct and spillover outcomes |
| Cash impact | Actual incremental payments and savings by period | Defined budget holder and time horizon | Do not include imputed payroll savings as cash |
| Resource cost | Consistently valued resources used | Defined perspective, horizon and activity | Prevent duplicate valuation of the same input |
| Access and distribution | All relevant outcomes within prespecified groups | Group-specific original denominators | Include missing and inaccessible outcomes |

No numerical clinical threshold is fixed by this draft. Local investigators and patient partners must select relevant outcomes and meaningful margins with appropriate independent review. Avoid a composite that hides serious clinical harms behind routine improvements.

## 8. Missing outcomes: transparent logical bounds before modeling

For a fixed arm and a binary outcome defined for every originally eligible obligation, suppose N = eligible obligations, Y = independently verified successes, F = independently verified non-successes, U = unknown, with N=Y+F+U. The finite-cohort success fraction lies in:

    L = Y/N
    H = (Y+U)/N

This is a logical identification interval conditional on correct eligibility and observed classifications, not a confidence interval. It does not account for sampling error, confounding, clustering, misclassification, competing-event definitions or selection bias. It does not turn unknown into a clinical failure. If adjudication uses probability sampling rather than complete enumeration, direct counts from the sampled subset do not supply these bounds for the full cohort without an appropriate sampling analysis.

For two completely enumerated arms C and B, the unadjusted finite-cohort difference is bounded by:

    [L_C - H_B, H_C - L_B]

The lower bound assigns all unknown C outcomes to non-success and all unknown B outcomes to success; the upper bound makes the opposite assignments. These are endpoint assignments consistent with the observed counts, not a clinical assumption or an adjusted treatment-effect estimate.

### Fictional example

| Arm | N | Verified success | Verified non-success | Unknown | Logical success interval |
|---|---:|---:|---:|---:|---|
| B | 1,000 | 620 | 330 | 50 | 62–67% |
| C | 1,000 | 650 | 230 | 120 | 65–77% |

Verified-success fractions differ by 3 percentage points, whereas the logical difference interval is -2 to +15 percentage points. The larger unknown fraction in C prevents concluding that C necessarily did better from these counts alone. Among only known outcomes, the proportions are 620/950 and 650/880; that comparison uses different post-observation denominators and is not the proposed primary estimand.

If m_B and m_C denote hypothetical success fractions among unknown outcomes, a sensitivity expression is:

    Delta(m_B,m_C) = (650+120*m_C)/1000 - (620+50*m_B)/1000
                   = 0.03 + 0.12*m_C - 0.05*m_B

Vary these assumptions in a prespecified, clinically informed analysis. A sign change occurs when 0.12*m_C < 0.05*m_B - 0.03. Do not claim that a plausible value or a particular missingness mechanism is established by the toy example. The example uses fictional counts, not an actual study.

The National Research Council report emphasizes design to limit missing data and explicit assumptions with sensitivity analysis.[^hc-e634] Prevention and independent ascertainment come first; statistical adjustment cannot replace missing clinical evidence. The final statistical analysis plan must address actual missingness, clustering, unequal follow-up, sampling and uncertainty using suitable methods and qualified review.

## 9. Economic and operational analysis

Use the [financing and capacity dossier](../../../implementation/portfolio/FOLLOWUP_CAPACITY_FINANCING.md) to define perspectives, time horizons and resource categories before collecting data. Record actual expenditures separately from imputed resource values. Include implementation, delivery, adaptation, downstream resource use and displaced ordinary care where relevant; Gold et al. provide methodological background for these distinctions.[^hc-e632]

Record role-specific planned and actual work, qualified capacity, existing commitments and receiving-service utilization. If review time is released, record whether it was redeployed, remained unused or changed paid hours. Do not treat every minute saved as cash or an additional appointment. If more care needs are identified, record downstream need, actual receiving ability, and any change in patient access.

For each arm report:

- incremental expenditure by budget holder and period, including fixed commitments, integration, training, maintenance, added labor, receiving services and exit;
- resource quantities and valuation methods by perspective, with a map preventing double counting;
- independently adjudicated clinical outcomes with uncertainty;
- actual staffing and receiving capacity, and effects on other necessary care;
- distribution of patient, caregiver and staff burdens.

Budget impact should use locally relevant population, uptake, intervention mix, costs and alternative scenarios, in line with ISPOR methodological guidance.[^hc-e652] Economic reporting can draw on CHEERS-AI where applicable; reporting compliance does not establish economic value.[^hc-e268]

Do not infer value from total resource cost alone when completed care differs. Report outcome and resource differences together. Any incremental cost-effectiveness ratio needs an explicitly defined outcome, perspective, uncertainty and clinical relevance; this draft does not choose a willingness-to-pay threshold.

## 10. Statistical analysis and sample size

Prespecify the primary contrast, effect scale, target population and estimand. Report absolute counts, denominators, effect estimates and appropriately constructed uncertainty intervals. Use a method that reflects the allocation and observation design, including cluster and recurrent-patient correlation, unequal cluster sizes and sampling weights as applicable. Plan for small numbers of clusters, contamination, calendar-time effects, changing versions and multiplicity. Avoid treating obligations, messages and adjudicator ratings as independent patients.

If both superiority for effectiveness and a safety margin are proposed, specify how those questions are jointly interpreted, what harms are measured, and the evidence required before exposure. Absence of a statistically significant harm difference is not a demonstration of noninferiority. A qualified statistician and clinical team must choose meaningful margins, expected baseline rates, intracluster correlation and sample-size methods using local evidence; no simulated context count is relevant to this calculation.

Plan sensitivity to missing observations, alternative clinically defensible outcome definitions, contamination, source linkage failure and differential adjudication. Report subgroup denominators and uncertainty rather than asserting equality or inequality from small unstable estimates. Any per-protocol or received-treatment analysis requires an explicit causal interpretation and assumptions; otherwise report it descriptively.

## 11. Safety, data governance and stopping

Before exposure, appoint independent safety oversight and accountable clinical/service owners. Define adverse event categories, escalation and rescue routes, monitoring frequency, evidence required for restart, and authority to pause without waiting for commercial approval. Preserve ordinary care, patient choice and conventional communication. Set operational and clinical safety limits locally with appropriate review; no numerical limits are implied here.

Protect data through locally approved lawful access, purpose restriction, minimum necessary information, controlled linkage, logging, retention and incident handling. Establish how independent adjudicators access sufficient evidence without uncontrolled copying. No patient-level data or secret credentials belong in the repository. Synthetic examples are for isolated test environments.

A stop, correction or fallback becomes part of the observed implementation strategy. Retain the original roster, actual exposure, unresolved obligations and relevant outcome evidence subject to lawful data rules. An observed technical failure must not prevent necessary clinical action by the responsible team.

## 12. Decision to progress or scale

| Gate | Evidence before progressing | If not demonstrated |
|---|---|---|
| Research readiness | Local protocol, source inventory, independent review, required approvals | No clinical exposure |
| Silent readiness | Reliable enumeration, provenance, actual workflow fit, human-factor and capacity evidence | Revise and reevaluate |
| Early live readiness | Authorized scope, safe fallback, monitoring and independent oversight | Remain within current approved care |
| Comparative benefit | Prespecified outcome and safety evidence, appropriate uncertainty and independent adjudication | No benefit or safety claim |
| Affordability | Actual incremental budget and credible local scenario analysis | Revise or defer investment, not necessary care |
| Capacity and distribution | Receiving ability, ordinary-service outcomes, accessible routes and burden | Protect affected services and reassess |
| Transportability | New setting, population, contract, version and actual resources evaluated | Restrict claim to demonstrated scope |

The dossier should contain a protocol and analysis plan, source and authority map, participant/obligation flow, arm/version record, outcomes and missingness report, resource and budget ledger, actual safety and access results, patient and staff feedback, and independent review record. Preserve negative results and uncertainties. Final author approval and independent appraisal remain separate from this AI-assisted draft.

## 13. Access and communication extension

Use the [equitable follow-up access playbook](../../../implementation/portfolio/EQUITABLE_FOLLOWUP_ACCESS.md) to define actual supported routes, qualified language support, accessible formats, patient choice and receiving capacity. Prespecify group-level clinical outcomes and missingness without using portal uptake as eligibility or conditioning primary estimates on response. Do not withdraw clinically necessary accommodations for a study contrast. Independently assess communication quality, appropriate disposition, burden, ordinary-care displacement and unresolved needs. The playbook contains eighteen proposed isolated fault scenarios and scoped source references; it is not clinical exposure authorization.

## References

[^hc-e040]: Vasey B, Nagendran M, Campbell B, et al. Reporting guideline for the early-stage clinical evaluation of decision support systems driven by artificial intelligence: DECIDE-AI. Nat Med. 2022;28:924–933. https://doi.org/10.1038/s41591-022-01772-9. [Canonical E040](../../../evidence/SOURCES.md#e040). Publisher indexed guideline scope rechecked 2026-12-05; reporting context only.
[^hc-e456]: Atlas SJ et al. A Multilevel Primary Care Intervention to Improve Follow-Up of Overdue Abnormal Cancer Screening Test Results: A Cluster Randomized Clinical Trial. JAMA. 2023;330(14):1348–1358. https://doi.org/10.1001/jama.2023.18755. [Canonical E456](../../../evidence/SOURCES.md#e456). Previously source-checked conventional intervention, no AI-effect inference.
[^hc-e547]: Campbell MK, Piaggio G, Elbourne DR, Altman DG; CONSORT Group. CONSORT 2010 statement: extension to cluster randomised trials. BMJ. 2012;345:e5661. https://doi.org/10.1136/bmj.e5661. [Canonical E547](../../../evidence/SOURCES.md#e547). Indexed publisher design and reporting passages rechecked 2026-12-05; reporting context, not a substitute for contemporary local protocol review.
[^hc-e634]: National Research Council. The Prevention and Treatment of Missing Data in Clinical Trials. Washington, DC: National Academies Press; 2010. https://doi.org/10.17226/12955. [Canonical E634](../../../evidence/SOURCES.md#e634). Official publisher summary and indexed chapters on analysis and sensitivity rechecked 2026-12-05.
[^hc-e632]: Gold HT, McDermott C, Hoomans T, Wagner TH. Cost data in implementation science: categories and approaches to costing. Implement Sci. 2022;17:11. https://doi.org/10.1186/s13012-021-01172-6. [Canonical E632](../../../evidence/SOURCES.md#e632). PMC Abstract and cost category/analysis passages rechecked 2026-12-05.
[^hc-e652]: Sullivan SD, Mauskopf JA, Augustovski F, et al. Budget impact analysis-principles of good practice. Value Health. 2014;17(1):5–14. https://doi.org/10.1016/j.jval.2013.08.2291. [Canonical E652](../../../evidence/SOURCES.md#e652). PubMed record and Abstract Results/Conclusions checked 2026-12-05.
[^hc-e268]: Consolidated Health Economic Evaluation Reporting Standards for Interventions That Use Artificial Intelligence (CHEERS-AI). Value Health. 2024. https://doi.org/10.1016/j.jval.2024.05.006. [Canonical E268](../../../evidence/SOURCES.md#e268). Publisher-indexed and EQUATOR records rechecked 2026-12-05; direct PMC access blocked.

No independent appraisal, trial registration, institutional authorization or clinical and economic effect estimate is claimed.
