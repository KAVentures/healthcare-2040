# Multi-resource capacity contracts and shared workload

**Research prototype, 1 December 2026.** A deterministic extension of the [reservation-capacity](../reservation-capacity/README.md) and [mutual-aid accountability](../mutual-aid-accountability/README.md) laboratories. All counts, resource units, policies, arrivals, outages and contractual commitments are invented. No patient data, medical recommendations, evaluated clinical intervention, actual staffing requirements or price estimates.

## Research question

When does shared healthcare capacity actually supplement ordinary service instead of moving a bottleneck? The previous single-budget construction showed that a nominal reservation is not delivered service. This extension separates three complementary resources, adds coordination work for dispatch and acceptance, and introduces an explicit continuing support burden for previously accepted unresolved remote work. It also compares equal purchased capacity-unit packages at the source and at two receiving sites.

## Model design

Three abstract sites: one interrupted source and two potential receivers. Every ordinary obligation uses one of two fictional resource vectors. Each inherited obligation requires a review followed by an action in a later tick. Both stages consume distinct resource vectors. Dispatch, transit, arrival awaiting acceptance, actual acceptance, review, action, return and completion are separate events. The source retains the whole-cohort denominator, including remote and returning obligations.

Two forms of priority are compared. A preemptive policy pays dispatch and admission work before ordinary service. A guarded policy performs ordinary work before those discretionary actions. However, the coupled-support fixture charges mandatory coordination work for previously accepted unresolved remote obligations before ordinary service. The support function is a stipulated mechanism, not empirical measurement or a clinical operating instruction. If the required support cannot be fully paid, remote work is blocked for that tick. No support shortages occurred in the enumerated grid; coordination costs nevertheless affected ordinary backlog.

Each capacity package contributes one unit of each resource per period. Local investment assigns two packages to the source; remote investment assigns one to each receiver. Both purchase identical aggregate vector quantities over the entire horizon. In the independent-dependency fixture, extra capacity remains available during a modeled outage. In the shared-dependency fixture, it disappears when the host site is disrupted. Booked and realized capacity are tracked separately. Equal purchased units are not demonstrated equal monetary cost, workforce mix, opportunity cost or practical feasibility.

Reservations book nominal expected residual capacity for admission and review at intended arrival, and action one tick later. The fixed forecast uses ordinary baseline load and nominal capacity; it cannot see future realized shocks or permission changes. The model enforces actual resource constraints and stage precedence but not a promise of service at the intended time.

## Policies

| Policy | Capacity investment | Dispatch / admission timing | Booking |
|---|---|---|---|
| Local-only | None | No transfers | None |
| Open-preempt | None | Before ordinary work | None |
| Open-guarded | None | After ordinary work | None |
| Nominal-reservation | None | After ordinary work | Nominal forecast calendar |
| Local-incremental | Two source packages | No transfers | None |
| Remote-incremental-open | One package per receiver | After ordinary work | None |
| Remote-incremental-reserve | One package per receiver | After ordinary work | Nominal forecast calendar |
| Remote-incremental-preempt | One package per receiver | Before ordinary work | Nominal forecast calendar |

All policies perform inherited action and review after their ordinary-work stage. No fictional scheduling rule is a clinical triage policy.

## Reproduction

From the repository root:

    node research/simulations/multiresource-capacity-contracts/test_model.mjs
    node research/simulations/multiresource-capacity-contracts/cli.mjs verify
    node research/simulations/multiresource-capacity-contracts/cli.mjs counterexample
    node research/simulations/multiresource-capacity-contracts/cli.mjs stress
    node research/simulations/multiresource-capacity-contracts/cli.mjs case remote-incremental-reserve

The committed model was executed during preparation in an isolated JavaScript environment. The full factorial comprises 768 contexts, 6,144 runs, 294,912 periods, 5,376 matched baseline comparisons and 2,304 equal-purchased-unit comparisons. It executed 7,898,521 explicit in-model consistency assertions and 768 additional guarded invariance comparisons. All full-grid comparison rows are committed in four CSV files by shock type. The named regression test bodies also passed 12,868 assertions in the isolated JavaScript environment using a small assertion adapter in place of Node's assert import. The filesystem CLI, native Node test invocation and independent replication remain to be executed.

See [results](RESULTS.md), [data dictionary](DATA.md), [working note](../../working-papers/multiresource-capacity-contracts.md), [protocol](../../protocols/multiresource-capacity-contracts.md) and [implementation design](../../../implementation/infrastructure/federated-context/MULTIRESOURCE_CAPACITY.md).

## References

Project-derived design antecedents: [receiving-service reservation working note](../../working-papers/reservation-capacity-frontier.md), [mutual-aid working note](../../working-papers/mutual-aid-accountability.md). Numerical findings originate from the [exact model](model.mjs), [summary](summary.json) and committed comparison tables. No new external empirical evidence is asserted.
