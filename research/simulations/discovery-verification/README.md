# Discovery and verification laboratory

Companion to WP022. All inputs are fictional; no empirical AI or biomedical research dataset, real clinical result or acceptance standard.

The 432 scenarios vary candidate volume, verification capacity, candidate validity and two verifier characteristics. Inspection is representative, with fixed composition and performance. Expected valid and invalid accepted counts are conditional on these assumptions. The model omits duplicate ideas, adaptive selection, correlations, downstream replication and actual clinical trial constraints.

    python research/simulations/discovery-verification/model.py
    python -m unittest discover -s research/simulations/discovery-verification -p 'test_*.py'

The [CSV](sensitivity.csv) was computed separately in JavaScript. Python execution remains unverified. Scenario counts are not probabilities. The example is a mechanism demonstration: a generation-only investment can hit a verification ceiling. It does not justify a real-world threshold or investment amount. Appropriate clinical and scientific review remain separate.
