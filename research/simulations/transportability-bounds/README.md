# Transportability sensitivity laboratory

Companion to WP018. Research-only interval arithmetic for a common binary endpoint and externally supplied causal contrast ranges. No real data, actual country effects, clinical decisions or patient allocation. The model is not a causal estimator, inference procedure or clinical risk threshold.

    python research/simulations/transportability-bounds/model.py
    python research/simulations/transportability-bounds/model.py --grid
    python -m unittest discover -s research/simulations/transportability-bounds -p 'test_*.py'

A supported stratum has an assumed source risk difference and maximum allowed absolute deviation. An unsupported stratum begins with [-1,1]. An optional local constraint intersects the corresponding interval; inconsistent constraints are explicitly flagged. Target weights must be nonnegative and sum to one. The model sums the bounds with those weights and records each weighted width.

[Inputs](inputs.json) · [Results](RESULTS.md) · [Sensitivity CSV](results.csv). Results calculated separately in JavaScript, Python tests not executed. The 70 scenarios are not a distribution or empirical frequencies.

Use qualified causal and clinical reviewers before specifying any real intervals. Credible source effects, appropriate outcome definitions, valid local evidence, population weights and assumptions are not produced by this model. The resulting bounds do not include sampling uncertainty and must not be interpreted as confidence intervals. The model does not resolve intervention eligibility or clinical authorization.
