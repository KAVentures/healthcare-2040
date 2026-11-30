# Therapeutic translation resource laboratory

All quantities and progression assumptions are invented. The model describes abstract homogeneous research candidate-equivalents, not drugs, actual trials, approval probabilities, patients or health outcomes. No biological design or clinical instructions.

## Mechanism

A new candidate-equivalent enters validation at the end of each period. Five serial stages represent independent validation, early investigation, confirmatory investigation, review and delivery-readiness translation. Work starts within both a per-period capacity and a concurrent work cap. Work matures after a fixed positive lag and splits into a stipulated advancing fraction and an unsuccessful exit. Successful final-stage exits are abstract translated candidate-equivalents, not approved medicines or treated people. Each stage has invented resource cost per start; intake has its own cost. Costs of ongoing work are booked at start; later resource use and revenue are not modeled.

Maturing work is processed before new starts. A temporary disruption affects new starts in a stage, not scheduled completion of work already active. Existing work can wait indefinitely. The model has no prioritization, retries, withdrawals, varying risk, candidate dependence, empirical efficacy, uncertainty about actual stage durations, or patient-level delivery. Independent validation is a conceptual stage, not a substitute for clinical or regulatory processes.

## Reproduce

    node research/simulations/therapeutic-translation/cli.mjs summary
    node research/simulations/therapeutic-translation/cli.mjs trajectories
    node research/simulations/therapeutic-translation/cli.mjs sensitivity
    node research/simulations/therapeutic-translation/cli.mjs bounds
    node research/simulations/therapeutic-translation/test_model.mjs

The model functions were executed directly in JavaScript: 69 explicit assertions and 811440 internal checks across the named runs and sensitivity grid. Additional internal checks ran during explicit boundary tests but are not included in that count. Node filesystem reproduction and independent review remain outstanding.

Twelve 60-period scenarios and 576 sensitivity configurations compare discovery, validation, clinical and delivery capacity, with alternative ordinary improvement and disruption/fallback. Stationary ceilings are necessary upper bounds under fixed assumptions, not finite-horizon predictions. See [summary](summary.csv), [inputs](inputs.json), [stationary bounds](stationary-bounds.csv) and [results](RESULTS.md). No actual investment ranking follows.

## Committed reproducibility records

[All 720 trajectory rows](trajectories.csv) and [576 sensitivity cases](sensitivity.csv) are committed as compact CSV. The Node test includes exact staged CSV reproduction checks for both, in addition to summary and stationary bounds. The filesystem test is provided but has not been independently executed. See [WP032](../../working-papers/032-therapeutic-translation.md) for the derivation.
