# Matched resource and outcome laboratory

Fictional accounting only. No healthcare or regulatory decision, real service capacity, costs, budget forecast, actual effect, clinical priority or recommended staffing. The England and US models share a generic abstract resource accounting mechanism but differ in their fictional negative-response/appeal branch. No conclusion that one health system is better follows.

## Reproduce

    node systems/england-us-pilots/test_resources.mjs
    node systems/england-us-pilots/cli.mjs resources
    node systems/england-us-pilots/cli.mjs resource-example
    node systems/england-us-pilots/cli.mjs resource-grid

## Model

A deterministic stage scan consumes origin preparation, review, receiving decision, service and adjudication resources. Ordinary work receives priority and uncovered ordinary demand remains explicit. Each case takes at most one abstract transition per period. Missing information requires additional preparation; fictional negative responses may require alternative review or, in the US scenario, a separate appeal step. A favorable appeal in this toy scenario is stipulated, not estimated. No real clinical prioritization, coverage, entitlement, actual legal appeal rule or service routing is represented.

The candidate configuration changes invented preparation resource use and can experience interruptions. Ordinary simplification changes invented preparation and receiving resource use. Combined redesign additionally changes service capacity. These deliberately chosen counterfactuals are not empirical AI performance. Costs are invented units allocated to origin, receiver and patient. Transfers cancel in the modeled joint total. Real-world cost perspectives, overhead, displaced care, external costs, patient choices, opportunity costs and local contracts require measurement.

## Grid

1,024 contexts across two settings vary arrivals, receiving decision capacity, service capacity, review capacity, missingness, negative responses, candidate outage, recording lag and decline. Each context has four matched configurations, or 4,096 runs over 18 abstract periods (73,728 modeled period records). Reports at cutoff 17 use a declared horizon of 10. No actual clock, jurisdictional timeframe or probabilistic weighting is implied. The toy model can demonstrate logical accounting and possible mechanisms, not actual treatment benefit.

The test suite passed 31,878 adapted assertions in isolated JavaScript, including matched resource and cash-flow conservation, delayed record visibility, prefix invariance, capacity edge cases, and separate negative/unknown outcomes. The initial arithmetic check also passed 16,384 checks; do not add these to the regression total as if independent. Native Node CI and independent reproduction remain pending.

## Interpretation

An increase in submitted requests can fail to improve care if decision or service resources are constrained. A higher recorded completion fraction can be due to faster recording rather than actual clinical improvement. These are possible mechanisms within the model and proposed empirical questions. Compare actual ordinary alternatives and real capacity before selecting a candidate. The model deliberately includes no patient-level predictions, fitted parameters or probability distribution across contexts.

The modeled cost is only the sum of invented resource-use costs and fixed amounts. Ordinary reserved work and continued care after decline are not fully costed. A transfer changes modeled actor cash outflow but not modeled joint cost; no recommendation about payment, reimbursement or actual legal liability follows.

## References

[Resources code](resources.mjs), [regression suite](test_resources.mjs), [comparative protocol](PROTOCOL.md), [Swedish cross-actor accounting](../sweden/transition-pilot/ECONOMICS.md), [time-conversion protocol](../../research/evidence-pilots/time-conversion/PROTOCOL.md). All model outputs are synthetic.
