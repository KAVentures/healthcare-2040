# Exact shared-resource menu selection

## Problem

The finite scenario set S contains six invented workload states, with a pre-information observation mapping that can be ambiguous. A label y defines a nonempty compatibility cell C(y). The cells cover S and may overlap. The decision maker observes the label, not the underlying state. Let A be the six fictional actions including a baseline. Each action has a realized branch charge b(a), a set of preparation modules M(a), and a per-action nonnegative maintenance charge. All quantities are artificial integers.

The shared preparation charge for a set U is the sum of unique module charges across the union of M(a) for a in U, plus each distinct action's maintenance charge. The additive comparator charges the same module once per prepared action, regardless of reuse. The count-only comparator omits these charges. They are alternative bookkeeping models, not estimates of clinical or financial cost.

For each scenario define O(s) as the smallest loss among actions passing the branch budget and scenario gate. This is a deliberately optimistic perfect-information reference; it does not pay preparation cost and is not an achievable policy claim. Regret r(s,a)=L(s,a)-O(s) is nonnegative for eligible actions. Define cell cost H(y,a) as the maximum regret across compatible scenarios if all of those scenarios admit the action, and infinity otherwise.

A policy is a deterministic label-to-action map. Its realized branch must pass every compatible state's gate, and its image U must satisfy count and preparation caps. Its objective is the maximum H(y,a(y)). No tradeoff permits a gate violation.

## Exact algorithm

Enumerate every nonempty action subset U satisfying the cap and resource budget. Independently select the action in U minimizing H for each label. If every label has a finite value, the largest cell minimum is the best achievable objective for this menu. Discard the unused actions when reporting a witness. Return the best menu across the enumeration. Ties are deterministic; the primary guarantee is regret optimality, not lexicographically minimal preparation or maintenance cost among all policies.

For a fixed menu any admissible map incurs at least the minimum cell cost in each label. The independently minimizing map attains those lower bounds simultaneously because there is no additional cross-label resource constraint once the menu is prepared. Its image is contained in the menu, so removing unused actions cannot increase nonnegative preparation charge. Conversely any feasible policy has an image enumerated by the algorithm and cannot beat that menu's cell optimum. Hence the best finite enumerated result is globally optimal for the declared model.

The count-only feasible set contains the shared-charge feasible set. The shared-charge feasible set contains the additive-charge feasible set because a union counts each nonnegative module charge no more often than the per-action sum. Thus the optimal regret is ordered in the opposite direction. These inclusions do not imply that actual shared infrastructure is safe or reliable. Shared infrastructure can introduce common-mode failure not modeled here.

Increasing preparation budget or menu cap expands the feasible set. Expanding every compatible observation cell without dropping any possible state cannot improve the optimum for fixed scenarios, actions and resource constraints. The experiment checks these relations at adjacent grid points. No probability distribution is assumed.

## Independent finite reference

The reference enumerates all six-to-the-four possible label-to-action mappings, computes the actual distinct action set, checks its resource cap, and directly traverses all compatible scenarios to check gates and evaluate regret. It does not use the cell matrix or subset optimizer. The selected reference grid is declared in code. The returned objective is compared with the primary optimizer; all primary witnesses are separately checked against original per-scenario inputs.

## Boundaries

The abstraction assumes one realized label per decision episode, universal preparation feasibility across all possible future branches, nonnegative monotone setup costs, deterministic action choice, and no dynamic resource interactions after deployment. It does not cover simultaneous branches at multiple sites, uncertain module availability, integer staff schedules, implementation duration, training decay, cross-menu queues, irreversibility, or model-version changes. A real decision must preserve ordinary-care capacity and independent stop authority before any regret tradeoff.

The bounded-menu formulation builds on the prior project study, not its empirical validation. The literature anchors provide methodological context.[^hc-e630][^hc-e631]

## References

[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [E630](../../../evidence/SOURCES.md#e630). Indexed record; full-text appraisal pending.

[^hc-e631]: Aissi H, Bazgan C, Vanderpooten D. Min–max and min–max regret versions of combinatorial optimization problems: A survey. European Journal of Operational Research. 2009;197(2):427–438. https://doi.org/10.1016/j.ejor.2008.09.012. [E631](../../../evidence/SOURCES.md#e631). Publisher indexed abstract and bibliographic record checked 5 December 2026; no independent appraisal.
