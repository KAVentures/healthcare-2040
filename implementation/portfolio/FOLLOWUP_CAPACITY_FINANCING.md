# Financing closed-loop follow-up: capacity, budget impact and value

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

5 December 2026. Research and implementation proposal, not a local staffing standard, financial forecast, clinical protocol or demonstrated economic evaluation.

This companion to the [follow-up delivery playbook](FOLLOWUP_DELIVERY_PLAYBOOK.md) translates the goal of accountable care into a decision dossier for finance leaders, clinicians, operations teams and patient partners. It distinguishes money paid, resources used, capacity released and outcomes achieved. The [synthetic arithmetic laboratory](../../research/simulations/followup-capacity-financing/README.md) provides falsifiable examples, not predicted savings.

## 1. Decide what the budget is buying

An AI-enabled service may reduce the time required to find and organize information. That is a plausible design objective, not an established local result. Even if it succeeds, the remaining work may include clinical assessment, patient communication, accessible interpretation, arranging tests, obtaining receiving-service capacity and independently confirming completion. The relevant intervention is the whole service.

Separate four decisions:

| Decision | Question | Required evidence |
|---|---|---|
| Clinical benefit | Does more necessary care actually happen, with acceptable safety? | Comparative independently adjudicated outcomes |
| Affordability | Can the actual budget holder fund the cash changes in each period? | Local population, uptake, contracts, expenditures and commitments |
| Resource value | What alternative uses of staff time and other resources become possible or are displaced? | Measured time, role-specific capacity, opportunity cost and actual redeployment |
| Distribution | Who receives the benefits, who bears the workload and who might lose access? | Role-, site-, channel- and patient-group-specific results |

The ISPOR budget-impact guidance addresses local population, uptake, changing intervention mix, costs and scenario validation.[^hc-e652] Implementation-cost methodology distinguishes implementation, intervention and later consequences, with an explicit perspective and time horizon.[^hc-e632] CHEERS-AI concerns reporting economic evaluations of interventions using AI; compliance with a checklist does not establish value or safety.[^hc-e268]

## 2. Establish two separate accounts

**Cash account:** Record incremental actual expenditure and receipts from the budget holder's perspective. Examples are paid subscriptions, integration invoices, added staffing or overtime, consumables, cancellation charges and contracted services. Separate existing committed payroll from new expenditure. Do not book a reduced task duration as money saved unless a specific actual expenditure changes.

**Resource account:** Record actual inputs consumed regardless of whether they create additional cash expenditure. Include funded staff time, service slots, equipment availability, coordination, training, independent evaluation and support. Value resources using a prespecified locally appropriate method and avoid adding the same payroll cost again as an incremental cost. The cash account is not a second summand of total economic cost; some items appear in both ledgers for different decision questions.

| Field | Cash ledger | Resource ledger |
|---|---|---|
| Salaried physician saves 5 minutes | Zero immediate cash change unless contract or paid hours change | Five minutes available in the relevant skill category, if actually released |
| Additional temporary coordination staff | Actual wage and related expenditure | Actual hours used, valued consistently |
| Additional follow-up appointment | Actual additional payment or consumables, if incurred | Actual occupied slot and required staff/equipment resources |
| AI subscription | Contracted payment by period | Include service input once at appropriate valuation |
| Implementation training | Incremental payment or overtime if any | Actual training and displaced work hours |
| Patient travel or time | Include only if paid by the specified budget holder | Report separately in patient/societal perspective as appropriate |
| Unused released time | No automatic cash benefit | Report observed capacity release; do not assume redeployment |
| Correction, downtime or exit | Actual contractual and operational expenditure | Actual resources used and displaced |

Do not double count an externally purchased appointment's all-inclusive price and all the staff/equipment inputs already priced within it. Document valuation basis for each input. Cost categories and phases should be declared before data collection.[^hc-e632]

## 3. Measure capacity by qualified resource and interval

Define a resource vector by role, skill, location, receiving system and actual period. For resource j, let:

- K_j be independently established available qualified capacity.
- O_j be protected ordinary-service demand, including existing commitments.
- S_j be screening, initial review or other unavoidable work for the eligible cohort.
- a_gj be the incremental resource requirement per appropriately completed follow-up in group g.
- x_g be the number of completed follow-up actions in group g.

A planning gate is O_j + S_j + sum_g a_gj x_g <= K_j for every resource dimension. An aggregate monetary surplus does not satisfy this gate. A saved physician minute is not automatically a receiving appointment, nursing minute or interpreter hour. Time released on one shift may not be usable on another shift. The formula is a deterministic planning simplification; actual clinical priority, demand, uncertainty, patient choice, queues and changing authority need separate assessment.

At the decision boundary, use local measurement rather than an invented average. Map each resource to its owner and time window. Record planned and actual work separately, including interruptions, unsuccessful contacts, corrections and escalation. Estimate whether any proposed redistribution is legally, clinically and operationally permissible. Retain the conventional route for urgent and unresolved needs.

