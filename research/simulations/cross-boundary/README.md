# Cross-boundary incentives: synthetic research prototype

Standard-library Python accounting for WP006. All intervention effects and cash amounts are invented. Not a forecast, clinical resource allocation tool, Swedish regional budget or authorized payment mechanism.

Run from repository root:

    python research/simulations/cross-boundary/model.py
    python -m unittest discover -s research/simulations/cross-boundary -p 'test_*.py'

The model reports the feasible nonnegative transfer interval from the first actor to the second, given independently provided net cash benefits. It also calculates net time release and a deterministic completion bound. It never assumes released time equals actual cash. It does not infer a clinical decision or automatically translate cost into staffed capacity.

[Worked results](RESULTS.md) were calculated separately during editorial preparation. Python execution remains pending. Use actual local data, independent appraisal, clinical eligibility and lawful financing review before any application.

## Additional sensitivity analysis

See [27-scenario sensitivity grid](SENSITIVITY.md), [CSV](sensitivity.csv) and [code](sensitivity.py). This separates scenario-specific financing feasibility from a single transfer that works across all cases. The scenario grid is not a probability distribution.
