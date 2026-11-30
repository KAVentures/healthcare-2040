# Paired diagnostic information laboratory

Entirely invented binary correctness outcomes, not patient data, a clinical rule, diagnostic sensitivity or a recommendation to order tests.

Given marginal correctness a and b, the joint correct probability lies between max(0,a+b-1) and min(a,b). The overlap parameter interpolates across this feasible interval; it is not a correlation coefficient. Four joint cells represent both correct, only baseline correct, only augmented correct, and neither correct. An available augmented result replaces the baseline in this toy comparison; unavailable results retain the baseline. Availability is assumed independent of paired correctness within each fictional group. Actual missingness may depend on disease, data quality and access.

The optional abstract reference resolver operates on a stipulated fraction of disagreements. The model assumes disagreements can be identified and that a resolver can restore some baseline-correct/augmented-wrong cases without introducing new errors. These strong assumptions make it an illustration of potential value, not a practical verification system. Binary correctness disagreements may not be observable from actual outputs. No clinical priority, capacity allocation, utility or treatment outcome is modeled.

The two fictional groups differ in availability and marginal correctness. They are not demographic categories. Results concern expected correctness of abstract cases, not clinical outcomes. 300 sensitivity combinations, 8 named scenarios, 5946 explicit assertions executed directly in JavaScript. Node filesystem reproduction supplied but not independently run.

    node research/simulations/paired-diagnostic-information/cli.mjs summary
    node research/simulations/paired-diagnostic-information/cli.mjs sensitivity
    node research/simulations/paired-diagnostic-information/test_model.mjs

[Inputs](inputs.json) · [Summary](summary.csv) · [Sensitivity](sensitivity.csv). No empirical calibration.
