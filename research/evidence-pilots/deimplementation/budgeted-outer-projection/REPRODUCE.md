# Reproduce and inspect the paired results

Run `node model.mjs` with ES module and BigInt support. No dependencies or network. The script runs the direct oracle and scaling comparisons and writes summary.json and comparisons.csv. The committed CSV is a compact paired design table, not a patient dataset. The authoring runtime executed the same functions, not the Node filesystem wrapper.

Small grid: 180 deterministic seeds, two to four groups, population sizes up to five, two mixtures, two coverage regimes, three requested caps, four nontrivial quanta and six search checkpoints. The scaling grid uses five group counts (3,6,9,12,16), 12 seeds, two mixtures, two regimes, two requested caps, four quanta and six search checkpoints. Seeds generate synthetic rosters and weights; they are not sampled clinical data. Search snapshots are incremental within one run.

| Field | Meaning |
|---|---|
| groups,seed | Regenerate group inputs using model.mjs |
| mixture,coverage | Uniform/low and predictable/all-prefix |
| requested_cap,effective_cap | Shared error cap before and after logical clipping |
| method,parameter | round with quantum or search with expansion limit |
| exact_max | Completed q=1 projection |
| lower,upper,exact | Certified computational interval and equality indicator |
| transitions_or_visited | DP updates or candidate search nodes visited |
| peak_states_or_frontier | Peak DP layer size or heap size |
| expanded,frontier | Completed search expansions and current heap size; zero for rounding |
| suffix_comparisons | Search preparation comparisons; zero for rounding |

Verify the summary and CSV from the script. Do not compare unlike computational counters as equivalent timing measurements. Independent appraisal of the mathematical proof, source code and operational requirements is pending.

## Evidence search record

4 December 2026: searched “Waudby Smith Ramdas confidence sequences sampling without replacement arxiv 2006.04347”, “Spertus Sridhar Stark sequential stratified inference for the mean arxiv 2409.06680” and “Lawler Wood branch and bound methods survey Operations Research 1966 DOI”. Opened the primary NeurIPS abstract (E611), arXiv abstract and introduction (E614), and INFORMS bibliographic record and abstract (E615). Included them as methodological context only; no systematic clinical review or clinical-effect study. No full-text appraisal of the 1966 survey claimed. Independent appraisal remains pending.
