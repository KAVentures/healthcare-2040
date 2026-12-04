# Conditional minimax verification planning

A successful independent check of root i is idealized as establishing that this root is not failed at the declared cutoff, under a fixed error-free reference and temporal scope. It excludes all modeled failure sets containing i. This is not a repair, hardening action, guarantee of future correctness or an assumption that all checks will succeed.

Assign positive integer costs to root checks and to modeled failures. The two cost vectors are distinct; neither is an estimated clinical staffing cost. For each affordable check set C, compute maximum unavailable target weight over all graph scenarios and residual failure masks disjoint from C and satisfying the failure budget. Choose the smallest worst-case loss, then the smallest spend, then the smallest mask as a deterministic tie break. Return feasible-plan count and nondominated cost/loss frontier.

Comparators are no additional check, a greedy one-step improvement rule, a nominal graph plan evaluated against the whole uncertainty set, and exact robust planning. The greedy rule stops when no single check improves current worst-case loss; complementary checks can therefore be missed. The nominal plan may overlook an alternative dependency graph. All policies are evaluated with identical declared check costs and stress budgets.

The optimization is exact by enumerating every affordable root subset and every admissible failure mask/graph scenario. It does not choose checks based on observed results, model time-varying failures or account for failed/unknown audit outcomes. If any proposed check fails or remains unresolved, do not exclude that root from the residual failure set; preserve actual results and recompute only with justified exclusions. A real verification programme must reserve ordinary clinical capacity and appropriate accessible human follow-up before discretionary audits.

For a separate information-oriented objective that does not assume all checks pass, see [OBSERVATIONS.md](OBSERVATIONS.md). It retains failed, unknown and bounded erroneous responses without treating information as repair.
