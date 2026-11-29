# Protocol concept: measuring AI capability and assurance trajectories

Draft for #2 and #18; not registered and no results claimed.

## Questions

1. On fixed and refreshed medical tasks, do successive model/system versions show reliable gains in clinical utility?
2. Do assurance systems reduce clinically material residual failures conditional on generator errors?
3. Does acceptable task coverage expand without deterioration in all-case outcomes, subgroup performance, cost or escalation burden?
4. Which gains transfer to local prospective workflows?

## Registry design

Use task/action-level records, not only model names. Record model and release, configuration, tools, source access, inference budget, latency, benchmark and grader version, contamination checks, sample and denominator, context, endpoints, error severity, confidence interval, coverage, deferral performance, cost and conflicts. Keep developer reports separate from independent evaluations.

Create a longitudinal fixed suite to estimate change on the same tasks and an independently refreshed suite to test generalization. Pre-specify how retired or saturated tasks are handled; do not splice incompatible scales into an artificial trend. Preserve old scores and changes. Use multiple repeats where outputs are stochastic, cluster-aware uncertainty and independent adjudication.

## Analysis

Compare matched configurations on identical tasks, distinguish capability from resource expenditure and report the Pareto relationship among utility, residual harm, coverage, latency, cost and workload. Use task- and setting-specific trends; do not apply a general software-task doubling rate directly to clinical safety. Where enough comparable data exist, fit transparent trend models, compare alternatives, hold out later releases and report predictive uncertainty. Otherwise use scenario analysis without claiming a trend estimate.

Track outcomes of candidate clinical deployments separately: intended use, prospective design, local comparator, actual exposure, harms, patient outcomes, implementation and authorization. Do not treat a model benchmark as a patient outcome.

## Disconfirmation

A proposed acceleration trajectory is weakened if improvements disappear on refreshed tests, severe errors persist, monitor correlation increases, coverage expansion worsens outcomes, or costs and escalation burden overwhelm benefit. It is supported only within the tested task and setting when the prespecified evidence improves. No forecast date authorizes clinical deployment.

## Reporting

Publish sources, methods, code, version manifest, effect sizes with uncertainty, counterevidence, negative findings, limitations and independent review status. Use appropriate reporting guidelines E040, E101–E103; no private patient data in public files.