## 4. Worked example: why cheaper review may not buy more care

All values below are invented accounting units, not SEK, actual costs, expected treatment effect or a recommended allocation.

A cohort contains 1,000 obligations in two abstract groups (800 and 200). Both arms have identical stipulated opportunities ready for follow-up. Conventional review consumes 11,200 minutes; AI-assisted review consumes 7,200 minutes, an assumed release of 4,000. Ordinary work consumes a further 1,800 review minutes, 1,200 coordination minutes and 240 receiving slots. Total capacity is 15,000 review minutes, 4,100 coordination minutes and 380 slots. The available incremental cash budget is 3,500 units. AI costs an additional fixed 1,800 units; each completed follow-up uses an additional cash expense of 20 units. The slot resource valuation is a separate imputed value of an existing funded service slot, not the same incremental expense.

The planning model stipulates 96 and 24 ready opportunities, completes in batches of five and applies an illustrative minimum one-fifth group share among completed actions. This artificial share is not a clinical triage or equity rule. In actual care, clinical priority, individual rights, need, access and lawful local processes must determine allocation.

| Outcome | Conventional | AI-assisted |
|---|---:|---:|
| Initial review minutes including ordinary work | 13,000 | 9,000 |
| Maximum modeled completions | 100 | 85 |
| Incremental cash spent | 2,000 | 3,500 |
| Total modeled resource value, including ordinary baseline | 22,060 | 19,180 |

This scenario's AI arm releases review time yet completes fewer opportunities because the fixed fee reduces the remaining cash available for follow-up. The lower total resource valuation is partly explained by fewer completions and is not proof of greater efficiency or better value.

In a contrasting scenario with review capacity exactly 13,000 and zero AI fee, the conventional arm cannot add a follow-up batch while the AI arm can complete 80 stipulated opportunities given 80 available receiving slots. That is an existence example under particular fictional assumptions, not a predicted effect.

## 5. Derive a transparent threshold, then test its scope

If the only additional expense is a fixed fee F and a constant cash cost c>0 per completed action, an incremental budget B permits at most floor((B-F)/c) actions, provided B>=F. With a batch size q, the cash-only upper bound is q floor((B-F)/(cq)). The overall maximum is no greater than this bound, because capacity and opportunity constraints also apply.

A proposed fee is affordable for a planned count x only if F <= B-cx under these assumptions. This is not a willingness-to-pay threshold, a cost-effectiveness threshold or a recommendation about an actual supplier. If fees depend on activity, staff costs are added, prices vary by group or some expenditure is already included elsewhere, replace this expression with the actual cost schedule. If the planned count is not clinically appropriate or achievable, affordability does not make it desirable.

For locally observed incremental outcomes, report the incremental cash impact and incremental resource cost separately, alongside the absolute clinical outcome difference and uncertainty. If a cost-per-additional-outcome ratio is used, state the perspective, horizon, outcome, and uncertainty. When outcomes are equal, worse, unknown, or not comparable, do not claim a positive cost-effectiveness result from a favorable ratio. A full cost-effectiveness evaluation would require relevant clinical endpoints and appropriate methods; this planning example does not supply them.

## 6. Data collection specification

Use a pseudonymous local episode identifier, source provenance, eligible roster and approved time boundaries. No identifiable patient records belong in this public repository.

| Measure | Collection approach | Interpretation |
|---|---|---|
| Eligible volume | Independently enumerate before AI flags | Include unflagged and nonportal cases |
| Staff time | Sample or record actual work by role and task | Include corrections, coordination, training and idle constraints |
| Receiving capacity | Verify actual slots/resources, commitments and availability | Do not use advertised capacity alone |
| Actual incremental expenditure | Reconcile contracts, invoices and staffing records | Separate actual payment and imputed resource value |
| Opportunity counts | Independent clinical adjudication of appropriate needs and readiness | Do not infer clinical indication from AI flag |
| Completed care | Independent adjudication against local rubric and cutoff | Include appropriately revised disposition as defined; keep unknown separate |
| Ordinary-service outcome | Sample a prespecified unaffected-care roster | Assess displacement |
| Access | Prespecified groups, nonresponse, accessible channels | Avoid treating portal engagement as need or ability |
| Patient burden | Time, travel, communication effort and experience | Report separately by perspective |

Specify who collects each field, its availability at decision time, missingness reason, unit and cost valuation method. Record model, source, workflow and contract version. Use the same ascertainment approach across arms as far as feasible, with independent review of differential ascertainment. Define clinical safety, patient choice, and appropriate deadlines locally before exposure.

## 7. Sensitivity and decision rules

