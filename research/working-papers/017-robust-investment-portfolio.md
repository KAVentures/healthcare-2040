# WP017 — Robust transformation portfolios under uncertain capability

30 November 2026. AI-assisted methodological note. Established scenario analysis and robust combinatorial optimization, not a novel theorem, health-economic appraisal or clinical allocation rule.

## 1. Distinguish eligibility from investment preference

Consider a finite set of candidate projects. Each candidate has a separately determined eligibility status. In the example, an unvalidated clinical candidate is excluded from the operational portfolio regardless of its optimistic modeled value. Research funding is a separate decision and is not modeled as authorization to deploy.

A portfolio is a subset of eligible projects satisfying required dependencies and mutual exclusions. Let S be a finite, nonempty set of scenarios, c_s(P) the incremental cost and v_s(P) a comparable benefit measure for portfolio P in scenario s. Costs include the defined complementary resources and shared prerequisites. All quantities are externally supplied assumptions, not estimated by the model.

Require c_s(P) <= B for every s. The resulting robust-feasible family F_B is nonempty if doing nothing costs zero and satisfies the constraints. The example uses a single fictional endpoint: additional appropriately completed service opportunities, with no overlapping patient counts. Real different clinical outcomes cannot be added this way without a defensible decision method.

## 2. Two decision criteria

The maximin criterion chooses a portfolio maximizing min_s v_s(P). It protects the least favorable modeled benefit across the selected scenarios, not actual clinical risk.

The minimax regret criterion chooses a portfolio minimizing max_s [M_s - v_s(P)], where M_s = max_{Q in F_B} v_s(Q). This benchmark compares only portfolios that satisfy the budget in every modeled scenario, so the oracle cannot choose a plan that violates the robust budget in another scenario. It does not assume advance knowledge of which scenario will occur in an actual health system.

Both criteria make no probability assumptions. They answer different questions and can select different portfolios. The selected scenarios, constraints, outcome metric and financial inputs determine the results. Neither criterion resolves clinical eligibility, distributional outcomes or political priorities.

## 3. Complementarity and prerequisites

The illustrative model uses additive project values plus a specified interaction term for one pair of complementary investments. A dependency must be funded before a dependent project is selected. A shared prerequisite is counted once even if multiple projects use it. A mutual exclusion represents two alternatives for the same defined service, preventing double counting.

A greedy ranking by standalone benefit per cost may fail because a prerequisite can have no independent measured benefit but enable a valuable service, or because two projects create value together. This is the established complementarity mechanism discussed in WP001. The present extension evaluates the consequences across scenarios.

## 4. Budget monotonicity and regret

If B2 >= B1, then F_B1 is a subset of F_B2, because every portfolio satisfying the lower budget also satisfies the higher budget. Thus the optimal maximin benefit cannot decrease when the budget increases, provided all other assumptions remain fixed.

The optimal maximum regret need not decrease: the scenario-specific benchmarks themselves change when more portfolios become feasible. For a minimal example, under a small budget the only feasible portfolio yields (0,0), so regret is zero. Under a larger budget, two alternatives with benefits (1,0) and (0,1) become feasible, but no portfolio can deliver both. Scenario-specific benchmarks become (1,1); the smallest maximum regret is now one. Thus comparisons of regret across budgets require care. This is not a new optimization theorem.

## 5. Empirical interpretation

Use defensible scenario values, common definitions and evidence on actual costs and outcomes. Examine omitted dependencies, uncertainty, time horizon, opportunity cost, double counting, alternative care, patient outcomes and affordability. A robust budget constraint across a finite set is not a guarantee of affordability outside that set. A beneficial-looking clinical candidate must not enter the eligible set solely because of its score.

The companion simulation is a small exhaustive enumeration for education. It is not a procurement recommendation or national fiscal forecast. In a real programme, evaluate appropriate multidimensional outcomes and noncompensatory clinical and legal constraints before considering trade-offs. Record why a candidate was excluded and the evidence required to revisit it.
