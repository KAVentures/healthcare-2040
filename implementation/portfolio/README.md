# Investing in AI-native pathways

Initial decision toolkit for service leaders; linked issues #5, #6, #8 and #20. Use [the research review](../../research/evidence-reviews/2026-pathway-productivity.md) and [the data dictionary](DATA_DICTIONARY.md). This is a decision process, not a clinical algorithm.

Use the [service commissioning dossier](commissioning-dossier/README.md) for a concrete staged decision record, separate implementation/service/clinical measures, and worked emergency, follow-up and documentation examples. These proposals require local independent evidence and authorization.

## 1. Set the outcome before choosing the tool

Define the population, episode, current unmet need, time period, baseline and decision owner. A 15-minute saving in a visit is not automatically 15 minutes of budget savings, additional appointments or reduced waiting.

Separate the value domains: health outcomes and appropriate access; clinician and patient time; experience; safety; equity; total resource use and resilience. Record trade-offs rather than assigning a single universal score. High-consequence harms and legal/ethical duties remain independent gates.

## 2. Map the real pathway

Use observed timestamps and interviews with patients, staff and neighboring services. Include repeat visits, handoffs, lost results, canceled appointments, unrecorded demand, delays caused by absent community capacity and people excluded by digital access. Distinguish work time from elapsed time. Determine whether the binding resource is a professional, room, test, staffed bed, equipment, discharge destination, supply, funding authorization, information or legal permission.

Use the NHS demand/capacity tools (E035) as a starting point where suitable. The Healthcare 2040 contribution is to compare how AI and conventional redesign change the constraint and task distribution over time. [^hc-e035]

## 3. Estimate capacity without hiding variability

A simple deterministic upper bound is useful for detecting impossible promises. If each episode requires expected resource demand d[r] hours and resource r has available productive hours H[r] per period, then throughput cannot exceed min(H[r]/d[r]) for resources with positive demand. Demand itself also bounds observed completions. Shared resources require joint constraints across patient classes.

This bound is not an achievable schedule or waiting-time prediction. Time-varying demand, batching, outages, service variability, competing patients, priority rules, blocking, no-shows and rework can lower realized performance. Little's law relates time-average numbers, flow and time in a consistent stable system; it is not a causal model of interventions. M/M/1 is useful as a toy example, not a hospital staffing target.

## 4. Compare intervention portfolios

| Option | Mechanism | Required evidence | Typical reason not to choose |
|---|---|---|---|
| Remove a redundant administrative step | Reduce demand on a resource | Workflow audit, legal/clinical check, measured effect | Step has an overlooked safety purpose |
| Assist an overloaded professional | Reduce work per episode | Local task time and quality evidence | Review burden or downstream bottleneck |
| Add staffed capacity | Increase available hours or equipment | Demand and workforce feasibility | Unavailable staff, insufficient complementary resources |
| Reduce avoidable rework | Improve first-time completion | Error, repeat-work and patient outcome evidence | Automation adds new errors |
| Coordinate handoffs | Reduce elapsed delays and missed actions | Validated integration, acknowledgment and escalation | No receiving capacity or unclear ownership |
| Joint redesign | Move several constraints | Portfolio and implementation analysis | Coordination cost exceeds benefit |

Always include current care and feasible non-AI alternatives. Estimate uncertain costs and benefits with ranges. Exclude alternatives that fail legal, equity, safety or feasibility constraints rather than compensate for them with estimated savings.

## 5. Capture and reinvest released capacity

Use a gross-to-net time ledger. Define original workload, reduction during successful use, coverage, review and correction time, downtime, integration overhead, shifted workload, and opportunity cost. Report per staff group and period; convert to compatible denominators before comparing.

Agree in advance how time should be used: more appropriate appointments, increased patient-contact time, better quality, reduced unpaid work, training, recovery, or lower staffing spend if feasible and desired. Record realized allocation rather than forcing each minute into throughput.

## 6. Establish evaluation and exit

Choose measures before rollout and validate with baseline data. Use a staged comparative design; measure patient outcomes and safety, not merely process times. Decide who can expand, modify or stop the intervention. Require a budget owner for shared savings and downstream costs. Publish limitations, unintended effects and failures.

See [decision brief](DECISION_BRIEF.md), [synthetic model](../../research/simulations/portfolio/README.md), [ED case](../../blueprint/shared-foundation/case-studies/emergency-flow.md), and [primary care case](../../blueprint/shared-foundation/case-studies/primary-care.md).