Construct alternative scenarios that reflect plausible local variation in eligible population, uptake, workload, staffing, skill mix, receiving capacity, payment and downstream use. The budget-impact guidance recommends locally relevant inputs and decision-maker scenarios with verified calculations.[^hc-e652] Use scenario ranges grounded in actual measurement, not this example's values. Where evidence is missing, label unknown rather than assuming a favorable value.

For each scenario, report the current approved workflow, optimized conventional coordination and the same optimized workflow plus AI. Compare both incremental reform and incremental AI. Preserve ordinary care, and do not assume every saved minute is redeployed. If an AI arm completes fewer appropriate actions, assess why rather than relabeling reduced activity as efficiency. If more needs are identified than the receiving service can handle, finance and evaluate the additional pathway before scaling.

| Result pattern | Proposed decision response |
|---|---|
| Better outcome and acceptable resource use | Evaluate uncertainty, safety, local affordability and transferability before scale |
| Lower resource use, equal outcomes | Investigate realized time release, actual cash impact and safety; equality of point estimates is not equivalence |
| More digital flags but no more completed care | Diagnose receiving capacity, clinical appropriateness and follow-up gaps |
| Higher expenditure and better outcomes | Make an explicit value and affordability decision; no universal answer |
| Fewer outcomes despite lower resource use | Investigate unmet need and selection; do not reward reduced activity alone |
| Uncertain or differentially missing outcome evidence | Continue approved care and resolve ascertainment before efficacy claims |

No modeled counts justify withholding necessary care. The decision table concerns evaluation of a candidate investment, not bedside prioritization.

## 8. Commissioning and governance

**Before procurement:** name the budget holder, responsible clinician and receiving-service owner. Inventory contracts, qualified resource availability, current clinical outcomes, conventional workflow improvements and independent verification capability. Require transparent cost scope, data access, exit arrangements and local validation.

**During silent evaluation:** track time spent and released, actual work transferred across services, unanticipated needs, inaccessible records, false closure and downstream capacity. Measure actual costs independently of vendor-provided estimates. A clinical pilot requires separate authorization, independent review, established safeguards and stop authority.

**Before scale:** review complete outcome and cost evidence, patient experience, access and harm, ordinary-care displacement, model and workflow versions, uncertainty and local capacity. Update the affordability analysis with real utilization and negotiated contracts. Do not extrapolate a pilot to another region without checking the actual receiving pathway.

**During operation:** monitor new needs, backlog, actual work and costs, clinical outcomes and safety across versions. Reevaluate when supplier terms, staffing, source quality or clinical policy changes. Maintain a conventional service route and a funded plan for downtime, correction and exit.

## 9. Minimum finance-and-clinical dossier

The local dossier should contain: an original eligible roster; clinical scope and approved comparator; resource and cash ledgers; cost-category map preventing double counting; measured qualified capacity and protected ordinary work; independent outcome plan; scenario and uncertainty rationale; explicit clinical and equity safeguards; actual contract and staffing assumptions; decision and review record; monitoring and exit plan.

Economic reporting should state which costs and perspectives were included, why, and how the analysis can be reproduced. CHEERS-AI is relevant reporting context, not a validated economic model for this service.[^hc-e268] No clinical efficacy, safety threshold, reimbursement recommendation or independent appraisal is claimed.

## 10. Prospective evaluation companion

Use the [proposed prospective protocol](../../research/evidence-pilots/followup-delivery-economics/PROTOCOL.md) and [local measurement specification](../../research/evidence-pilots/followup-delivery-economics/MEASUREMENT.md) to define the clinical comparison, independent reference, missingness analysis, and resource/cash evidence before evaluation. No fictional planning parameter is a clinical or economic estimate; the protocol requires local design, review and authorization.

## References

[^hc-e652]: Sullivan SD, Mauskopf JA, Augustovski F, et al. Budget impact analysis-principles of good practice: report of the ISPOR 2012 Budget Impact Analysis Good Practice II Task Force. Value Health. 2014;17(1):5–14. https://doi.org/10.1016/j.jval.2013.08.2291. [Canonical E652](../../evidence/SOURCES.md#e652). PubMed record and Abstract Results/Conclusions checked 2026-12-05; full report appraisal pending.
[^hc-e632]: Gold HT, McDermott C, Hoomans T, Wagner TH. Cost data in implementation science: categories and approaches to costing. Implement Sci. 2022;17:11. https://doi.org/10.1186/s13012-021-01172-6. [Canonical E632](../../evidence/SOURCES.md#e632). PMC Abstract, cost categories and analysis/reporting passages rechecked 2026-12-05; methodological context, independent appraisal pending.
[^hc-e268]: Consolidated Health Economic Evaluation Reporting Standards for Interventions That Use Artificial Intelligence (CHEERS-AI). Value Health. 2024. https://doi.org/10.1016/j.jval.2024.05.006. [Canonical E268](../../evidence/SOURCES.md#e268). Publisher-indexed and EQUATOR records rechecked 2026-12-05; direct PMC access blocked. Reporting guidance only.
