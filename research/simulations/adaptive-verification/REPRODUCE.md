# Reproduction and data dictionary

## Commands

From this directory, with a compatible Node.js runtime:

```sh
node model.mjs
node stress.mjs
```

The wrappers import the shared `core.mjs` calculation and write deterministic outputs beside the scripts. The main writes summary.json, observation-trees.json and four policy CSVs. The stress audit writes stress-summary.json, stress-trees.json and four stress CSVs. There are no external packages, patient records or network requests.

The calculation bodies were run directly in the JavaScript authoring runtime. After extracting shared primitives and correcting the stress output schema, the main body was rerun in strict mode and matched the committed summary, tree and complete CSV text exactly. The corrected stress body was rerun; all aggregates matched the earlier calculation, with changed cache-hit bookkeeping from the cache-copy correction. Every stress row was checked for field count, numerical boarding weight, expected delay and unique design key. Filesystem wrappers and repository CI were not independently executed. Independent scientific review remains pending.

## Common fields

- delay: initial activation/decision time in fictional days.
- verification_lag: 0 or 3 additional days. Stop uses delay; defer and verify use delay + lag.
- budget, base_fee, query_fee: invented resource units. Query fee applies only to verify.
- tolerance, prefix_gate: model-specific group gate settings, not clinical thresholds.
- terminal_weight, boarding_weight: the inherited proxy-loss weights, not health utility weights.
- regret: worst scenario-relative loss difference against the same no-fee, full-budget scenario-specific oracle over both activation times.
- absolute loss: worst proxy loss, not money or actual patient waiting days.
- early_mask: five-bit irreversible investment portfolio. The inherited order is AI assessment, conventional redesign, beds, community capacity, discharge coordination. A final mask contains the early mask.

## Main CSV

There are 2,880 data rows per initial delay and 11,520 total. A unique key is the first ten columns, ending with regime. free_blind is the no-fee timing-flexible comparator; paid_blind pays the initial fee without using the signal. no_verify permits stop/defer; always_verify requests the second observation in every branch; adaptive chooses among all three. worst_absolute and max_cost refer to adaptive. query_branches and first_branches count possible labels, not probabilities. first_scenario_edges counts scenario–first-label possibilities; terminal_edges counts scenario–terminal-history possibilities, including repeated scenarios across distinct allowed histories.

plan is a pipe-separated list of first-label records: y:mode:final_mask for stop/defer; y:2:z=mask.z=mask... for verify. Labels are integers. The first and second label compatibility lists are in observation-trees.json. The mode codes are 0 stop, 1 defer, 2 verify. The plan contains only modeled decisions, not actual prescriptions.

## Stress CSV

There are 2,880 data rows per initial delay and 11,520 total. A unique key is the first eleven columns, ending with expanded. training and expanded identify the two observation relations. training_regret and expanded_optimal_regret are fully optimized scores in their respective relation. query_branches refers to the trained policy. unknown_labels and unknown_edges count additional second labels and scenario edges reached by the fixed acquisition policy. blocked_edges counts edges for which no same-early all-scenario fallback is available. gate_violations counts invalid terminal edges. valid is 1 only when both counters are zero.

frozen_regret is blank for invalid frozen-plus-fallback policies. fixed_modes_repair_regret and fixed_modes_penalty are blank if no repair exists. The repair preserves early commitment and initial mode decisions but reoptimizes all terminal masks. Blank values are not zero and must not be interpreted as success. All rows in this particular audit were valid and repairable. stress-trees.json records the actual expanded joint relations.

## Limits of reproducibility

A generated CSV is a deterministic scenario-grid output, not a dataset of independently sampled hospitals or people. Repeated calculations across regimes do not increase empirical certainty. Arithmetic checks establish only the stated invariants of the modeled program. Neither these commands nor a passing test result can establish clinical validity, actual costs, correct model specification or generalizability.
