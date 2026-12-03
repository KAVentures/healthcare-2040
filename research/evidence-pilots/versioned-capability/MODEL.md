# Descriptive arithmetic and comparison safeguards

Research-only pure JavaScript. No clinical prediction, clinical decision, actual model call, real patient data or release authorization. The extraction file contains public aggregate reported values; all challenge fixtures are invented.

## Reproduce

From repository root:

    node research/evidence-pilots/versioned-capability/test_model.mjs
    node research/evidence-pilots/versioned-capability/cli.mjs check
    node research/evidence-pilots/versioned-capability/cli.mjs summary

The [derived record](derived.json) is generated from [E001.json](E001.json) and [model.mjs](model.mjs). No external study code, raw clinician queries or actual AI models were executed. The screening arithmetic uses the published aggregate counts in [MASAI](MASAI.md).

## Score bounds

For N attempted items, n scored items, observed mean m, and scale [L,U], the hypothetical all-attempt mean ranges from (nm+(N−n)L)/N to (nm+(N−n)U)/N, if missing scores could take any allowed value. Allowing ±0.005 on a two-decimal reported mean propagates rounding into the bounds. When no items are scored, the entire score range is possible and conditional mean is null. When all are scored, only rounding uncertainty remains.

These are logical limits conditional on the reported sample and hypothetical scoring scheme; actual refusal appropriateness may require a different endpoint and independent reference. The bounds are not confidence intervals, missing-at-random estimates or clinical risk estimates.

For binary outcomes with known positive P, negative Q and roster N, unknown U=N−P−Q. The possible occurrence proportion lies in [P/N,(P+U)/N]. For paired complete binary marginals a,b on the same N cases, the jointly positive count can range from max(0,a+b−N) to min(a,b). The marginal difference is identifiable but discordance and paired variance are not without joint outcomes.

## Comparison

Compare structural signatures only if every required field is known and equal, the evidence level matches and both exact tested releases/configurations are identified. A match does not establish clinical comparability, causal identification, safety or transport. A refusal to compare does not imply inferior performance; it indicates missing or incompatible evidence. Do not rank unlike tasks or infer a longitudinal effect across different panels.

The synthetic panel audit separates frozen and fresh panels, answer coverage, known correct and incorrect answers, unknowns, and declared potential-harm labels. No actual patient outcomes are represented. Multiple attempts under a configuration are rejected because a run policy must be specified first.

## MASAI arithmetic

The analyzed 2025 arms reconcile to 105,915 from 105,934 randomized. The raw reading-count reduction is 44.16%; the participant-normalized reduction is 44.34%. These are distinct calculations; neither gives actual time or cash saved. The detection rate difference is about 1.417 per 1,000 screened; the recall difference is about 1.502 per 1,000. The later published interval-cancer rate ratio and interval are reported separately, not recalculated as if the rounded rates were raw counts.

## Verification

The exact committed model and adapted regression bodies were executed in isolated JavaScript with module imports removed, committed JSON values injected, and an equivalent small assertion adapter. 76,082 assertions passed over 4,050 score configurations, 3,276 binary-cohort configurations, 3,310 paired-marginal configurations, and 18 signature fields, including negative inputs and equality with the derived record. Native filesystem CLI, study replication and CI were not executed here. The counts measure structural arithmetic checks, not independent empirical observations.

## References

[Source extraction E001](E001.md), [MASAI](MASAI.md), [dictionary](DICTIONARY.md), [protocol](PROTOCOL.md). The mathematical identities are derived; no new empirical model-performance claim.
