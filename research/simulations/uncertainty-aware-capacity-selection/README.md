# Uncertainty-aware capacity selection under omitted mechanisms

Research prototype, 1 December 2026. A second-stage analysis of the [multi-resource capacity contracts](../multiresource-capacity-contracts/README.md) model. It is not a clinical trial, forecast, validated staffing method, legal opinion or recommended service configuration.

## Motivation

A service design that appears favorable in a nominal scenario may depend on assumptions about shared capacity, authorization, ordinary workload and ongoing coordination. The purpose of this module is to test how training-only selection behaves when a modeled mechanism is absent from the scenario set used to select a policy. It separates policy choice from evaluation and preserves site-specific ordinary and inherited service endpoints.

The model is finite, deterministic and entirely fictional. It does not estimate the probability of a disruption. All outcomes are reused from the exact previous model, executed afresh in preparation of this experiment.

## Design

The 768 contexts from the preceding model are grouped by stipulated cohort size, interruption duration, transfer lag and baseline ordinary load. These four axes are treated as planning inputs in this experiment, not known future clinical facts. Each of the 24 groups contains 32 combinations of four shock classes, two permission states, two continuing-support mechanisms and two contract dependency structures.

The experiment holds out a complete level of one mechanism at a time: four shock classes, two permission states, two support states or two dependency states. There are ten folds across four separate fold families. Each family evaluates all 768 contexts exactly once per policy-selection rule and tier. Different families reuse contexts; their outcomes are not independent samples.

The no-increment tier compares local-only, open-preempt, open-guarded and nominal reservation. The equal-purchased-units tier compares incremental local investment against three incremental remote alternatives. Actual realized capacity may differ under shared dependencies; equal abstract units are not equal money or clinically interchangeable staffing.

For each training set, a candidate has a vector of maximum nonnegative losses relative to the designated tier reference: worst ordinary final count loss at any site, worst ordinary backlog-area increase at any site, inherited final count loss and inherited unresolved-area increase. Constraints are applied componentwise. Selection uses mean inherited area, worst inherited area or maximum regret in inherited area relative to the hindsight-best member of the same tier. A fixed reference is also included. The hindsight comparator is computed only to measure regret; it is not an available future-aware deployment rule.

The seven primary rules include the fixed reference, unconstrained mean-area selection, three strict nonworsening rules and two bounded rules. Bounded allowances are invented arithmetic values, not clinical acceptance thresholds. The sensitivity experiment crosses five nested allowance vectors and three objectives. It is an exploratory stress analysis, not an independent test after threshold tuning.

## Reproduction

From the repository root:

    node research/simulations/uncertainty-aware-capacity-selection/test_model.mjs
    node research/simulations/uncertainty-aware-capacity-selection/cli.mjs verify
    node research/simulations/uncertainty-aware-capacity-selection/cli.mjs summary
    node research/simulations/uncertainty-aware-capacity-selection/cli.mjs sensitivity
    node research/simulations/uncertainty-aware-capacity-selection/cli.mjs evaluations holdout-support

The full evaluation export is generated on demand, avoiding repeated committed copies of identical service-model outcomes. The committed selection table retains all 3,360 primary decisions and the sensitivity tables retain all 7,200 fold-level decisions. The summaries preserve denominators and separate outcomes for each rule, tier and fold family.

The exact pure JavaScript model was executed in an isolated runtime: 6,144 service runs, 294,912 service periods, 43,008 held-out policy evaluations and 92,160 sensitivity evaluations. These are repeated analyses of the same synthetic context bank, not 135,168 independent experiments. The inherited service model executed 7,898,521 internal accounting assertions. The exact named test bodies passed 102,676 assertions in an isolated JavaScript runtime using a small assertion adapter in place of the Node assert import, including held-out perturbation checks. The primary summary, selection CSV and sensitivity summary were regenerated and matched their committed contents exactly. Native Node CLI verification and independent reproduction remain separate steps.

## Interpretation

See [results](RESULTS.md), [data dictionary](DATA.md), [working note](../../working-papers/uncertainty-aware-capacity-selection.md), [protocol](../../protocols/uncertainty-aware-capacity-selection.md) and [implementation design](../../../implementation/infrastructure/federated-context/UNCERTAINTY_AWARE_CAPACITY.md). Do not use any of the policies, allowances, resource vectors or grid counts as clinical guidance.

## References

Project-derived inputs: [multi-resource model](../multiresource-capacity-contracts/model.mjs), [prior results](../multiresource-capacity-contracts/RESULTS.md). Derived results: [primary summary](summary.json), [sensitivity summary](sensitivity-summary.json). The [working note](../../working-papers/uncertainty-aware-capacity-selection.md) cites methodological prior art.
