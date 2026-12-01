# Working note — dependency-constrained preparation and the limits of calendar milestones

AI-assisted methodological working note, 1 December 2026. Elementary deterministic resource accounting; no novelty claim or empirical validation.

## Formal construction

Let each package have an acyclic predecessor set, integer work requirement, vector of required resource units, startup cost and per-work-period cost. At each period the planner selects an ordered subset of unfinished packages whose predecessors have all completed and whose declared block has expired. Componentwise resource and monetary inequalities must hold. Startup cost is charged only on first progress.

Work conservation follows directly: each selected package consumes one unit of remaining work and adds one completed work unit. The sum of completed and remaining work stays equal to declared work requirement. A package completes precisely when remaining work reaches zero. The procedure only advances a package after all predecessors completed at or before the period start; induction establishes this for every accepted progress event.

Resource conservation is local to each period. The consumed vector plus residual vector equals the supplied vector, and startup plus per-period cost plus unused money equals the period budget. This establishes feasibility relative to the stipulated resource model, not optimality, actual affordability or safe staffing.

## Why not infer readiness?

The precedence relation is about preparation tasks and fictional deliverables. Even if all tasks are scheduled, their substantive outcomes could be negative or inconclusive. The model does not read an actual independent review, decide authority, verify local law or approve a prospective study. A calendar milestone cannot settle those questions.

Under the named base context all 18 packages fit and the final decision work ends on day 100. In the named data-blocked context only four packages fit, with the data review itself unresolved. A delayed independent review leaves the final decision package unscheduled. These are computed examples, not observations about any healthcare organization.

The policy is a greedy construction, not a proof of minimum makespan. Resource conflicts, ordering and startup requirements can yield a schedule inferior to another feasible order. A failure to finish need not imply no feasible schedule exists. A more complete planning study would compare alternate orders, exact optimization on small instances, rolling reconsideration, correlated resource interruptions and uncertainty in work requirements. Actual scope approval remains an external condition in all variants.

## References

Project-derived [model](../../implementation/first-100-days/model.mjs), [fictional comparison](../../implementation/first-100-days/example-summary.json), [national sequencing laboratory](../simulations/national-rollout/README.md), [roadmap](../../implementation/ROADMAP.md).
