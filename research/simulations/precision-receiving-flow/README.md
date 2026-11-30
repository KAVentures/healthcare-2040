# Precision receiving-flow laboratory

Fictional homogeneous service opportunities, not a clinical triage policy, patient-level decision tool, outcome forecast or actual diagnostic performance. Two abstract groups have stipulated arrivals, eligibility and access. These are not demographic categories.

New opportunities enter at period end. Those outside stipulated eligibility leave to an ordinary route, whose actual outcomes are not modeled. Eligible opportunities lacking access are recorded separately rather than counted as completed care. Three queues represent acquisition, interpretation and receiving services. A stipulated fraction of interpreted episodes requires receiving work; the remainder exits as nonactionable. That label is not independently established clinical appropriateness. Receiving completion is abstract service activity, not actual treatment or health benefit.

Each queue shares capacity proportionally to current group stocks; this is fluid accounting, not clinical prioritization. Later stages are processed first, so transfers wait until the following period. A stipulated fraction of receiving completions is inappropriate, solely to illustrate why more activity need not equal more appropriate work. It does not depend on other parameters or estimate false-positive diagnostic rates. The model omits actual case mix, urgency, deterioration, variable duration, repeated tests, outside care, patient choice, death and clinical outcomes. Resource units are invented costs, not money.

The 1040 longitudinal rows and 486 sensitivity combinations compare complementary capacity, access, downstream work and stipulated inappropriate completions. 45 explicit assertions and 309504 internal checks executed in JavaScript across named and grid runs; Node filesystem reproduction not separately run. No empirical calibration.

    node research/simulations/precision-receiving-flow/cli.mjs summary
    node research/simulations/precision-receiving-flow/cli.mjs trajectories
    node research/simulations/precision-receiving-flow/cli.mjs sensitivity
    node research/simulations/precision-receiving-flow/test_model.mjs

[Inputs](inputs.json) · [Summary](summary.csv) · [Results](RESULTS.md). No actual clinical rule.
