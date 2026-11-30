# Federated correction and follow-up accountability audit

Synthetic follow-on to WP042; issues #19 and #25. No patient information, clinical guidance, operational authority, actual permissions, or measured incidence of correction failures.

Three abstract reference profiles, three stipulated scope masks, and ten receiver event sequences crossed independently for three receivers produce 9,000 cases and 27,000 receiver records. The modes include missing, received, reviewed, completed, stale, out-of-order, conflicting, late, duplicate and unlinked completion. Reference version and prior reliance are supplied independently. A completed chain requires permitted, matching receipt, strictly later matching review, and still later matching completion; all must be visible at the audit cutoff. Conflict or unexpectedly advanced version invalidates the freshness predicate. This is intentionally conservative and not a production protocol. Scope violations remain visible and are not usable. Outstanding responsibility is measured only against stipulated assignments; restricted access does not discharge an assignment.

The full factorial is a deliberately balanced mathematical construction, not a probability distribution. In the all-permitted first-amendment profile, 504 of 1,000 constructed cases show a receipt at all three receivers while at least one independently assigned obligation remains open. 8 cases have all assigned obligations linked to completion. The example demonstrates that receipt and action are different observables, not actual failure rates.

## Reproduction

    node research/simulations/federated-correction-audit/test_model.mjs
    node research/simulations/federated-correction-audit/cli.mjs verify
    node research/simulations/federated-correction-audit/cli.mjs summary
    node research/simulations/federated-correction-audit/cli.mjs cases amendment all
    node research/simulations/federated-correction-audit/cli.mjs receivers amendment all

324019 explicit assertions executed against the same functions in a JavaScript runtime before commit; Node filesystem verification supplied but not executed here. The data are generated from the model, not independently collected. The expected mode truth tables are specified separately from the receiver audit and exercise all factorial cells. See [data dictionary](DATA.md), [summary](summary.csv), [research protocol](../../protocols/federated-correction-accountability.md) and [working note](../../working-papers/federated-correction-accountability.md).
