# Reproduction and review

Two standalone JavaScript entry points have no third-party package dependencies. From this directory:

    node model.mjs > reproduced-a.json
    node signal-experiment.mjs > reproduced-b.json
    node -e "const fs=require('fs');for(const [a,b] of [['summary.json','reproduced-a.json'],['signal-summary.json','reproduced-b.json']]){if(JSON.stringify(JSON.parse(fs.readFileSync(a)))!==JSON.stringify(JSON.parse(fs.readFileSync(b))))process.exit(1)}"

The calculation functions were executed in the authoring runtime and the structured outputs were committed. These shell commands and the Node wrappers were not separately executed under Node during authoring. No repository CI wait was requested.

The summaries contain deterministic factor strata and selected witnesses. The first summary contains no positive information-gain witness because the dominating outage eliminates such gains. The second includes examples from exclusive support with positive exact-signal value. The generated JSON is retained as research output rather than counted as independently authored code.

## Independent review checklist

- Check grid arithmetic and distinction between context counts and computational operations.
- Re-derive eligibility, resource and preparation gates from the definitions.
- Confirm event-cell maxima preserve universal constraints and objectives.
- Check the shared-menu factorization against a differently implemented exhaustive reference.
- Re-derive the dominating outage equality condition; try a case with altered fault-dependent eligibility or loss.
- Verify compatibility covers retain all supported states and overlapping cells are not treated as independent probabilities.
- Test no-signal, paid-signal and infeasible boundary cases without silently substituting a baseline.
- Check the preparation union and frozen transfer replay.
- Review all source locators, methodological scope and limitations.
- Independently assess clinical relevance, real capacity and distributional outcomes before field exposure.

The direct references are limited synthetic cross-checks. The second reference shares a cost helper with its primary optimizer. Neither is an independent replication, clinical safety review, economic evaluation or publication approval.
