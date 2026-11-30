# Cross-setting interface laboratory

A synthetic fluid flow mechanism, not a discharge policy, prediction, clinical risk score or staffing calculator. One unit is a fictional transition obligation, not necessarily a patient or an admission. Two invented groups differ in demand and feedback assumptions; they are not demographic classifications. No empirical values are used.

## Mechanism

A new obligation enters preparation. Preparation produces a request for acceptance. Acceptance may reject a fraction for rework, or send an accepted obligation to receiving service. Receiving may complete the obligation or send it to a recovery queue because of a stipulated return or extra work. Recovery re-enters preparation. Events change capacity or new demand for specified weeks. Stage transfers enter next week's stocks, never the current service pool. All capacities are in comparable obligation-equivalents per week, not paid hours. Within each stage, service is shared proportionally to current group stocks; this is arithmetic, not clinical prioritization.

Every unit is either unresolved in one of four stocks or completed within the model perimeter. A return remains the same synthetic obligation, not a new person. Completion is an accounting exit, not an actual improvement in health. The model omits death, urgent clinical prioritization, abandonment, multiple simultaneous obligations, distinct case severity, resource sharing across stages, patient preferences, outside services, household time and measured outcomes. It does not estimate individual waiting or causal effects.

## Reproduction

Run from the repository root with Node.js:

    node research/simulations/transition-interface/cli.mjs summary
    node research/simulations/transition-interface/cli.mjs weekly
    node research/simulations/transition-interface/cli.mjs grid
    node research/simulations/transition-interface/cli.mjs verify

The exact exported simulation functions were executed during preparation, with 69 explicit verification assertions and 22646 internal checks in the 12 principal runs; grid runs also execute internal checks. Node command-line wrapper and independent file reproduction are not executed. CSV uses rounded decimal output; internal calculations use full floating-point precision.

[Scenario inputs](inputs.json) · [Results and limitations](RESULTS.md) · [Weekly group records](weekly.csv) · [Scenario summaries](summary.csv) · [Sensitivity grid](sensitivity.csv) · [WP025](../../working-papers/025-cross-setting-interface.md).
