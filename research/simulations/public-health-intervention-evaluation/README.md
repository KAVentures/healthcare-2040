# Public-health intervention evaluation laboratory

Deterministic aggregate toy model, no real people, disease, treatment, causal estimator or policy recommendation. A lower invented binary outcome probability is stipulated to be favorable for interpretation only.

## Design

Two abstract groups have 48 periods, a common additive trend and periodic variation. The treated group's counterfactual can differ through a secular trend and concurrent shock. Its actual outcome additionally includes a stipulated intervention effect, immediately or gradually applied. The comparison group may experience stipulated spillover. These are known by construction, not estimated. The recorded outcome probability is sensitivity times latent outcome probability plus false-positive probability times one minus latent outcome probability. Measurement may change at the intervention date independently of the latent effect.

The code calculates before-after and simple two-group, two-period difference-in-differences contrasts using averages of the pre and post periods. It separates the imposed mean treatment effect, counterfactual trend difference, spillover and measurement bias. This is not a fitted interrupted time-series analysis, nor does it quantify uncertainty, cluster effects, random sampling, temporal dependence, staggered adoption or real outcomes.

An oracle inversion uses the exact simulated measurement parameters to recover latent probabilities. This deliberately unavailable-in-general oracle shows that perfect measurement correction does not fix a counterfactual comparison contaminated by other changes. The model rejects infeasible probabilities rather than clipping latent rates.

## Reproduce

    node research/simulations/public-health-intervention-evaluation/cli.mjs summary
    node research/simulations/public-health-intervention-evaluation/cli.mjs trajectories
    node research/simulations/public-health-intervention-evaluation/cli.mjs sensitivity
    node research/simulations/public-health-intervention-evaluation/test_model.mjs

1152 longitudinal group-period rows and 1620 distinct parameter configurations. 650 explicit assertions and 318240 internal checks executed directly in JavaScript during preparation, excluding additional internal checks during boundary tests. Node filesystem reproduction and independent review remain outstanding.

[Inputs](inputs.json) · [Summary](summary.csv) · [Results](RESULTS.md). No inference of actual prevalence, intervention effectiveness, AI effects or public-health authority.

## Reproducibility records

[1,152 group-period rows](trajectories.csv) · [1,620 sensitivity configurations](sensitivity.csv) · [WP039](../../working-papers/039-public-health-representativeness.md). The included Node filesystem test compares committed CSV outputs but was not independently run. The JavaScript model functions and assertions were executed directly. No empirical observations.
