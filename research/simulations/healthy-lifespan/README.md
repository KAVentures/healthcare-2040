# Synthetic healthy-lifespan cohort

All data are invented. The model is a four-state closed cohort with three living states (capable for a hypothetical activity, limited function, high support) and absorbing death. It is not a definition of healthy ageing, a clinical scale, an individual prediction, a quality-adjusted life-year model or a national forecast. No state represents a person's worth.

## Mechanism

A fixed baseline annual transition matrix acts on an initial cohort. Scenario multipliers modify off-diagonal transitions toward greater limitation, toward improved function, and toward death separately; the diagonal is the residual. Infeasible rows are rejected rather than silently normalized. A stipulated effective exposure is zero before start, then coverage times persistence raised to elapsed years. This is a population-average transition modifier, not a model of individually observed uptake or an empirical causal effect. Repeated blending does not track individual exposure histories or selection.

The trapezoidal half-cycle approximation averages opening and closing state stocks to estimate occupancy during each year. Alive occupancy equals the sum of all living-state occupancies. Cost and support resource units are invented weights; program cost is booked on exposed alive occupancy. Support efficiency changes resource weights but not clinical outcomes. No age progression, birth, migration, changing risk, heterogeneous people, competing external causes, within-year transitions, diagnosis, individual care eligibility, or actual intervention is modeled.

## Reproduce

    node research/simulations/healthy-lifespan/cli.mjs summary
    node research/simulations/healthy-lifespan/cli.mjs trajectories
    node research/simulations/healthy-lifespan/cli.mjs sensitivity
    node research/simulations/healthy-lifespan/test_model.mjs

The model functions were executed directly in JavaScript: 79 explicit assertions and 159840 internal checks in the named scenarios and grid, excluding additional internal checks during boundary tests. Node filesystem reproduction and independent review remain outstanding.

[Inputs](inputs.json) · [Summary](summary.csv) · [Comparisons](comparisons.csv) · [Results](RESULTS.md). There are 12 named configurations and 432 sensitivity combinations. Neither a probability distribution nor an empirical forecast is supplied.

## Published data and methods

[480 trajectory rows](trajectories.csv) · [432 sensitivity cases](sensitivity.csv) · [WP034](../../working-papers/034-healthy-lifespan.md). The [observation companion](../healthy-lifespan-observation/README.md) studies incomplete measurement separately. No independent appraisal.
