# Synthetic competence retention laboratory

All inputs and normalized skill states are invented. No student, clinician, actual skill score, licensure standard, medical performance or patient outcome is represented. This is a mechanism model for educational research, not a curriculum optimizer or personnel decision tool.

Three fictional domains (routine reasoning, rare exception handling and verification) have separate initial state, decay, learning coefficient, guided-practice transfer and illustration-only floor. A fixed monthly budget is split between independent and guided practice, with separately stipulated allocation weights. Effective independent learning exposure is independent practice plus a fraction of guided practice. After decay, learning reduces the remaining gap to one. The bounded state is not a calibrated probability of clinical correctness.

A separate assisted-performance proxy uses stipulated rescue and induced-error factors. It demonstrates how immediate assisted output can differ from retained competence. The availability-weighted proxy is a convex combination of independent and available-assisted values; it does not model actual clinical recovery. During a fictional outage it reduces to the independent state. Practice budgets are held fixed during outages: the outage is an assessment condition, not a simulation of tutor disruption.

The model assumes homogeneous aggregate domains, no cross-skill learning, fixed coefficients, no variation across learners, no measured instructor capacity, no physical or communication skills, and no changing role requirements. Independent skills can decay and improve at the same time. Neither the floor nor any weight is a recommended educational threshold.

## Reproduce

    node research/simulations/competence-retention/cli.mjs summary
    node research/simulations/competence-retention/cli.mjs trajectories
    node research/simulations/competence-retention/cli.mjs sensitivity
    node research/simulations/competence-retention/cli.mjs inverse
    node research/simulations/competence-retention/test_model.mjs

The model functions were executed directly in JavaScript during preparation, including 1053 explicit assertions and 1536 additional sensitivity range checks. Internal practice-budget and state checks ran on every simulated period. Node filesystem reproduction and independent review remain outstanding. The 720 trajectory records and 768 sensitivity combinations can be generated with the CLI; summary and inverse effort files are committed. No scenario probabilities or empirical predictions.

[Inputs](inputs.json) · [Summary](summary.csv) · [Inverse effort](inverse-effort.csv) · [Interpretation](RESULTS.md).
