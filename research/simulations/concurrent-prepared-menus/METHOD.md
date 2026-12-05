# Joint operational recourse under a shared preparation cap

## Information and decisions

Let sites i=0,1 have state sets S_i and observation labels Y_i. Before acting, each sees its own label, not the underlying state or the other site's label. An admissible deterministic policy comprises two functions f_i:Y_i→A. No joint-state oracle is available at action time. A global preparatory decision selects a finite action menu U that contains the images of both functions. Each action has a set of preparation modules and a maintenance charge. All charges are nonnegative; each distinct module is paid once, and each distinct nonbaseline action has a maintenance charge. This is a fixed accounting abstraction, not a financial model of a real organisation.

A joint event e=(s,t,y,z) is admitted when (s,t) belongs to the declared state-pair set and each reported label is compatible with its site's state. The restricted pairing is a subset of the full Cartesian pairing. Widening label compatibility adds events, not probability mass. No probabilities are assumed. Pairings are a research device for stress-testing dependence, not calibrated descriptions of regional demand.

For site i and state s, let L_i(s,a) be invented loss, G_i(s,a) eligibility and D_i(s,a) a vector of nonnegative runtime resource demands. O_i(s) is the smallest eligible loss without shared capacity constraints, and r_i=L_i-O_i is nonnegative on eligible actions. This optimistic comparator is fixed across all three accounting regimes. It does not represent an achievable joint oracle, and zero regret does not establish clinical benefit.

## Resource semantics and hard gates

The total fictional capacity vector is C. Reserve R is protected from use by this programme. Under isolated accounting, each service's load must fit individually within C; under concurrent accounting, the sum must fit within C; under protected accounting, the sum must fit within C−R. The experiment has two resource dimensions, equal numeric capacity in each, and a one-unit reserve in each dimension. Nonnegative loads ensure the resulting feasible sets are nested. The one-unit reserve is a synthetic sensitivity parameter, not a recommendation.

A policy must respect all resource dimensions, both eligibility gates, and all joint events. Preparation charge and maximum menu size are separate global constraints. The baseline has zero incremental load and zero preparation charge and passes the invented gate by construction; therefore every grid setting admits at least one policy. Actual ordinary care need not have this property. If a local baseline fails a safety requirement, the proper response is escalation and redesign, not an assertion of feasibility.

The objective is to minimize max_e [r_0(s,f_0(y))+r_1(t,f_1(z))]. It is an aggregate fictional opportunity-loss criterion, not a social welfare measure or guarantee of equity. Hard local eligibility is preserved, but subgroup-specific regret thresholds, competing patient preferences and distributional objectives require separate modelling.

## Compression

For each present pair of labels (y,z) and action pair (a,b), store H(y,z,a,b), the largest combined regret over compatible events when all pass the chosen mode's gates; otherwise store infinity. Absent label pairs contribute no constraint. Because the functions use only local labels, all events in a cell receive the same pair of actions. Thus maximum H equals direct event replay for every fixed assignment. No independence assumption is needed.

## Exact search and pruning

Assign all three labels at site zero, then all three at site one. At a node, maintain the union of used actions and the maximum H among fully assigned present label pairs. The union only grows along a branch; preparation costs and count therefore cannot decrease. A violation cannot be repaired by assigning additional labels. Similarly the running maximum cannot decrease; if it is nonfinite, or no lower than the best complete objective already found, that branch cannot improve the incumbent. Nonnegative regret permits initialization at zero.

All remaining action assignments are traversed in a fixed order. The first complete feasible assignment becomes an incumbent; subsequent assignments replace it only when strictly better. At termination, a feasible incumbent exists because the baseline is feasible. Every skipped subtree either has no feasible completion or has a lower bound at least as large as the incumbent at the time of pruning. Since the incumbent never worsens, no skipped subtree can contain a strictly better solution. The returned objective is therefore globally optimal over the declared finite deterministic policies. No claim is made about secondary tie-breaking, random policies, dynamic queues or scalability to arbitrary hospital networks.

## Reference and replay

A separate reference enumerates all 4^6 complete assignments by base-four expansion. It computes the union of preparation modules with sets, recomputes local optimistic comparators from the eligibility and loss arrays, and loops over raw events rather than the compressed matrix. It deliberately does not call the branch-and-bound optimizer or the production pair evaluator. For every primary witness, a separate raw-event replay checks its returned objective and preparation constraints, using the production pair evaluator. Reference cases use the same synthetic fixtures and are not an independent clinical replication.

## Relations and falsifiers

For fixed inputs, isolated ≤ concurrent ≤ protected in optimized objective, because max loads cannot exceed sum loads and protected capacity is smaller. Increasing a capacity, a preparation budget or the menu limit enlarges feasible sets. Increasing ambiguity or expanding the joint-event set shrinks them. The program checks these inequalities at neighboring grid values; the proofs require that comparator, eligibility, losses and other inputs remain fixed. A change in the comparator can invalidate comparison of numerical regret.

A frozen isolated optimizer can be infeasible under concurrency even when its objective happens to match the joint optimum. Conversely equality of objective does not establish that the isolated witness survives. Explicit transfer replay distinguishes these. A model that silently reoptimizes after seeing an outage does not measure frozen-policy robustness.

The finite menu idea is related to robust two-stage optimization and the objective to minimax-regret methods; this specific finite construction and its proofs are project proposals, not claims about those papers' empirical findings.[^hc-e630][^hc-e631]

## Minimal counterexample

Consider one label per site, baseline loss 5 with zero incremental load, action B loss 0 with resource demand 2, total capacity 3, no reserve, and both eligible. Isolated accounting assigns B to both and reports regret 0. Concurrent accounting cannot implement that assignment because 2+2>3; choosing B at only one site gives regret 5, and the all-baseline assignment gives regret 10. With a reserve of 2 even a single B becomes infeasible. This is a deterministic mathematical counterexample, not a healthcare observation.

## Boundaries

A pairwise cell matrix is exact here because the joint event contains exactly one state and action at each of two sites. Three or more simultaneously acting services require full joint capacity accounting; merely imposing all pairwise caps is insufficient (three demands of 2 fit pairwise under capacity 4, but exceed it together). Time-expanded resources, queues, multi-period carryover, failure modes, preparation module availability, communication, privacy constraints, and actual clinical outcomes are outside this model. No local threshold should be inferred.

## References

[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [Canonical E630](../../../evidence/SOURCES.md#e630). Publisher bibliographic record rechecked 5 December 2026; independent appraisal pending.

[^hc-e631]: Aissi H, Bazgan C, Vanderpooten D. Min–max and min–max regret versions of combinatorial optimization problems: A survey. European Journal of Operational Research. 2009;197(2):427–438. https://doi.org/10.1016/j.ejor.2008.09.012. [Canonical E631](../../../evidence/SOURCES.md#e631). Publisher bibliographic record and indexed abstract rechecked 5 December 2026; independent appraisal pending.
