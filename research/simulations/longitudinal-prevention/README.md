# Longitudinal prevention cohort laboratory

Research-only deterministic state-transition accounting, using entirely invented assumptions. Not calibrated to diabetes, cardiovascular disease, a specific technology, country, clinical risk or currency. No real patient records, medical recommendations or automated decisions.

    python research/simulations/longitudinal-prevention/model.py
    python research/simulations/longitudinal-prevention/model.py --sensitivity
    python -m unittest discover -s research/simulations/longitudinal-prevention -p 'test_*.py'

[Inputs](inputs.json) · [Results](RESULTS.md) · [Annual CSV](annual-results.csv) · [Sensitivity CSV](sensitivity.csv) · [WP020](../../working-papers/020-durable-prevention.md).

The closed cohort starts disease-free. Reach assigns initial active participation; retention applies at each year end to surviving disease-free participants. No reentry. Each cycle applies a competing death probability first, then disease incidence conditional on survival; disease is irreversible and only existing disease cases face the disease-state death probability in that cycle. New cases face that probability next year. Disease-free participants who leave the programme return to baseline incidence, with no residual effect. The active group's assumed relative reduction wanes geometrically. All quantities are expected counts, not independent samples.

Costs are abstract 2026 units, charged at start of each cycle for active participation and existing disease, plus identical setup cost in all scenarios. Costs are discounted; disease-free person-years are undiscounted beginning-of-cycle approximations, not QALYs. No half-cycle correction, baseline heterogeneity, adverse effects, actual delivery bottlenecks, screening, changing population, or treatment effects after disease. Ordinary care costs common to scenarios are omitted. The same setup cost for every scenario is a simplification; zero effect is included as a failure scenario rather than no-programme comparator.

Outputs are conditional mechanisms, not evidence that prevention saves money. The DPP and AI-led DPP trial estimates were deliberately not used to calibrate transitions. CSV arithmetic calculated separately in JavaScript; Python execution and independent appraisal pending.
