# Preparing healthcare for discontinuous AI progress

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.** Editorial proposal, 19 December 2026. Conditional scenario and implementation design, not an empirical forecast, clinical guidance, independent appraisal or authorization.

## 1. Why prepare before the transition?

Healthcare 2040 is a horizon, not a waiting period. A health system that assumes medical intelligence will improve smoothly over fourteen years may be unprepared for a breakthrough that changes the economics of a specific task in months. Equally, a health system that assumes immediate general clinical autonomy may waste money or expose people to harm. The strategy is to prepare for both.

Elad Gil's December 2026 [essay on AI acceleration](https://x.com/eladgil/status/2133665154470683001) motivates this stress scenario. Its claims about exponential growth, relative adoption, recursive improvement and near-term breakthroughs are speculative industry commentary, not clinical evidence or measured healthcare growth rates. The proposed mechanisms below are our healthcare-specific interpretation. We do not import the essay's numerical population tiers, extrapolate its productivity predictions to medicine, or endorse unsupervised experimentation.

Three different gaps deserve measurement:

- **Understanding:** the difference between available, independently characterized capability and what health-system decision makers know about it. A dated evidence and capability register can reduce this gap.
- **Deployment:** the difference between a promising technical capability and a locally evaluated, authorized and functioning service. Integration, resources, procurement and evidence can all limit deployment.
- **Benefit:** the difference between actual use of a service and appropriate patient outcomes. A successfully installed agent is not a completed clinical action.

The gaps can widen or narrow independently. Capability may plateau or regress, and clinical evidence, affordability, language coverage and physical supply need not improve together. Do not interpret a technology demonstration as evidence of clinical readiness.

## 2. Four conditional futures

| Scenario | Condition, not prediction | Institutional response |
|---|---|---|
| Slow | Technical gains are incremental or material safety limitations persist | Prioritize conventional access improvements, tested narrow tools and modular infrastructure |
| Uneven | Some administrative, scientific or clinical tasks cross useful thresholds while others remain unreliable | Maintain differentiated task scopes and independently test combined workflows |
| High capability | Multiple clinically meaningful reasoning and execution tasks become reliable, inexpensive and available across relevant populations | Expand validated delegation; redesign roles and capacity rather than bolt tools onto historical workflows |
| Discontinuous acceleration (stress case) | Several major capability thresholds are crossed within a short period, potentially as early as 2028–2030; successors may arrive before existing evaluations are complete | Activate additional assessment and integration capacity; review clinical scope promptly; test alternative service architectures; protect patients, continuity and independent oversight |

