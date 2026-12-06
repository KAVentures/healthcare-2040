# Integrated multimorbidity care, competing goals and treatment burden

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Targeted evidence extraction and original service proposal. Not a systematic review, independent appraisal, clinical guideline, medical advice or deployment authorization.

## Research question and retrieval

Can an AI-native health system coordinate care around the person rather than optimize separately for every diagnosed disease? Can it improve meaningful health outcomes without transferring administrative and clinical work to patients, caregivers or already constrained primary care?

Targeted web searches on 6 December 2026: "multimorbidity patient centred care 3D randomized trial Lancet 2018 Salisbury quality of life treatment burden"; "multimorbidity patient priorities care nonrandomized trial treatment burden older adults Tinetti JAMA internal medicine 2019"; "patient priorities aligned care 2024 264"; "multimorbidity interventions systematic review 2025 cmaf085"; "NICE multimorbidity NG56 treatment burden individualised management plan". Included a pragmatic randomized conventional comparator, two contrasting nonrandomized priorities-care studies, an updated systematic review and official guidance. The primary-source indexed results and bibliographic identity were checked; direct publisher and PMC HTML access was restricted. No exhaustive retrieval, duplicate screening, pooled reanalysis, independent clinical appraisal or certainty reassessment. The latest review found in this targeted search is not asserted to be the latest published review.

## Evidence and counterweights

| Claim | Finding | Limits |
|---|---|---|
| C312 | 3D trial: 1,546 people, 33 practices; 15-month adjusted EQ-5D-5L difference 0.00 (95% CI −0.02 to 0.02), P=.93; improved patient-centered measures | No demonstrated quality-of-life or treatment-burden benefit; not an AI trial |
| C313 | 2019 nonrandomized trial, 366 older adults: reported better treatment-burden change and different documented care activity | Residual confounding; no universal deprescribing target |
| C314 | 2024 nonrandomized trial, 264 older adults: no significant differences in treatment burden, shared medication decision-making or nonhealthy days | Not equivalence; numeric intervals withheld because indexed text was internally ambiguous |
| C315 | Updated 2025 review: 33 studies (12,569 participants); 26 pooled (9,449); little clear benefit for most primary outcomes | Heterogeneity, outcome-specific uncertainty, sparse cost evidence |
| C316 | Coordination plus self-management: hospitalization occurrence OR 0.56 (0.39–0.81; 497 people, two RCTs); outpatient visits +0.38/year (0.17–0.59) | Separate pooled endpoints and subsets; review-author moderate certainty; no proven substitution or cash saving |
| C317 | NICE NG56: individualized goals, treatment burden, management plan and coordination responsibility | Guidance, not clinical AI evidence or universal legal duty |

[^hc-e665][^hc-e666][^hc-e667][^hc-e668][^hc-e669]

The 2025 review included earlier-review studies, so do not sum studies across the two reviews as independent evidence. Individual trials within a review are not additional independent observations of the pooled effect. The 2019 and 2024 reports are nonrandomized and can differ in participants, delivery and outcomes. No numeric comparison of their effects is attempted. The conventional evidence is a reason to take coordination seriously, and an equally important reason to test whether an AI layer produces incremental value rather than assume it. A better experience may matter independently of a measurable short-term quality-of-life change; report both. [^hc-e665][^hc-e666][^hc-e667][^hc-e668]

## The shared longitudinal plan: proposed architecture

The longitudinal plan is an accountable clinical record, not a generated summary with implied authority. Distinguish:

| Element | Minimum semantics | Ownership |
|---|---|---|
| Current conditions | Source, date, verification state, uncertainty, relevant trajectories | Responsible clinical team |
| Therapies and actual use | Prescribed versus reported use, indication, benefit, adverse effects, monitoring, discrepancies | Prescribing/reconciling team |
| Patient goals | Stated preferences, relative importance, changes, uncertainties, support requested | Patient; clinician facilitates documentation |
| Recommendations | Source/version, target population, comparator, expected benefit and harm, time horizon | Clinical evidence steward |
| Conflicts | Competing recommendations, interacting therapies, monitoring or capacity conflicts, relevant missing information | Named qualified reviewer |
| Authorized decision | Agreed action or reason for deferral, authority, consent process as applicable, monitoring and review | Responsible clinician/team |
| Execution obligation | Receiving service, due window, acceptance, completion, unresolved status, escalation | Sending and receiving teams per agreed transfer |
| Patient-accessible plan | Plain-language explanation, contact, accessible alternative and correction route | Service owner |

