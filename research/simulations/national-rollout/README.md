# National rollout sequencing laboratory

All projects, budget units, output units and numerical profiles are invented. The profiles are abstract constraint patterns, not Sweden, England, the US, Germany or resource-constrained country estimates. No clinical allocation, real fiscal forecast, clinical authorization or health outcomes. The country-policy companion is separate.

A project may start once, at the beginning of a year, if its externally stipulated eligibility and earliest start are satisfied and all predecessors were commissioned by the prior year. It consumes capital and independent review and implementation slots during that year. It is commissioned at year end; from the next year onward it incurs annual operating cost and produces externally stipulated additive output for two abstract groups. Foundation and receiving projects are prerequisites, not output sources. All projects are assumed to succeed if started, a strong unrealistic assumption. No study result or gate is inferred by the solver. No retirement, borrowing, carryover, delay, uncertainty, capacity reuse across years or actual health valuation. Terminal running costs must fit an invented next-period envelope; optional terminal group output floors are abstract constraints, not clinical targets.

The exact algorithm uses backward dynamic programming on year and commissioned subset. It maximizes cumulative stipulated output, then minimizes cumulative spending. A terminal floor may make the problem infeasible. The comparisons are two heuristics: immediate output and immediate output plus descendant potential. Both are given an exact future viability oracle to prevent infeasible paths; they are not independent online policies. Neither is claimed to approximate general national planning. The grid explores capital budgets, recurrent costs, evaluation and implementation slots, an externally blocked local gate and a temporary funding shock. The shock is known to the deterministic planner from the outset. All annual rows record the exact chosen witness, not actual forecasts.

925 explicit assertions executed directly in JavaScript, including independent forward exhaustive enumeration on small instances. Node filesystem reproduction supplied but not independently executed. The grid has 216 combinations per abstract profile (1,080 total), each with 15 annual decisions. Named cases also examine terminal access floors. No empirical calibration.

    node research/simulations/national-rollout/cli.mjs summary
    node research/simulations/national-rollout/cli.mjs grid balanced
    node research/simulations/national-rollout/cli.mjs annual balanced
    node research/simulations/national-rollout/test_model.mjs

[Named summaries](summary.csv) and [named trajectories](named-trajectories.csv); per-profile grid and annual files are documented in [data dictionary](DATA.md). No country ranking or actual funding recommendation.