The fourth is a preparedness stress test, not a fourth estimated effect row in the [service-anchored planning model](../policymakers/CORE.md#4a-expected-effects-what-health-systems-should-plan-for). No probability, staffing reduction, efficacy estimate, arrival date or clinical permission is assigned. All four futures can occur in different specialties or regions at once.

A capability threshold should be defined against a specified task, population, context and comparator. Crossing a benchmark threshold does not automatically cross a clinical threshold. Measure progress at the level of information gathering, reasoning, calibrated uncertainty, verified execution, handoffs, recovery, clinical outcomes and whole-service cost. An apparently dramatic improvement on one metric may coincide with deterioration elsewhere.

## 3. Replace fixed calendar gates with evidence-triggered decisions

Maintain the [implementation roadmap](../../implementation/ROADMAP.md) as a budget and coordination horizon, but allow authorized stages to advance or pause independently by task.

| Observed trigger | Proposed response | Owner |
|---|---|---|
| New model or technique materially improves a representative held-out evaluation | Reproduce using controlled version, comparators and relevant local cases; review new failure modes | Independent evaluation lead |
| Reproduced benefit in an offline workflow | Decide whether and how to conduct prospective testing, including comparator and response capacity | Clinical service and research governance |
| Credible evidence of clinical benefit or noninferiority within prespecified limits | Review lawful scope, training, resources, patient choice and rollback; decide scale, revise, or stop | Accountable care provider and applicable authority |
| New versions arrive faster than appraisal capacity | Prioritize material changes by risk and value, reuse unchanged assurance only where justified, retain supported versions | Procurement, safety and evaluation leads |
| Serious incident, compromised dependency, subgroup harm or failed action verification | Restrict affected scope, reconcile outstanding care, investigate, and restore only after appropriate review | Incident command and clinical safety |
| Public-facing AI changes demand or patient expectations | Measure triage, inappropriate requests, unmet need, and receiving capacity; adapt access arrangements | Primary care, public health and patient representatives |

Operational targets should be locally chosen. For example, an institution might triage a major release within ten business days, prepare an offline evaluation plan within thirty days, and set a dated decision review. These are illustrative administrative targets, never deadlines to finish a clinical trial or approve deployment. Publish delays attributable to scientific uncertainty, capacity, duplication and governance separately. Track time from evidence to decision and time from decision to actual patient benefit.

## 4. AI-native organizations: from assistants to coordinated teams

A future hospital may use coordinated software services for authorized record assembly, differential reasoning, evidence appraisal, medication reconciliation, logistics, discharge preparation, longitudinal navigation and quality surveillance. Such a virtual team should not constitute a parallel unaccountable clinical institution. Its work must connect to real people, verified observations, local authority and the capacity to act.

| Function | Example output | Required safeguard |
|---|---|---|
| Clinical reasoning | Ranked possibilities and missing information | Scope, uncertainty, source checks, escalation |
| Independent verification | Material disagreement and unsupported claims | Test correlated errors and induced errors; preserve alternatives |
| Coordination | Assigned owner, acknowledgment, outstanding obligation | No silent closure; verify receiving capacity |
| Execution | Authorized request or completed bounded action | External permission check, deduplication, postcondition |
| Learning | Incident analysis and candidate improvement | Independent review, isolated evaluation, no self-authorization |

Example: a patient arrives with breathlessness. A context service assembles the authorized history and verified observations; a reasoning component identifies uncertainty and proposes an assessment; an independent check highlights contraindications or missing observations; a coordination service tracks an authorized investigation and its result. The responsible clinician or locally authorized pathway determines actions and exceptions. No component is permitted to invent observations, order outside scope, or substitute a generated note for an actual completed order. This example specifies responsibilities, not a diagnostic or treatment protocol.

Do not assume more agents are better. Compare a single capable model, a model with deterministic tools, coordinated agents, clinician-led alternatives, and conventional workflow improvement. Measure net correction, introduced errors, shared failure modes, latency, whole-service expense, and whether staff can intervene. Agent coordination must have a bounded resource budget, explicit termination and handoff rules, and safe recovery. See [clinical-agent architecture](../../implementation/clinical-agents/README.md).

Organizationally, fund accountable pathway teams rather than a collection of separate AI subscriptions. Shared services should provide identity, interoperability, evaluation, security and audit. Local teams own the care pathway and can replace technologies without disrupting ongoing obligations. Use measured outcomes and acceptance tests to complement planning roadmaps; evaluations are not a substitute for clinical governance or research.

## 5. Patient access, professional work and informational gatekeeping

Where inexpensive medical reasoning becomes sufficiently reliable, access to a professional appointment should no longer be necessary solely to obtain basic information. This is a conditional redesign of access, not abolition of professional expertise. Examination, procedures, diagnostics, prescription authority, clinical accountability, interpretation of ambiguous findings, complex care and human relationships remain important.

Offer evaluated public-interest access, local-language explanations, accessibility, human alternatives and ways to share patient-chosen summaries with a healthcare team. Do not require a proprietary chatbot as a condition of care. Make escalation routes real and funded. Evaluate whether easier access reaches previously underserved people, creates unnecessary care, shifts costs, or increases clinically important demand.

A patient may bring information from a more capable external service than the one the provider procured. Respond to the substance rather than the brand. Record clinically relevant evidence and uncertainty without copying unverified diagnoses into the record. Avoid punitive responses to people who seek independent information. Protect voluntary disclosure and do not require access to private conversation history.

If patients increasingly encounter experimental or unregulated products, health systems should offer nonjudgmental assessment, adverse-event reporting, appropriate treatment, independent trial navigation and lawful access pathways. In silico plausibility, a marketed substance's stated purity, and an individualized hypothesis do not establish clinical benefit, identity, quality or safety. Do not facilitate unsafe self-experimentation or unauthorized production. See [therapeutic innovation](../../implementation/therapeutics-2040/README.md).

## 6. Scientific acceleration and responsible translation

AI may change the cost and speed of hypothesis generation, literature appraisal, mathematical reasoning, candidate selection, trial design and analytical work. The valuable outcome is reproducible scientific knowledge and safe, effective care, not the number of generated candidates.

Biopharma may integrate computational discovery, experimental validation, regulatory evidence, manufacturing and delivery more closely. Test whether such integration reduces attrition, time and costs without creating conflicts of interest, selective publication or evidence shortcuts. Prioritize shared trial infrastructure, qualified independent validation, patient-relevant endpoints, pharmacovigilance, and equitable access. The wet-lab, manufacturing, recruitment, follow-up and regulatory constraints remain even if the computational stages accelerate dramatically.

Personalized therapeutics may require new platform-based evaluation methods and evidence appropriate to rare or individual conditions. Compare feasible designs, including adaptive or platform trials where suitable, and use existing lawful access mechanisms. Preserve product quality, consent, independent assessment, follow-up and the ability to stop harmful interventions. Do not equate regulatory speed with weaker evidence.

A faster discovery pipeline could generate more candidate interventions than laboratories and trials can evaluate. Measure candidate arrival, validated throughput, time to meaningful benefit, research opportunity cost, failed candidates and displaced care. Do not transfer a software productivity multiplier into clinical development time. See [therapeutic translation research](../../research/protocols/therapeutic-translation.md) and [learning acceleration](../../implementation/learning/ACCELERATION_PROGRAMME.md).

## 7. Compounding AI development and the institutional learning loop

Weak forms of AI-assisted model development and stronger recursive self-improvement are distinct hypotheses. Improving research tools, reducing time to build a successor, improving capability and sustaining repeated cycles are different outcomes. Do not presume that a clinical agent improves itself reliably, or that general capability gains imply clinical safety gains.

Treat rapid model turnover as an exogenous planning stress. A healthcare organization can construct a separate, controlled learning loop: collect authorized outcome and incident evidence; identify improvement candidates; test against representative held-out cases; independently review benefits and regressions; decide scope; deploy a pinned version; monitor and recover. The loop may be accelerated using AI-assisted appraisal, verification and simulation, but deployed clinical agents cannot grant themselves authority, silently alter their policies, approve their own updates or rewrite historical evidence.

Preserve a stable comparator and test temporal distribution shift, new model interactions, correlated errors, and version-specific outcomes. Retest the affected components and combined pathway; use prior evidence only when its applicability is justified. Maintain a supported fallback that has been evaluated for the intended scope. Independent oversight must remain capable of refusing or reversing a release.

## 8. Security, biosafety, privacy and trust

Increasing agent capability expands both defensive opportunities and the consequences of compromised tools, identities and information. Healthcare should treat cybersecurity as clinical resilience: prioritize essential service dependencies, least privilege, segmented access, independently enforced action authority, tamper-evident audit, tested continuity and reconciliation, and a response capacity appropriate to the service.

Use authorized defensive assessment, synthetic test environments and independent specialist review. Invest in detection and remediation of legacy software risks, coordinated vulnerability management and supply-chain assurance. Exercise loss of connectivity, identity compromise, inaccurate records, provider outages and recovery of actual patient obligations. Avoid assuming that a more capable defensive model eliminates risk.

In biomedical research, capability gains warrant responsible access governance, qualified review, proportionate biosafety assessment and incident reporting. No experimental or harmful biological procedures are proposed here. Privacy also matters as information becomes easier to assemble: minimize data collection, maintain purpose limitation and patient rights, and evaluate whether new analytical capabilities create inference risks. Scientific transparency should strengthen reproducibility and correction without exposing sensitive patient information or treating algorithmic fraud flags as proof.

## 9. Avoid an acceleration divide

Some institutions may acquire stronger tools, evaluation teams and infrastructure much earlier than others. Do not assume a fixed 99/1 split or a deterministic winner. The relevant distribution is access to useful, safe care and research capacity, not access to a fashionable model.

| Context | Preparedness priority |
|---|---|
| Tax-financed regional system | Shared evaluation, interoperable procurement, fair allocation of receiving capacity and transparent regional outcomes |
| Fragmented insurance and provider market | Portable evidence, continuity across payers, incentives for appropriate completed care, independent appeals |
| Resource-constrained district | Connectivity and offline fallback, essential diagnostics and medicines, community workforce, local-language validation, pooled evaluation |
| Research-intensive referral network | Shared trial and validation capacity, independent scrutiny, portable clinical evidence, equitable access to discoveries |

National policy can distinguish access to compute and models from the capabilities needed to translate them into useful care. Support regional evaluation networks, local research participation, common interoperability standards and affordable alternatives. Compare open-weight and hosted models on verified task performance, total cost, privacy, maintenance, security, language coverage, licensing and resilience; do not assume one deployment model or a fixed lag from the frontier. Avoid dependence on a single supplier where feasible, and assess concentration and correlated failure.

Protect public value in procurement and in agent-mediated referrals or product choices: disclose commercial incentives, test ranking and selection against clinically relevant criteria, allow appeal, and preserve choice. More efficient intelligence should not automatically consolidate clinical authority or market power.

## 10. A preparedness dashboard and first-year exercise

The following measures are proposed decision aids, not validated scores. Do not combine them into a single readiness number that hides patient harm.

| Measure | Operational definition | Guard against |
|---|---|---|
| Understanding delay | Time from independently reproduced relevant capability to documented institutional assessment | Hype-based starting dates |
| Appraisal backlog | Number and age of materially unresolved scope/version decisions | Incentives to approve quickly |
| Deployment delay | Time from lawful decision to functioning eligible service | Counting installation as care |
| Appropriate completion | Eligible patients receiving appropriate action or informed non-action with outcome follow-up | Unnecessary care, missing denominators |
| Residual qualified workload | Actual time by cadre per appropriate episode, including exceptions and review | Staffing cuts based on simulated tasks |
| Equity | Access, outcomes, errors and costs by relevant groups and settings | Small samples, privacy, selective reporting |
| Clinical resilience | Time to restore care and reconcile affected obligations after disruption | Confusing API uptime with care continuity |
| Scientific translation | Time and cost from candidate to validated outcome or justified stop | Publication and candidate-count incentives |

First 100 days: establish a cross-functional capability watch and clinical evaluation charter; choose two or three service bottlenecks; map current and candidate workflows; build representative, versioned offline evaluation; identify legal, capacity and security dependencies; rehearse a rapid capability release and an outage; publish the resulting decisions and unresolved issues. Do not deploy high-risk tasks solely because the exercise succeeds.

Stress exercises: (a) a new model sharply improves offline reasoning but increases erroneous tool actions; (b) several versions arrive during a clinical evaluation; (c) public AI use increases demand beyond available appointments; (d) a supplier outage disrupts a multi-agent pathway; (e) candidate discoveries exceed trial capacity; (f) a rural service cannot afford the proposed infrastructure; (g) an apparent improvement fails in a minority language; (h) an AI-mediated referral has a commercial conflict. In each, record the responsible owner, independently checkable outcome, reversible action, receiving capacity, and reason to advance, restrict or stop.

## 11. The optimistic objective

The ambition is not merely to deploy today's assistants responsibly. It is to be ready for a future in which many cognitive constraints on care and science change fundamentally, perhaps earlier than expected. Greater access, better treatments, faster discovery and more humane work are worth pursuing, but none is guaranteed by model capability. Preserve scientific independence, patient choice, professional competence, and the practical capacity to turn useful intelligence into health.

**Evidence boundary:** this scenario adds no empirical effect claims, new source-ledger IDs or clinical authorization. Gil's essay is attributed as intellectual stimulus only. Existing empirical anchors and their appraisal status remain unchanged. The proposed operational targets, architecture and scenarios require local testing and independent review.