A plan's evidence, goals, recommendation and authorization objects are separate. A model can propose a conflict resolution but cannot silently rewrite the medication list or convert a suggestion into an order. Every proposed intervention must have a defined intended use, local clinical review, data-access authorization and appropriate safety evaluation. Keep conflicting records visible until reconciled. Use person and encounter identity checks, time-indexed source evidence and signed version histories; this is a design proposal, not a specified interoperability standard. See the [existing decision-support framework](2026-informed-choice-and-ai-decision-support.md).

### Conflict-resolution workflow

1. Confirm the conflict is genuine: check dates, actual therapy, duplicated conditions, source validity and patient-specific contraindications or information gaps.
2. Establish what is clinically urgent and cannot safely wait for a review. Route immediately according to existing local procedures.
3. For nonurgent decisions, compare clinically reasonable alternatives with the patient's goals, applicability of evidence, likely time to benefit, adverse effects and feasibility.
4. Escalate unresolved conflicts to the qualified clinician or multidisciplinary team with the authority to decide. Do not average incompatible recommendations or invent a common utility value.
5. Discuss the agreed plan in accessible language, including remaining uncertainty. Preserve the patient's right to ask questions and defer a preference-sensitive choice when appropriate.
6. Reconcile downstream orders and appointments; document monitoring and action ownership. If responsibility crosses teams, require explicit acceptance and closure evidence.
7. Reassess after significant changes, at the agreed interval or when the patient reports a new concern. Avoid software-generated repeated reviews without clinical value.

The initial system should be a bounded assistant to the existing care process. Higher autonomy, if justified later, needs separate evidence and lawful authority; routine high-quality human oversight should not be assumed unnecessary or permanently mandatory for every future task.

## Worked fictional examples

**Conflicting treatment priorities.** A patient with several long-term conditions values mobility and fewer disruptive appointments. Different services have issued plans that may interact. The system assembles source-linked recommendations, flags the potential conflict and presents missing information. The responsible clinician verifies the clinical situation, discusses feasible options and records the agreed plan. The receiving teams confirm any changed monitoring. No specific treatment change is inferred from this fictional scenario.

**Transfer with unresolved monitoring.** A patient moves between inpatient and community care. A plan includes a pending result and monitoring after a treatment change. The receiving team must accept responsibility or the sending team's agreed fallback retains it; a discharge summary is not proof of acceptance. The patient receives a clear explanation and alternative contact. This applies even when the AI layer is unavailable.

**Unreachable digital route.** A patient cannot use the portal and has not responded to a message. The service records the access limitation and offers supported communication instead of treating nonresponse as consent, refusal or completed care. The plan remains open until clinically appropriate resolution.

## Measurement and trial design

Define the eligible patient cohort by prespecified clinical and service criteria, not digital participation. Consider a three-arm comparison: (A) staffed usual longitudinal care; (B) structured conventional individualized care with a named coordinator; (C) B plus a bounded AI context and conflict-assistance layer. Hold access to clinical services and appropriate staffing as comparable as feasible. If the intervention changes the staffing model, treat that as a separate configuration rather than attribute all effects to the model.

Randomize by clinician/practice if training and shared coordination workflows create contamination; otherwise consider patient allocation. Prespecify primary estimand, sample size, follow-up, allocation concealment, clustering, outcome ascertainment, and how death and missing outcome data are handled. For pragmatic evaluation choose a primary outcome with patient and methodological input, for example validated health-related quality of life or treatment burden, without treating it as a proxy for all clinical safety. Follow long enough to assess the relevant treatment effects; do not infer lasting benefit from a brief trial.

Measure condition-appropriate health outcomes and serious adverse events, inappropriate medication changes, delayed care, patient-reported treatment burden, function, patient experience, actual treatment availability, continuity, unplanned use, total visits and time by role. Report quality of life and costs separately. Include people who need interpretation, non-digital access or caregiver support. Record eligibility, offer, uptake, missingness and outcome ascertainment by study arm. Use independent clinical review of potentially harmful conflicts and an explicit escalation protocol. Prespecify stopping criteria; do not rely on a software confidence score to clear clinical harm.

### Clinical safety and operational verification

| Risk | Required verification before use |
|---|---|
| Incompatible recommendations merged into a single unsupported directive | Inject deliberately conflicting fictional plans; require explicit unresolved state and human review |
| False medication change | Compare proposed versus signed plan; test denied actions, duplicate identities and stale versions |
| Preference inferred from behavior or demographic proxy | Verify user-stated goals remain distinct from model inferences |
| Loss of monitoring during transition | Test accepted handoff, rejection, failed contact, downtime and re-opened obligations |
| Excessive alerts | Measure unresolved conflict severity and review capacity; do not suppress urgent clinical signals |
| Improved process scores but worse patient outcomes | Predefine independent safety monitoring and patient-level endpoints |
| Lower utilization due to access barriers | Track eligible denominator, uncompleted clinically appropriate care, patient experience and alternative routes |

