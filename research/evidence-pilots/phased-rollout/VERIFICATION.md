# Verification record

The model functions were executed in a JavaScript runtime over all 25920 parameter combinations. All combinations had finite values, ordered missing-outcome bounds, weights summing to one, a consistent additive decomposition and support in range. 8640 complete-observation combinations had collapsed bounds matching the crude contrast. Constant-effect recovery, no-spill/no-missing agreement, additive common secular trend invariance, and volume invariance of the unweighted fixed-effect coefficient passed. The repository Node test file is supplied; its runner and CI were not executed here. The CSV grid is generated evidence of the stipulated model only, not additional authored research or clinical evidence.

## Results under stipulated inputs

- Direct-only fixed-effect sign reversal: 4860 combinations; after spillover: 10197; observed: 14943. These are counts in a factorial sensitivity grid, not probability estimates.
- Direct target range: 0.011667 to 0.066667.
- Observed FE range: -0.142845 to 0.100000.
- Concurrent comparison support range: 0.333333 to 0.666667 of treated cells.

Interpretation: a positive stipulated direct effect can coexist with a negative coefficient under the scenario generator. It is not evidence that any actual AI rollout produces harm, benefit or a particular bias. The full factorial repeats some FE behavior across volume settings by design; counts do not measure independent empirical evidence. Independent appraisal and broader structural evidence-inventory regeneration remain pending.

## Reproduce

Run node --test test_model.mjs and node generate.mjs from this folder, then compare generated CSVs against the committed shards. The summary records full precision extrema, while CSVs are rounded. No external dependencies or patient data needed. See [model assumptions](MODEL.md), [summary](summary.json) and [grid](grid/README.md).
