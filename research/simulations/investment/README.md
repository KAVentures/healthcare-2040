# Readiness-gated portfolio research prototype

Synthetic standard-library Python tools for working papers WP001 and WP003. **Not clinical software, scheduling software, an empirical model, or a recommendation about which patients receive care.** Execution testing remains pending in this session.

Run:

    python research/simulations/investment/model.py
    python -m unittest discover -s research/simulations/investment -p 'test_*.py'

## Static portfolios

Each synthetic project has positive cost, additive nonnegative effects on stage capacity, explicit prerequisites, and an earliest eligible period. Enumerate prerequisite-closed portfolios under a budget; projects requiring prerequisites can be selected together for the static final-state analysis. Compare expected throughput bound using explicitly supplied scenario weights (synthetic, not estimated probabilities), worst-case bound and minimax regret. Regret is measured against the best feasible portfolio for each scenario under the same budget and eligibility. Results are not patient outcomes.

The two-stage example in WP001 has two tied bottlenecks and a small attractive standalone investment. The exact enumeration finds a complementary pair. The greedy method is included as a deliberately myopic comparator. It buys only projects whose prerequisites are already satisfied and whose immediate weighted gain is strictly positive. Do not interpret it as a complete representation of real procurement.

## Sequential portfolios

Each project can be started once, becomes active immediately for that period in the stylized model and persists thereafter. Prerequisites must be active in an earlier period. A specified annual budget is use-it-or-lose-it. The deterministic exact search enumerates feasible subsets each period and uses memoization by time and installed projects. It maximizes discounted cumulative weighted capacity bounds across a fixed scenario set; it does not learn from observations or infer that research creates readiness. Earliest eligibility is an external input. Empty action sets are allowed.

A project providing infrastructure may have zero immediate capacity effect but enable later improvements. The dynamic example shows the mechanism. In real systems projects take varying time, evidence is uncertain, costs recur, and implementation depends on staff and legal authority.

## Limitations

Nonnegative capacity increments, fixed effects, no interactions beyond prerequisites, no case mix or time within periods, no patient-level priorities or outcomes, no procurement lead times, no recurring costs and no endogenous evidence. Exhaustive algorithms are intended for small instances, not national investment portfolios. Validate models locally, add uncertainty and outcome measures, and require independent evaluation. Do not use the code for actual resource allocation without a separately validated process.
