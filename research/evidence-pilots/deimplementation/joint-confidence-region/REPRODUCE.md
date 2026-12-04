# Reproduce the experiment

Run `node model.mjs` with Node.js supporting ES modules and BigInt. The default writes a compact JSON summary. `node model.mjs --csv` additionally generates deterministic per-size row files in generated/. No external dependencies or network. The authoring runtime ran the JavaScript calculation functions, not the Node file-writing wrapper; repository CI was not awaited.

## Data dictionary

- N,M: fixed group sizes; alpha_den: reciprocal of declared family risk.
- inflation1,inflation2: symmetric uncertainty radii around latent definitive counts in the synthetic simulation.
- cost1,cost2: integer work units; budget_fraction,gate_level: nominal design inputs; budget: integer cost cap.
- total_gate,group1_gate,group2_gate: allowed in-frame counts.
- mode: total or joint; K,L: true adverse counts; policy: balance or gain; method: prefix, uniform or low.
- certified_paths,total_paths: exact certification count and denominator over complete sequence pairs.
- total_cost,total_reviews: summed cost and review count over complete sequence pairs.
- certified_without_group_bound: certified sequence pairs with at least one group bound above its gate.

Import integer fields as strings or arbitrary-precision integers. Divide counts by total_paths to obtain probabilities or expectations. Do not count distinct design rows as patients. Recompute summary from the exact generator; generated tables are intentionally ignored by Git.

## Evidence search record

4 December 2026: targeted search for sequential confidence sequences sampling without replacement, likelihood-ratio confidence sequences, and stratified sequential inference. Opened primary NeurIPS 2020 abstract (E611) and arXiv:2409.06680 abstract and introduction (E614), including the explicit distinction between summing bounds and joint intersection testing. Both sources are methodological context. No clinical studies were sought; not a systematic review. No claims of novelty or direct replication; independent appraisal pending.