## References

Registered source identities and existing supplemental locators are reproduced from the project records. No new independent appraisal or complete uncited-prose audit is implied. Local references are provisional remediation items; exact identity and claim support must be checked before release.

[^hc-e035]: NHS England. Demand and capacity models. https://www.england.nhs.uk/ourwork/demand-and-capacity/service-level-demand-and-capacity-planning/models/ ; ED model: https://www.england.nhs.uk/ourwork/demand-and-capacity/service-level-demand-and-capacity-planning/models/demand-and-capacity-emergency-department-model/   [Source record E035](../../evidence/SOURCES.md#e035).

## Measurement before commitment

Compare immediate investment with a costed, time-limited measurement phase that may inform a later portfolio. Register ambiguous and missing measurement outcomes, protect ordinary-care capacity, compare feasible decisions for every compatible scenario, and distinguish a model score from clinical benefit. See [the synthetic robust sequencing laboratory](../../research/simulations/ed-measurement-sequencing/README.md). Do not defer urgent safety remediation while measuring.

## Staging while measuring

Compare a common early improvement with later evidence-guided additions; register sunk costs, feasible branch budgets, ordinary-care protection and short-term as well as final outcomes. Compare the same staged timing without informative measurement to distinguish information from timing flexibility. See [the synthetic staged laboratory](../../research/simulations/staged-hospital-investment/README.md). Never defer urgent remediation for the study.

## When early changes alter later evidence

Register how an early intervention could change the observation used for later decisions, including ascertainment and missingness. Compare preintervention and action-dependent evidence, test every feasible observation, preserve safe human fallback and avoid interpreting a missing signal as reassurance. See [the synthetic action-dependent observation laboratory](../../research/simulations/endogenous-hospital-observations/README.md). No clinical deployment inference.

## Redundancy and shared failure

Compare independent reference strategies, preserve source disagreements and distinguish erasure from confidently wrong readings. Map shared dependencies and fund a feasible fallback before irreversible nonurgent investment. Evaluate the original and expanded uncertainty sets; a feasible fallback need not be economically optimal. See [the synthetic redundant-measurement laboratory](../../research/simulations/redundant-measurement/README.md) and [prospective protocol](../../research/simulations/redundant-measurement/PROTOCOL.md). Do not defer urgent safety remediation for measurement or optimization.

For an expanded threshold and loss-weight sensitivity exercise, see [action-dependent measurement](../../research/simulations/action-dependent-measurement/README.md). Its frozen-policy transfer explicitly reports undefined branches rather than imputing a favorable action. All counts are synthetic.

## Prepare a limited set of feasible playbooks

Compare full measurement-guided flexibility with a small number of preplanned operational alternatives. Account for real readiness costs and shared commitments, and check every possible observation against clinical and operational requirements. See [the synthetic limited-menu study](../../research/simulations/limited-investment-playbooks/README.md). Never defer urgent care for optimization.

## Charge for preparing unrealized alternatives

Record shared and alternative-specific readiness costs before selecting a contingent portfolio. A per-realized-branch budget can omit costs already incurred for unselected options. Compare actual preparation and ordinary-care resource use, and independently evaluate clinical outcomes. See [the synthetic shared-readiness study](../../research/simulations/shared-readiness-budgets/README.md).

## Conditional verification rather than mandatory measurement

For nonurgent investments, compare acting now, deferring without acquiring information, and requesting a secondary observation with an explicit contingent fee and delay. Evaluate common-cause failures and confidently wrong familiar labels. Preserve each feasible path budget, ordinary-care protection, and authority to revise terminal decisions and acquisition choices separately. See [the synthetic adaptive verification laboratory](../../research/simulations/adaptive-verification/README.md) and [prospective protocol](../../research/simulations/adaptive-verification/PROTOCOL.md). Do not defer urgent safety remediation for the study.

## Protect nonfungible implementation capacity

Check clinical and technical resource availability separately from financial budgets and from one another. Account for early commitments, shared preparation, actual branch activation and ordinary-care protection. A pooled resource optimum may not be executable by the required roles. See [the synthetic role-constrained study](../../research/simulations/role-constrained-readiness/README.md).

## Verify implementation schedules, not just totals

