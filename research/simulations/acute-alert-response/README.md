# Synthetic acute alert and response laboratory

Research-only deterministic fluid accounting. No patient data, clinical thresholds, alerts, triage, suppression or treatment instructions. All episode counts, capacities, parameters and time units are fictional. The model cannot estimate clinical effects or decide how long a patient may wait.

## Mechanism and assumptions

A new cohort of stipulated reference episodes and non-episodes arrives each period. Missing coverage, missed detection and loss of a representative notice during hypothetical grouping are distinct. A detected episode creates one potential representative and a stipulated number of repeated notices. Grouping retention is an assumed oracle-like parameter, not a practical algorithm. Repeats are modeled as redundant review work and cannot independently create a response opportunity; a real repeated alert might carry crucial new information. False notices are abstract review items; a fixed fraction produces receiving work with no reference episode, not necessarily clinically inappropriate care.

There are two abstract resource stages, review and receiving. They process synthetic cohorts in arrival order, proportionally across classes within a cohort. This is purely arithmetic, not clinical prioritization. Review of a representative creates receiving work, while repeat review consumes capacity without creating additional work. Receiving runs before review, preventing same-period completion of new transfers. Work is never abandoned or escalated; all of these are deliberately unrealistic assumptions for actual urgent care.

The arbitrary observation window counts receiving completions within a fixed number of periods after arrival. It is not a clinical deadline. Cohorts without complete window observation at study end are censored from the window-specific denominator, but remain visible in total reference counts. Non-detection, absent coverage, grouping loss, unresolved review and unresolved receiving are tracked separately. Ordinary care outside the modeled alert pathway is not represented. A completed reference episode does not establish appropriate assessment, treatment, recovery or patient benefit.

## Reproduce

    node research/simulations/acute-alert-response/cli.mjs summary
    node research/simulations/acute-alert-response/cli.mjs trajectories
    node research/simulations/acute-alert-response/cli.mjs cohorts
    node research/simulations/acute-alert-response/cli.mjs sensitivity
    node research/simulations/acute-alert-response/test_model.mjs

1536 period rows, 1536 arrival-cohort outcome rows and 1944 factorial sensitivity cases. 90 explicit assertions and 1881600 internal balance/capacity checks executed directly in JavaScript for named and grid runs; Node filesystem reproduction and independent review remain outstanding. Repeated counts and sensitivity cases are not independent patients or empirical observations.

[Inputs](inputs.json) · [Summary](summary.csv) · [Results](RESULTS.md). No calibration, clinical priority, live alert logic or implementation authority.

## Published reproducibility records

[1,536 period rows](trajectories.csv) · [1,536 arrival-cohort outcome rows](cohorts.csv) · [1,944 sensitivity configurations](sensitivity.csv) · [WP037](../../working-papers/037-temporal-alert-response.md). The included Node test compares the generated data byte-for-byte, but has not been run in the filesystem. These are deterministic research outputs, not independent observations.