## Financing and capacity: a worked hypothetical

Suppose a fictional program coordinates 1,000 people. It frees 200 hours of specialist administrative time, but adds 160 hours of primary-care coordination, 60 hours of patient assistance and 40 hours of pharmacist review. These are separate resource categories, not a net 60-hour saving: the system uses 260 additional hours in receiving roles, of which 60 are more than the released specialist hours. Even that arithmetic does not establish a useful staffing trade because roles and availability are not interchangeable. Add integration, computation, training, monitoring, adverse-event costs, service capacity and patient time using locally measured data.

If the program avoids some hospital admissions but increases appropriate outpatient activity, report the change in each service and whether staff capacity or cash can actually be released. The 2025 review's outcome-specific results motivate this analysis but are not parameters for the hypothetical. [^hc-e668] A payer should not promise savings based on a reduction in a single activity. Use a prespecified perspective, price year, time horizon, eligible denominator, uncertainty and distributional analysis. Incremental cost per patient with a meaningful improvement is a candidate operational ratio only if the endpoint is defined, denominators are comparable and incremental improvement is positive. Where relevant, undertake a separately justified health economic evaluation.

## International and institutional adaptation

In publicly funded regional systems, commission a named longitudinal coordination function across services and clarify funding for receiving teams. In multipayer arrangements, distinguish actual patient costs from insurer and provider costs and avoid using financial incentives as clinical rankings. In resource-constrained systems, prioritize reliable essential information, accessible communication and feasible monitoring/referral pathways before complex prediction. These are design proposals, not descriptions of every system or legal claims.

A 100-day illustrative pathway: map existing care ownership and costs in days 1–30; co-design with patients and multidisciplinary teams, specify data protection, authority and evaluation in days 31–60; conduct shadow verification and accessibility checks in days 61–80; consider an authorized, bounded pilot in days 81–100 only if safety gates are met. Preserve conventional care if the tool fails. Report negative evidence and reasons for stopping or redesign. The objective is healthier and more manageable lives, not digitization for its own sake.

## Open research questions

Which patients gain most from better coordination, and which face greater burden? Does AI add benefit beyond a structured conventional plan, and at what cost? Can conflict detection improve safety without increasing low-value intervention? Which institutional incentives permit work to be redistributed without creating a primary-care bottleneck? How should changing patient goals, care capacity and model versions affect a longitudinal plan? These hypotheses require prospective study.

## References

[^hc-e665]: Salisbury C, Man MS, Bower P, et al. Management of multimorbidity using a patient-centred care model: a pragmatic cluster-randomised trial of the 3D approach. Lancet. 2018;392(10141):41–50. https://doi.org/10.1016/S0140-6736(18)31308-4 ; https://pubmed.ncbi.nlm.nih.gov/29961638/ [Source record E665](../../evidence/SOURCES.md#e665).

[^hc-e666]: Tinetti ME, Naik AD, Dindo L, et al. Association of Patient Priorities–Aligned Decision-Making With Patient Outcomes and Ambulatory Health Care Burden Among Older Adults With Multiple Chronic Conditions: A Nonrandomized Clinical Trial. JAMA Intern Med. 2019;179(12):1688–1697. https://doi.org/10.1001/jamainternmed.2019.4235 ; https://pubmed.ncbi.nlm.nih.gov/31589281/ [Source record E666](../../evidence/SOURCES.md#e666).

[^hc-e667]: Tinetti ME, Hashmi A, Ng H, et al. Patient Priorities–Aligned Care for Older Adults With Multiple Conditions: A Nonrandomized Controlled Trial. JAMA Netw Open. 2024;7(1):e2352666. https://doi.org/10.1001/jamanetworkopen.2023.52666 ; https://pubmed.ncbi.nlm.nih.gov/38261319/ [Source record E667](../../evidence/SOURCES.md#e667).

[^hc-e668]: Lim YW, Al-Busaidi IS, Caya R, Bricca A, Mangin D, Wilson R, Abbott JH. Effectiveness of interventions for the management of multimorbidity in primary care and community settings: systematic review and meta-analysis. Fam Pract. 2025;42(6):cmaf085. https://doi.org/10.1093/fampra/cmaf085 ; https://pubmed.ncbi.nlm.nih.gov/41215648/ [Source record E668](../../evidence/SOURCES.md#e668).

[^hc-e669]: National Institute for Health and Care Excellence. Multimorbidity: clinical assessment and management. NICE guideline NG56. Published 21 September 2016. https://www.nice.org.uk/guidance/ng56/chapter/recommendations [Source record E669](../../evidence/SOURCES.md#e669).
