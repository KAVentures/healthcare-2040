# International transportability: moving mechanisms, not percentages

**Working framework** for #13–17, 2026-11-29. Draws on existing transportability literature E015 and WHO implementation planning E062–E064, not a new causal identification theorem.

## Research question

Which interventions transfer between healthcare systems, which require local adaptation, and which depend on conditions that do not exist in the target setting? The unit of transfer should be a defined mechanism and intended-use workflow rather than a product, country label or percentage savings.

A documentation system may reduce the time required to create a note across two settings, while producing different effects on waiting lists because scheduling, demand, staffing and downstream capacity differ. The relevant contrast is the causal effect under a target intervention design and population, not a national average.

## Context dimensions

| Dimension | Source setting evidence | Target setting check |
|---|---|---|
| Population | Eligibility, severity, comorbidity, language, accessibility | Overlap, local preferences and excluded cases |
| Task and action | Inputs, output, consequences, baseline, permissions | Same task and clinically meaningful outcome? |
| Workflow | Role, sequencing, queue, handoff and review | Are receiving teams and escalation available? |
| Technology | Model/version, tools, data, integration, latency | Equivalent data quality, access, connectivity, configuration? |
| Workforce | Skill mix, task authority, training, hours | Local roles and actual capacity |
| Financing | Payment, incentives, patient charges, budget owner | Who bears costs and receives benefits? |
| Infrastructure | Staffed beds, tests, treatment, referral and transport | Binding resource, availability and resilience |
| Law/governance | Authorization, privacy, accountability and reporting | Current applicable legal and organizational rules |
| Outcomes | Definition, denominator, reference period, collection | Harmonized measurement and follow-up |
| Implementation | Uptake, maintenance, oversight, exception handling | Feasible adaptation, rework and cost |

## Analytical approach

Let S denote setting, A the intervention, Y a defined outcome, and X measured effect modifiers. An illustrative standardization estimator for the target average treatment effect is the target expectation of the conditional source treatment effect over X. This requires exchangeability within the source under an appropriate design, conditional transportability of relevant effects, consistent interventions/outcome definitions, overlap, and adequate measurement. It is not automatically valid if settings differ in treatment quality, unmeasured modifiers, spillovers, availability, or measurement.

Use a causal diagram to identify effect modifiers and selection mechanisms before analyzing data. For randomized source studies, conditional transport may still fail when target care differs. Where overlap is weak, avoid extrapolation and run local evaluation. Where data support only ranges, use sensitivity scenarios rather than unjustified point estimates. Do not use population-level associations between national AI adoption and health outcomes as evidence of causal benefit.

## Proposed transfer record

- Source and target jurisdiction, provider type, time, population and workflow.
- Source evidence IDs, estimand, comparator, outcomes, bias and uncertainty.
- Target baseline; legal, operational, patient and workforce constraints.
- Mechanism, suspected effect modifiers and causal assumptions.
- Evidence of overlap and data quality; missing context and sensitivity plan.
- Adaptations that change intervention identity or risk.
- Local verification and prospective evaluation plan.
- Decision: not appropriate, candidate for offline testing, local pilot candidate or reviewed for local scale; no global authorization.

## Research programme

Create matched setting-pairs within and across jurisdictions. Begin with a narrow low-consequence documentation or coordination task and separately measure work time, net staff time, appropriate episode completion and patient outcomes. Test whether the mechanism-level effect transfers better than the full pathway effect. Report failures and settings where the intervention is infeasible.

A second study can compare common evaluation infrastructure across settings, asking whether standardization reduces duplication without obscuring subgroup, language and local workflow differences. Do not claim that cross-country generalization is established by similar benchmark scores.

The [international profile template](PROFILE_TEMPLATE.md) is the common input.

## Quantitative and operational companion

Use the [source-to-target dossier](TRANSFER_DOSSIER.md), [WP018](../research/working-papers/018-transportability-bounds.md) and [synthetic interval laboratory](../research/simulations/transportability-bounds/README.md) to make unsupported target strata and assumed conditional-effect deviations explicit. The bounds are assumption-conditioned, not confidence intervals or clinical eligibility criteria. No unsupported population is assigned zero effect by default. Local clinical and methods appraisal remains indispensable.
