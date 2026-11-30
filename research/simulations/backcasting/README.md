# Backcasting dependency laboratory

Synthetic educational prototype for WP014, not a programme schedule, clinical authorization or estimate of evaluation time. All durations are invented months. Unlimited parallel resources, fixed dependencies and successful gates are assumed except in the blocked example. No budget, staffing contention, rework, uncertain outcome, clinical effects or alternative pathways are represented.

The model asks how preparation and institutional bottlenecks change the earliest theoretical date of an observed outcome. It keeps evaluation and authorization in the dependency graph; no scenario shortens them merely to accelerate deployment.

    python research/simulations/backcasting/model.py
    python research/simulations/backcasting/sensitivity.py
    python -m unittest discover -s research/simulations/backcasting -p 'test_*.py'

[Inputs](scenarios.json) · [Results](RESULTS.md) · [Machine-readable results](results.json) · [Sensitivity grid](sensitivity.csv). Results were calculated separately in JavaScript during preparation, not by executing the supplied Python. Tests remain unexecuted.

A failed evidence gate blocks dependent activities. In actual care an unsuccessful evaluation may lead to a different candidate, not an eventual automatic approval. Reconstruct actual dependencies, alternative routes, costs and evidence with local teams before using planning analysis.
