# Representative observation laboratory

Synthetic aggregate binary-outcome accounting only. No actual people, population profiles, clinical or surveillance decisions. Groups A and B are abstract strata, not demographic categories.

For stratum j, N is the target population, observed is the count with a verified binary outcome, and positive is the observed positive count. The missing outcomes can be positive or negative. The unrestricted finite-population proportion lies between positive/N and (positive+missing)/N. The bounds are sharp given these counts and no additional assumptions. If independent evidence justifies a restriction on the missing positive fraction, integer rounding yields a possibly narrower identification interval. Infeasible restrictions are rejected. The supplied restricted interval is wholly invented, not evidence.

Pooled observed and population-standardized observed proportions are separately reported. The standardized estimate uses each stratum's population weight and its observed positive rate; it is undefined if any stratum has no observation. Neither is necessarily the true population proportion under within-stratum selection. No random sampling or reference misclassification is modeled. These bounds are not confidence intervals and do not quantify sampling uncertainty.

Contrasts subtract the two intervals under no cross-population constraints. They are descriptive and not causal. Correlated missing outcomes or shared information could change the sharp contrast interval under additional assumptions.

The grid contains 864 distinct combinations of target weights, observation shares, observed outcome fractions and assumptions. 5744 explicit assertions were executed directly in JavaScript, including exhaustive small-count endpoint checks. Node filesystem reproduction supplied but not independently executed.

    node research/simulations/public-health-representativeness/cli.mjs summary
    node research/simulations/public-health-representativeness/cli.mjs sensitivity
    node research/simulations/public-health-representativeness/test_model.mjs

[Examples](examples.json) · [Summary](summary.csv) · [Sensitivity](sensitivity.csv). No real data, sampling design, causal effect or national forecast.
