# Dependency-aware service continuity laboratory

Entirely synthetic single-period availability mechanism. It is not a forecast of infrastructure reliability, a clinical safety model, a staffing plan or an operational routing system. A fictional obligation has the same service requirements in every route only because that is assumed. The local and manual routes assume independent authorized context and identity alternatives, trained staff and appropriately usable resources; this assumption must be established before counting either fallback in real healthcare.

Eight Bernoulli primitive failures are assumed independent. Correlated route failures arise because routes share the same identity, records, network or supplier shock variable. There is no assumption that route-level failures are independent. Enumerate all 256 states, including zero-probability states, multiply the primitive probabilities, and assign at most available capacity sequentially through primary, secondary, local and manual routes. Assignment is arithmetic, not clinical prioritization. A shared shock affects the primary and same-supplier backup; the separate supplier is assumed unaffected. Real dependencies are more complicated and may be correlated even at the primitive level.

A service assignment is not successful clinical care. No duration, recovery trajectory, retry, data freshness, dynamic workload, clinical appropriateness, security breach, costs or actual outcomes are represented. The probability of a shortfall greater than 20% is an arbitrary illustrative diagnostic, not a clinical tolerance. At zero demand, both full coverage and zero served are true.

Reproduce from repository root:

    node research/simulations/dependency-resilience/cli.mjs summary
    node research/simulations/dependency-resilience/cli.mjs states
    node research/simulations/dependency-resilience/cli.mjs verify

Exact exported functions executed during preparation: 58 explicit assertions and 2587920 internal checks in 4920 architecture/configuration runs. Node CLI and independent reproduction not executed. [Summary](summary.csv) · [Selected state records](selected-states.csv) · [Results](RESULTS.md) · [WP029](../../working-papers/029-dependency-resilience.md).
