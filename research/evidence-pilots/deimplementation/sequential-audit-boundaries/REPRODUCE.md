# Reproduction and data dictionary

Run `node model.mjs` with a Node.js release supporting ES modules and BigInt. The script constructs exact binomial coefficient tables through N=60, runs the small-population oracle, generates all eight CSV shards and writes summary.json and boundaries.csv. No dependencies or network. Outputs are deterministic. The authoring runtime executed the same JavaScript functions used in the model; the Node file-writing wrapper and repository CI were not independently executed.

## Operating-characteristic table

Each `data/N*.csv` row represents one complete choice of design, true adverse count and synthetic inflation setting. The key is (N,null_min,review_horizon,look_schedule,alpha_den,method,true_adverse,inflation). Do not merge rows without retaining that key.

| Field | Meaning |
|---|---|
| N | Frozen roster size |
| null_min | Smallest true deficiency count under the null; gate is null_min-1 |
| review_horizon | Maximum reviewed obligations |
| look_schedule | each, four or three; see DESIGN.md |
| alpha_den | Nominal risk is 1/alpha_den |
| method | exact, bonferroni or naive |
| true_adverse | Stipulated true K, from 0 to N |
| inflation | Deterministic conservative count increment d |
| certified_paths | Exact integer complete sequences that cross |
| total_paths | Exact denominator C(N,K) |
| total_review_steps | Exact sum of review lengths across all complete sequences |
| certification_probability | Rounded ratio certified_paths/total_paths |
| mean_review_steps | Rounded ratio total_review_steps/total_paths |

Import the three integer path-count columns as strings or arbitrary-precision integers. Spreadsheet floating-point import may lose precision. Boundary table lists semicolon-separated look prefixes and paired integer thresholds; -1 means no crossing permitted at that look. Risk verification uses integers rather than the rounded display fields.

## Search record

2026-12-04: targeted searches “Waudby Smith Ramdas confidence sequences sampling without replacement 2020 NeurIPS arxiv 2006.04347” and “risk limiting audits sampling without replacement sequential probability ratio test Stark 2009”. Opened official NeurIPS HTML abstract for E611; verified authors, conference and sequential sampling context. A Taylor & Francis article on closed sequential binary sampling could not be opened and is not relied on. No new clinical empirical literature sought; not a systematic review. Existing E611 reference reused; full independent appraisal pending.

