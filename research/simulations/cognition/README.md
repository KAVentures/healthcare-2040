# Synthetic cheap-cognition economics

Companion to [WP002](../../working-papers/002-cheaper-cognition.md). Synthetic expected work and expenditure identities only; not a forecast, healthcare budget, clinical model or staffing recommendation. Standard library Python. Execution tests supplied but not run in this session.

    python research/simulations/cognition/model.py
    python -m unittest discover -s research/simulations/cognition -p 'test_*.py'

The task model separates eligible task share, uptake, successful use, time reduction, review/rework, allocation to additional care, staffed hours, receiving capacity and demand. Output is a fluid completion bound. Expenditure comparisons use a hypothetical proportional reduction in unit variable cost, a proportional change in volume and incremental fixed cost. The elasticity example assumes the same proportional reduction in unit cost and effective patient-facing price; this restrictive condition is not established in healthcare.

Use locally measured task time, independent patient and clinical outcome evidence, receiving capacity and financing. A positive capacity bound does not establish safe delegation; a favorable financial result does not justify unsafe care. No empirical estimates of future AI capability or health spending are encoded.
