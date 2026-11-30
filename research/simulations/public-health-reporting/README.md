# Generic reporting-vintage laboratory

Synthetic deterministic administrative event counts. No infectious disease transmission, individual surveillance, clinical decision, actual public-health observation or operational threshold. This experiment distinguishes underlying generic event volume, mature reported count and immature reporting vintage. A stipulated ascertainment fraction maps volume to eventual reports, and a monotone completeness curve maps reports to publication age. Real revisions may decrease counts and real completeness may depend on many factors; neither is modeled.

A toy adjustment divides observed count by an assumed completeness fraction. It returns an undefined estimate when assumed completeness is zero. Estimating volume further divides by stipulated ascertainment. Exact assumptions recover the synthetic targets by construction, while misspecification can worsen error. The model does not estimate parameters from data, characterize uncertainty, implement an epidemiological nowcaster or recommend a correction for real reports.

The grid varies before/after ascertainment and reporting delay, assumed delay and generic volume changes. There are 729 configurations with four age-specific summaries each. The named scenarios contain 3060 vintage rows. 922 explicit assertions and 733827 internal checks executed directly in JavaScript. Node filesystem reproduction and empirical validation remain outstanding.

    node research/simulations/public-health-reporting/cli.mjs summary
    node research/simulations/public-health-reporting/cli.mjs vintages
    node research/simulations/public-health-reporting/cli.mjs sensitivity
    node research/simulations/public-health-reporting/test_model.mjs

Repeated vintages are not independent events. No patient data or real case estimates.
