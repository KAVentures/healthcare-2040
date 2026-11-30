# Coverage and outcome accounting

A small synthetic research example for WP008. Inputs are illustrative conditional probabilities and no clinical effects are estimated. The endpoint is a generic favorable outcome, not a diagnosis, survival prediction or acceptable clinical risk.

    python research/simulations/coverage-outcomes/model.py
    python -m unittest discover -s research/simulations/coverage-outcomes -p 'test_*.py'

The model reports the whole-cohort endpoint rate, an exact arithmetic decomposition between two scenarios and missing-outcome bounds. It does not derive outcomes from the multi-resource model or establish causal effects. No clinical safety or delegation threshold is calculated. Noncompletion can include care through another route. Test execution is pending.

Use real cohort follow-up, clinically meaningful endpoints, independent statistical and clinical review and appropriate study design. Do not use the code for individual care, acceptance or allocation.
