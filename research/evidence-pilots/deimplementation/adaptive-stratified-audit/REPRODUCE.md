# Reproduction and data dictionary

Run `node model.mjs` with ES module and BigInt support. Use `node model.mjs --csv` to optionally generate full row tables locally. The default writes only the compact summary, avoiding large generated repository files. No dependencies or network. The calculation functions were executed twice in the authoring runtime; the Node file-writing wrapper and CI were not independently executed.

Grid: eight ordered size pairs; three cost ratios; three budget fractions; two threshold levels; three inflation pairs; two family-risk levels; two gate modes; all true count pairs; four policies. Some small-population rounded gates or budgets may coincide. They are distinct declared design settings, not independent evidence.

| Field | Definition |
|---|---|
| N,M | Frozen group sizes |
| cost1,cost2 | Positive integer review work units |
| budget_fraction,gate_level | Nominal fraction of census cost and threshold level |
| budget | Maximum cost |
| total_gate,group1_gate,group2_gate | Prespecified allowable adverse counts |
| inflation1,inflation2 | Stipulated conservative count increments |
| alpha_den | Family risk 1/alpha_den |
| mode | total or joint |
| K,L | True adverse counts |
| policy | balance, cheap, deficit, gain |
| certified_paths,total_paths | Exact integer crossing count and denominator |
| total_cost | Sum of costs across complete sequence pairs |
| group1_reviews,group2_reviews | Sum of sampled counts across complete pairs |
| certified_without_group_bound | Certified pairs lacking both group bounds |

Import exact integers as strings or arbitrary-precision integers. Ratios and means use total_paths as denominator. The optional files are generated research data, not hand-authored code or clinical records.

## Search record

2026-12-04: searched “Waudby Smith Ramdas confidence sequences sampling without replacement NeurIPS 2020 abstract”, “sequential stratified sampling risk limiting audit SUITE stratified union intersection tests Stark 2018”, then opened the official NeurIPS abstract and arXiv:2409.06680 HTML abstract and introduction. Included E611 and E614 for statistical context. The latter is cited by its preprint identifier; publication status not independently established. No clinical studies included, no systematic review, independent appraisal pending.
