# Working note — Workload reform, verification costs and robust service preservation

AI-assisted methodological working note, 1 December 2026. Extends shared-care overload and portfolio research. Elementary deterministic resource accounting and finite comparisons. No new mathematical theorem, empirical causal claim, procurement advice, or clinical authorization.

## Necessary work bounds

Let O be ordinary completed obligations, C unassisted correction completions, and S assisted correction completions over a finite horizon. In the stipulated laboratory each unassisted correction requires review cost 3 and action cost 2. An assisted correction requires review r, verification v, action cost 2, and rework w if its fixture requires it. Ordinary work has cost 3 except an independently designated administrative simplification subset whose assumed cost is b. Thus completed-job work is 3 O_normal+b O_reformed+5 C+(r+v+2) S+sum of required assisted rework costs. This is at most total actual work spent, because incomplete jobs can consume work too; total spent plus overhead is at most aggregate gross resource availability. Capacity and access constraints are local and time dependent, so this necessary aggregate bound is generally insufficient to construct a feasible schedule.

For a single eligible correction, reducing the review-stage cost from 3 to r does not establish a total saving. Relative to the unassisted path, the complete-path saving is 3-r-v-w. Favorable assumptions yield positive savings; adverse assumptions may make it negative even before overhead. The same completion count is not evidence that these work pathways produce equivalent health outcomes. The model stipulates completion semantics and has no clinical validity.

## Matched uncertainty screen

For context x, intervention i, uncertainty assumption f and one of four invented groups g, let T(x,i,f,g) be timely completions under the synthetic due window. Compare against current at identical x,f. Define D_g=min_f [T(x,i,f,g)-T(x,current,f,g)]. If all D_g>=0, no group has fewer timely completions in any of the enumerated assumptions. Define D_C as the minimum over assumptions of the sum of correction-group differences within each assumption. In general D_C is at least the sum of the two correction group minima; equality need not hold because the worst assumptions may differ. Positive D_C with all D_g nonnegative is a stronger arithmetic screen than comparing average counts over scenarios. It still says nothing about unmodeled contexts, actual group equity, costs, safety, clinical outcomes or eligibility. No probabilities or universal utility weights are supplied.

The [laboratory](../simulations/workload-reform-frontier/README.md) computes 388800 time-period records in 3888 configurations and screens 1080 matched portfolios. 231 meet the weak group-preservation predicate, and 79 also strictly improve aggregate timely correction in every stipulated effect assumption. These are counts under explicit construction, not empirical probabilities. Full trace generation is available from the source; selected records and all scenario summaries are stored. No actual clinical scheduling or deployment decision follows.

## Empirical relevance

Separate measured gross time savings, verification, rework, overhead, actual usable staffing, displaced work, treatment capacity, and patient outcomes. Compare strong conventional workflow redesign and staffing alternatives to reviewed assistance. Verify local and subgroup effects independently; an apparent net saving under one assumption cannot establish robustness. Independent study design, privacy, authorization and appraisal are required. See [comparative protocol](../protocols/workload-reform-frontier.md).
