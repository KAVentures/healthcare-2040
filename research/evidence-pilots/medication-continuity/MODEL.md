# Synthetic medication-decision and follow-up frontier

All parameters and weights are hypothetical and uncalibrated. The model describes normalized expected decision opportunities, not patients, medicines, clinical events or prescriptions. It does not estimate actual adverse drug events, mortality, patient preferences or the efficacy of AI.

## Structure

For 1,000 decision opportunities, prevalence p warrants a clinically appropriate change. A fraction c has source coverage. Candidate sensitivity s multiplied by policy detection produces warranted proposals; a hypothetical false-positive probability f multiplied by policy filter produces unwarranted proposals. The basic model excludes legitimate alternative decisions and uncertainty within covered sources, which is a limitation.

Review budget R divided by fictional per-candidate review cost caps reviewed candidates. True and false proposals receive the same reviewed fraction (simplifying allocation, not clinical prioritization). Hypothetical review accuracy a correctly retains a fraction a of warranted proposals and incorrectly retains a fraction 1−a of unwarranted proposals. A further acceptance fraction applies equally to both. This is not an empirically measured or advised clinical decision rule. Warranted opportunities not appropriately completed are missed; unwarranted accepted proposals are counted separately.

Fraction k of completed decisions requires follow-up. Follow-up capacity times policy support caps completed follow-up. Unresolved follow-up is remaining expected demand. No clinical benefit or harm is assigned by this step. Source coverage, review and follow-up capacity are not interchangeable. The model assumes no baseline adverse drug events, heterogeneous severity, patient-specific indications or time dynamics; it is deliberately not a medication optimizer.

## Profiles

| Policy | Detection multiplier | False-proposal multiplier | Review cost | Follow-up support |
|---|---:|---:|---:|---:|
| basic | 0.55 | 0.55 | 0.65 | 0.65 |
| structured | 0.8 | 0.65 | 0.8 | 0.9 |
| broad | 1 | 1 | 0.85 | 0.9 |
| targeted | 0.9 | 0.4 | 0.6 | 1 |

Profiles are descriptive hypothetical bundles, not measured products. A targeted bundle is assigned lower review cost and false-proposal contribution and stronger follow-up support by assumption; its simulated advantages do not establish AI efficacy.

## Multiobjective comparison

Keep missed warranted opportunities, unwarranted actions, unresolved follow-up and review work separate. Policy A dominates B if A is no worse on all four and strictly better on at least one, up to numerical tolerance. This is a relative synthetic frontier, not a clinical gate. It cannot offset serious harm by another improvement.

For illustrative alternative weights (omission, commission, unresolved), define weighted loss L = w1×missed+w2×unjustified+w3×unresolved. Weights (1,1,1), (1,4,2), (4,1,2), (1,2,4), (2,2,1) are invented and not clinical utility estimates. For each profile calculate maximum regret across these declared weights versus the best profile for that same context and weight. A smallest maximum regret can be tied, and ignores review work directly; report review work and Pareto comparison separately. Do not interpret minimax regret as permission to act. A true clinical policy requires severity-specific constraints and independently measured outcomes.

## Results

147,456 contexts, 589,824 matched evaluations, 5,308,416 arithmetic invariant checks, and 7 focused checks executed directly during authoring. The repository Node runner and CI were not executed here. Grid means and counts are not real-world frequencies.

| Profile | Mean missed warranted | Mean unwarranted | Mean unresolved follow-up | Mean review work | Dominates structured | Dominated by structured | Minimum worst regret (ties included) |
|---|---:|---:|---:|---:|---:|---:|---:|
| basic | 150.906 | 2.899 | 3.817 | 43.966 | 10164 | 0 | 228 |
| structured | 145.319 | 3.007 | 4.364 | 61.842 | 0 | 0 | 7733 |
| broad | 142.297 | 3.961 | 5.423 | 78.274 | 0 | 45216 | 41140 |
| targeted | 138.229 | 2.140 | 5.400 | 47.315 | 114629 | 0 | 98358 |

## Reproduction and limits

Run `node --test test_model.mjs` or import `summarize,levels,policies,weights` and call `summarize(levels,policies,weights)`. The full matched grid is reproducible rather than stored as repetitive generated rows. Nine checks per evaluation cover conservation, nonnegative categories, review and follow-up capacity, and regret. The focused checks cover zero capacity, zero warranted prevalence, perfect review, strict dominance and single-policy regret. Actual clinical model validation is not performed.

Extend with independently assessed action appropriateness, potential and actual adverse events, severity, patient preference, distinct role capacities, outcome ascertainment, receiving queues, legitimate competing decisions, delayed outcomes and real resource costs. Validate the reference rubric before calibration. The active conventional comparator remains essential.
