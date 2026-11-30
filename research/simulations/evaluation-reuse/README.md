# Synthetic shared evaluation accounting

Research prototype for WP005, not clinical software. Standard-library Python; execution testing is pending.

    python research/simulations/evaluation-reuse/model.py
    python -m unittest discover -s research/simulations/evaluation-reuse -p 'test_*.py'

For a fixed candidate/version, compare separate common and local assessment work with one common package, coordination, residual common work, adaptation and local assessment. Reuse fractions are externally provided and synthetic. The model calculates cost differences, not time savings, evidence quality, clinical benefit or local authorization. It assumes all work is completed at the same defined quality; empirically investigate that premise.

A uniform full-transfer case exposes a simple break-even condition. A partial-transfer scenario can be more expensive even at several sites. Treat shared infrastructure as a candidate investment, not an inevitable solution. Count maintenance and version changes in a future empirically calibrated model.
