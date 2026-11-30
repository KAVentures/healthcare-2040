# Weekly primary and community care flow laboratory

Entirely invented aggregate service, not a clinical triage policy, patient-level decision system, staffing estimate or national forecast. Two synthetic access groups A and B have stipulated arrivals and digital route shares; they are not demographic categories. The earlier cohort-list design was abandoned because repeated splitting made it computationally expensive. This implementation aggregates equivalent group/stage states and deliberately does not estimate individual waiting or episode ages.

Each episode enters either digital or alternative entry. Digital contacts may require extra review before branching into direct, physical, specialist or community service. All branches have a fixed follow-up fraction; the remainder exits. Later stages are processed first, so transfers enter a receiving queue for the next week. New arrivals are inserted at period end. Within each stage, capacity is shared proportionally to current group stocks; this is a fluid accounting assumption and not a clinical allocation method.

An outage reduces digital capacity and diverts an assumed share of new digital arrivals to the alternative route. Existing digital backlog stays in its queue. The fallback scenario increases alternative capacity during the event. The surge and expanded-demand scenarios are assumptions, not estimated demand responses.

The model omits actual clinical appropriateness, priority, variable service times, noncontact, abandonment, death, repeated episodes, disease heterogeneity, external work, resource costs and clinical outcomes. Closing stock includes ordinary pipeline transit and right-censored recent arrivals. Snapshot sums are not observed waiting times or patient-days. Completion here means exit from this mathematical perimeter only.

## Reproduce

    node research/simulations/primary-community-flow/cli.mjs summary
    node research/simulations/primary-community-flow/cli.mjs weekly
    node research/simulations/primary-community-flow/cli.mjs sensitivity
    node research/simulations/primary-community-flow/test_model.mjs

The model functions and 1685 explicit assertions were executed in JavaScript during preparation, in addition to internal conservation and capacity checks for each trajectory. The exact model function source is exported; Node CLI and file-reproduction wrapper have not been independently executed. [Inputs](inputs.json) · [Results](RESULTS.md) · [Weekly data](weekly.csv) · [Summary](summary.csv) · [Sensitivity](sensitivity.csv). No empirical calibration or independent validation.