Check prerequisite order and qualified residual staff availability in actual time windows before claiming a staged portfolio is ready. Protect ordinary care and complete shared preparation before the observation; verify each potential later activation. Equal aggregate capacity may conceal an infeasible schedule. See [the synthetic calendar study](../../research/simulations/calendar-constrained-readiness/README.md).

## Verify contingent schedules without future knowledge

Register realistic disruptions and what can be observed when decisions are made. Individually feasible future schedules may not share a feasible early action. Check common preparation, later activation and safe cancellation of discretionary work; preserve ordinary care. See [the synthetic recovery study](../../research/simulations/nonanticipative-calendar-recovery/README.md).

## Reconcile obligations at the receiving effect boundary

For coordinated healthcare investments, separately verify authorization at execution, stable intent identity across ownership transfer, the receiving service's effect and receipt contract, and independent confirmation of completed care. Test concurrent actors, lost replies, receipt retention, cancellation and non-atomic failure windows before claiming automated retries are reliable. Preserve unresolved obligations and conventional clinical escalation. See [the concurrent reconciliation laboratory](../../research/simulations/concurrent-reconciliation/README.md), [implementation dossier](../../research/simulations/concurrent-reconciliation/CONTRACT.md), [acceptance catalogue](../../research/simulations/concurrent-reconciliation/ACCEPTANCE.md), and [prospective protocol](../../research/simulations/concurrent-reconciliation/PROTOCOL.md). These are proposed implementation research controls, not clinical authorization, production conformance or proof of patient benefit.

## Plan for partial execution and irreversible effects

Before funding multi-service coordination, distinguish actual effects from dispatch and receipts, identify prerequisite semantics, and verify recovery authority with receiving owners. A compensation may amend an active digital state but must not be used to erase an actual historical event or infer completed care. Preserve unresolved obligations, ordinary-service capacity and independent outcome ascertainment. See the [practical investment exercise and gate](PARTIAL_WORKFLOW_RECOVERY.md), [dependency kernel and formal proof](../../research/simulations/partial-workflow-recovery/KERNEL.md), and [acceptance catalogue](../../research/simulations/partial-workflow-recovery/ACCEPTANCE.md). The models are synthetic and authorize no clinical action.

## Verify recovery against possible future arrivals

Require evidence that withdrawal is enforced at each receiving boundary, rather than assuming a cancelled local request cannot arrive. Test interrupted compensation, lost receipts, outstanding forward messages and actual residuals. Use the [future-aware dependency theorem](../../research/simulations/interrupted-compensation/FUTURE_KERNEL.md) and [operational acceptance catalogue](../../research/simulations/interrupted-compensation/CONTRACT.md) as research tools. The theorem applies to declared digital dependencies and monotone arrivals only; it is not clinical authorization. Preserve accountable unresolved care and conventional escalation.

## Integrated coordination readiness and version migration

Use the [twelve-gate coordination readiness framework](COORDINATION_READINESS_FRAMEWORK.md) to review preparation, timing, full-network capacity, faults, information, admission, reconciliation, receiving effects, partial recovery, future arrivals and contract migration together. Verify actual safe transitions before activating changed dependency contracts; a valid mathematical endpoint does not establish a safe real migration. See [versioned recovery research](../../research/simulations/versioned-recovery/README.md). Preserve independent outcome ascertainment, ordinary care and accountable unresolved obligations.

## Distinguish reachable activation from endpoint feasibility

Apply the [executable migration research](../../research/simulations/executable-migration/README.md) to gate A12 of the [integrated coordination readiness framework](COORDINATION_READINESS_FRAMEWORK.md). Require actual evidence that intermediate states preserve local service commitments, authority and nonfungible capacity. If a candidate path depends on simultaneous effects, validate that actual transition and its partial-failure behavior; the mathematical comparator assumes atomicity and cannot establish it. Record blocked and unknown transitions without treating them as successful modernization.

## Establish a feasible temporal policy and recovery margin

Extend gate A12 with [temporal migration research](../../research/simulations/temporal-migration/README.md): document actual time-indexed qualified capacity, information availability, supported joint and repeated disruptions, peak overlap demand, interruption semantics and recovery windows. Individually feasible scenario paths do not demonstrate one nonanticipative policy. A nominal schedule or a successful technical activation is not evidence that necessary care remains protected. Preserve ordinary care, independent outcome ascertainment and accountable escalation.

## Validate partial effects and uncertain receiving outcomes

