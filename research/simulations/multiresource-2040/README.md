# Multi-resource 2026–2040 transition laboratory

Research-only deterministic prototype. **All scenario inputs are invented.** This is not a national healthcare forecast, staffing tool, clinical decision tool or validated health-economic model. No real patient or institution data.

This extends the earlier one-resource transition model without replacing it. The new model separates two workforce roles, FTE stocks and flows, productive hours, task-level AI effects, review/rework, physical slots, demand and backlog.

## Reproduce

    python research/simulations/multiresource-2040/model.py
    python research/simulations/multiresource-2040/model.py --terminal
    python -m unittest discover -s research/simulations/multiresource-2040 -p 'test_*.py'

The [scenario input](scenarios.json) is machine-readable. The [120-row results](results.csv) and [worked discussion](RESULTS.md) were calculated in JavaScript during preparation using the same stated equations; Python execution and test execution are not claimed. Rounding may differ.

## Boundary and initial state

A single hypothetical service has a fixed episode mix. Each episode requires one physician hour, 1.8 nursing hours and one physical receiving slot. The service begins with 100 physician FTE and 180 nursing FTE, 1,400 and 1,450 productive hours per FTE before an additional 10% reserve, 120,000 physical slots, 125,000 arrivals and 5,000 opening backlog. These quantities are not measurements. Reserve hours may support resilience or other obligations and are not assumed available for routine care.

Workforce stocks grow by specified entrants and exits each year. Exit improvements ramp only in the retention scenario and do not follow automatically from AI. Demand and physical capacity grow at independent rates. An additional demand term is an assumed access-related increment, not a fitted elasticity or a count of induced inappropriate care.

## Work and cost

Per role, net hours released per episode equal uptake times successful eligible-work saving minus extra review/rework. Positive release is only partly applied to extra service; negative release increases required work. Uptake ramps linearly to a terminal value. Per-use success, eligibility and time reduction are held constant in each scenario. This is not an empirically estimated capability curve.

Completions are a fluid bound given opening backlog, arrivals, both role capacities and physical capacity. No attrition, prioritization, scheduling variability or case-mix shift. Closing backlog is an accounting stock, not an individual waiting time. The same role may contain several different specialties; the model cannot determine real skill substitution.

Costs are abstract real units: annual physician FTE 150,000, nursing FTE 75,000, physical slot capacity 15, and nonstaff variable cost 60 per completion. Technology costs are charged per completion times a programme-coverage ramp, not per role call; costs of incomplete attempts are omitted. Fixed programme costs ramp. There is no modeled payroll cut from released time. Discounted cost uses 3% purely as an assumption, not a national recommendation.

## Scenario comparisons

Reference; constrained; cognition-only; accelerated joint; additional demand; high review; retention; physical-only. The main effect is a conditional comparison under assumed parameters. Reference and cognition-only use the same workforce, demand and physical growth. Physical-only isolates one ordinary capacity change. The accelerated joint scenario changes both technology and physical supply. The retention scenario adds an exogenous improvement to exits, not an estimated effect of AI.

## Limitations and future empirical work

Validate against local task data, actual FTE and productive hours, capacity and demand, and independent clinical outcomes. Introduce heterogeneous episodes, more roles, stochastic queues, alternative routes, observed price trajectories, costs of failed attempts, quality, equity and financial protection where data support them. Do not interpret case counts as health gain or use this model to decide clinical authority.

See [WP007](../../working-papers/007-multiresource-transition.md), [WP008](../../working-papers/008-coverage-and-health-outcomes.md) and [review 16](../../evidence-reviews/2026-workforce-and-quantitative-transition.md).

## Inverse planning extension

The [sensitivity grid and inverse analysis](SENSITIVITY.md) vary review, additional demand, retention and physical growth, and establish when a role-capacity bound prevents clearing the backlog through physical growth alone. See WP009 for assumptions and proof. CSVs were separately calculated; Python execution remains pending.
