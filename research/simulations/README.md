# Reproducible starting model

This is a deliberately simplified capacity bound, not a discrete-event simulation, prediction, clinical validation or empirical estimate. It assumes every episode visits each stage once, identical deterministic daily capacities, adequate demand and no variation, routing, rework, safety constraints or blocking. Real queues require stochastic modelling and validation.

Run with Python 3 (standard library only):

    python research/simulations/bottleneck.py
    python -m unittest discover -s research/simulations -p 'test_*.py'

The synthetic baseline uses capacities 140, 110, 90, 100, 130 episodes/day. Increasing clinician capacity by 20% changes the clinician stage to 132 but leaves the upper bound at 90. Increasing diagnostics by 20% changes the binding constraint and raises the theoretical upper bound to 100. Increasing both diagnostics and rooms can move it again. The script prints sensitivity over gains, demand and interventions. These are illustrative arithmetic results, not estimates of actual AI benefit.

Next (#5, #8): incorporate stochastic arrivals, urgency, branching, service-time distributions, staffed beds, admission and discharge, rework, outcome measures, uncertainty and empirical calibration. Compare AI and non-AI interventions on costs, health outcomes, waiting tails, equity and clinician wellbeing.

## Public-health observation and evaluation extension

- [Representative observation](public-health-representativeness/README.md): finite-population outcome bounds and standardization, with invented strata.
- [Intervention evaluation](public-health-intervention-evaluation/README.md): deterministic contrasts separating measurement changes, nonparallel counterfactual trends and spillover. Not a causal estimator or policy tool.