Use [partial-outcome migration research](../../research/simulations/partial-outcome-migration/README.md) to extend gate A12. An interruption may leave some effects applied; an expected-state guard may reject without identifying actual state. Establish actual receiving semantics, observation reliability, compatible states, recovery margin and independent clinical outcomes. Do not equate an electronic failure report with nonperformance or a successful retry with care completion.

## Require evidence of follow-up, not merely acknowledgement

Use [the unreliable-receipts study](../../research/simulations/unreliable-receipts/README.md) to strengthen information reliability and completion-reconciliation gates A6 and A8. Repeated readings may share upstream errors; independently validate the actual observation relation and separate dispatch, receipt, review, action and clinical completion. The [clinical translation and acceptance catalogue](../../research/simulations/unreliable-receipts/CLINICAL_TRANSLATION.md) and [prospective protocol](../../research/simulations/unreliable-receipts/PROTOCOL.md) address real evidence requirements and patient follow-up. Preserve ordinary care, accountable unresolved obligations and conventional escalation.

## Deliver follow-up as a clinical service

Use the [closed-loop follow-up delivery playbook](FOLLOWUP_DELIVERY_PLAYBOOK.md) to move from verification research to actual service design: a complete original obligation roster, clinical ownership, accessible patient communication, receiving capacity, independently assessed outcomes, and an optimized conventional comparator before assessing incremental AI value. Preserve ordinary care, patient choice and conventional escalation.

## Finance the completed follow-up pathway

Use the [capacity and financing dossier](FOLLOWUP_CAPACITY_FINANCING.md) with the [follow-up delivery playbook](FOLLOWUP_DELIVERY_PLAYBOOK.md). Measure actual cash expenditure, resource use, protected ordinary work, receiving capacity, patient outcomes and staff burden separately. The [synthetic planning study](../../research/simulations/followup-capacity-financing/README.md) illustrates possible constraints, not a local staffing or budget recommendation.

## Evaluate actual follow-up value before scale

Use the [prospective clinical and economic protocol](../../research/evidence-pilots/followup-delivery-economics/PROTOCOL.md) and [local measurement specification](../../research/evidence-pilots/followup-delivery-economics/MEASUREMENT.md) with the existing follow-up delivery and financing dossiers. These are unapproved research proposals, not clinical exposure authorization.

## Protect equitable access throughout follow-up

Use the [equitable follow-up access playbook](EQUITABLE_FOLLOWUP_ACCESS.md) with the clinical delivery, financing and evaluation dossiers. Fund actual qualified support, preserve appropriate conventional routes and patient choice, maintain one independently established eligible roster, and measure completed appropriate care and unresolved needs across routes. Digital uptake alone does not demonstrate benefit.

## Maintain version-specific evidence and clinical continuity

Use the [versioned monitoring and change-control playbook](VERSIONED_MONITORING_PLAYBOOK.md) to record actual service exposure, independently evaluate material changes, separate statistical audits from individual clinical safety responses, and maintain necessary care during pause, correction or retirement. The [linked mathematical study](../../research/simulations/versioned-monitoring-assurance/README.md) provides illustrative repeated-look and version-pooling calculations, not a local approval or measured clinical effect.

## Demonstrate actual fallback capability

Use the [fallback drill assurance playbook](FALLBACK_DRILL_ASSURANCE.md) and its [illustrative evidence checker](fallback-drill-assurance/README.md) to record actual represented fault conditions, exact release/site/role/shift scope, qualified staffing, receiving effects and unresolved evidence. A backup or successful isolated exercise is not clinical approval.

## Measure whole-pathway access

Use the [whole-pathway access dossier](whole-pathway-access/README.md) and [commissioning record](whole-pathway-access/REVIEW_RECORD.md) to link released resources to actual qualified receiving capacity, original-cohort outcomes, elapsed-time uncertainty and ordinary-care protection. Do not equate faster upstream work, administrative closure or completed-only average waits with improved access.

## Accountable marginal investment

Use the [marginal investment assurance package](marginal-investment-assurance/README.md), [resource ledgers](marginal-investment-assurance/LEDGERS.md) and [decision record](marginal-investment-assurance/RECORD.md) to compare genuine alternative uses of resources, independently assess donor-service losses, verify actual budget authority and cash availability, and preserve transparent reasons and review. Do not treat projected savings as committed funding.
