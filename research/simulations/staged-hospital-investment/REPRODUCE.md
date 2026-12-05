# Reproduce the deterministic sensitivity grid

Run node model.mjs in this directory using Node.js ES modules. No dependencies or network. It regenerates the four pathway CSVs, policy-results.csv and summary.json. The authoring runtime ran the JavaScript calculation functions; the final filesystem wrapper was not independently executed. The committed datasets are synthetic and contain no patient information.

## Pathway tables

One row per scenario id 0–31 and feasible early/final mask pair at the named delay (7,776 rows per delay). Five scenario bits in order: surge, bed tightness, community tightness, AI reliable, shifted mix. Five action bits: AI assessment, ordinary redesign, staffed beds, community capacity, discharge coordination. Early bits must be a subset of final bits. Cost sums the final mask's stipulated action costs. Arrivals/completions are horizon event counts, exposure columns are cumulative end-of-day stock proxies, terminal is the unresolved stock at horizon. Prefix columns report completion and stock exposure through the day immediately preceding later activation. Occupancy is the maximum ward stock; assessment and transfer counts are events. Static schedules repeat across delay settings to permit paired invariance checks.

## Policy table

One row for budget (3,5,7,9), tolerance (0,2), terminal weight (0,5), boarding weight (1,3), delay (1,3,7,14), optional prefix gate (0/1), measurement cost (0,1,2), four measurement types and three signal regimes. All regret columns use the same delay-specific oracle in that row. The three difference columns are net advantage, information advantage and opportunity penalty. Measured branches and wait branches encode signal:final mask separated by vertical bars. Early mask is shared by all measured branches; the wait mask is implicitly zero. Worst absolute loss and maximum branch cost are diagnostics, not globally optimized secondary objectives. Scenario-signal edge count is for the measured-stage policy.

The compact summary gives counters, grouped comparisons and illustrative extremes. The full CSVs intentionally retain unfavorable cases. They are generated reproducible data rather than handwritten material or real measurements.

## Evidence record and validation

5 December 2026: targeted search for the 2004 adjustable robust solutions of uncertain linear programs paper; primary publisher indexed abstract and bibliographic result retrieved, DOI 10.1007/s10107-003-0454-y. Included E627 for the distinction between pre-information and adjustable decisions. Full-text appraisal and independent scientific review pending. The prior laboratory supplies the synthetic model; no empirical parameters were imported and no new clinical-effect search is claimed.

Reimplement the transition and optimizer independently; compare full outcomes against predecessor wait-only schedules at shared delays, test malformed masks, prefix timing, zero and saturated stocks, nonempty carry-in cohorts, alternative horizons and delays. Validate signal ambiguity under intervention-dependent observations, real costs and resource feasibility. The current whole-policy enumeration only covers selected binary cells. No actual hospital calibration or clinical validation.
