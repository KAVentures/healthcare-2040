# Finite regional recourse with shared preparation

## Problem statement

There are three sites with three states, two possible visible local labels and three actions each. Every site uses a deterministic two-entry local policy. An action can be permitted only if its hard eligibility gate holds in every compatible state; action zero is a fictional zero-incremental-load baseline. A complete regional policy for one public signal contains six action entries and is one of 3^6=729 possibilities.

The decision maker chooses a common prepared menu before public or local observations. An action's required preparation modules are counted once across the menu, with nonnegative per-action charges; menu cardinality and preparation budget are separate constraints. A policy for an observed public signal may use only prepared actions. Preparing the menu is not evidence that the services have real simultaneous staff or equipment.

A raw event contains an outage f, three compatible local states and local labels, and incremental background load by resource. State tuples are either a restricted modular subset or a full Cartesian set. The ambiguous local labels enlarge the possible events. There is no probability model. The same state tuple and local labels may occur under different outages.

The resource dimensions are separate. The declared fictional capacity C is reduced by the reserve R and the outage-specific vector L_f. A further nonnegative background shock E_e is included in the demand. For each event, and each resource k, the gate is

    Σ_i demand_i(state_i, action_i, k) + E_e(k) ≤ C_k − R_k − L_f(k).

The outage loss vectors in the first experiment are (0,0), (2,0), (0,2), and (2,2). Capacity is identical numerically across the two dimensions in this synthetic experiment only. No gate may be traded for reduced modeled loss. The constructed grid leaves enough residual capacity for the zero incremental baseline even when the background shock occurs.

## Objective

Let the local oracle be the minimum invented loss over locally eligible actions without shared capacity or preparation constraints. The per-site regret is the loss of the selected eligible action minus this oracle. It is nonnegative. The regional objective is the maximum over raw events of the sum of the three regrets. The local oracle is optimistic, not an achievable regional policy. Holding the comparator fixed across modes is essential to interpreting objective differences.

The public signal is an observation about the outage, not about the unobserved local state tuple. Four information structures are compared:

| Mode | Outage support | Public signal compatibility |
|---|---|---|
| Nominal | 0 only | {0} |
| Blind | all four | {0,1,2,3} |
| Coarse | all four | {0}, {1,2,3} |
| Exact | all four | {0}, {1}, {2}, {3} |

The nominal mode is a relaxed problem with fewer possible events; its policy is also frozen and replayed against all four outage states to measure transfer failures. The other three modes cover the full outage support and differ only in observation information. An exact outage signal does not reveal the underlying local states or guarantee reliable communication.

## Compression

For each outage, visible local-label triple and action triple, record whether the cell occurs, whether all corresponding raw events pass eligibility, maximum aggregate regret, maximum individual regret and maximum combined resource demand (including background shock) for each dimension. For a fixed policy and outage, select the action triple assigned by that policy to each occurring label triple; take maxima across selected cells.

This compression is exact for universal gates and maxima because every raw event belongs to one outage/label cell and has the action tuple selected for that cell. The resource maxima may originate from different events. They are separate constraints, not evidence that a joint vector of these maxima was observed simultaneously. It does not preserve event ordering, distributions, causal effects or queues.

A complete policy profile is thus summarized by four outage-specific records plus its menu mask. For each public signal cell g and prepared menu M, compute the minimum maximum aggregate regret among policies whose used action mask is contained in M and that pass every outage in g. An infeasible cell is assigned no witness.

## Exactness of menu enumeration

For a fixed prepared menu, decisions in different public-signal cells have no additional shared constraints after preparation. Every feasible joint policy has one feasible policy in each cell. Its worst regret is at least the largest cell optimum. Independently choosing a minimizing policy in every cell attains that lower bound, because the union of used actions is contained in the same prepared menu and each cell can occur separately. Enumerating all nonempty prepared menus that meet the budget and count constraints therefore returns the global optimum over the declared deterministic policy class.

This factorization would fail if different public-signal branches can occur simultaneously at different sites, if information is inconsistent between sites, if branch-specific preparation obligations are not shared within the menu, or if sequential episodes deplete a shared stock. Such cases require an expanded joint event and decision model.

The optimizer uses per-cell worst individual regret as a secondary tie-breaker, then chooses a cheaper prepared menu when aggregate objective ties. This is not a proof of globally minimized worst individual regret over all optimal regional policies. No equity or distributional inference follows from it.

## Information monotonicity

A nominal problem omits outage states and is a lower bound on exact-signal robust optimization. A finer exact public observation can reproduce any coarse policy by using the same action assignment for all exact states within that coarse cell. A coarse observation can reproduce any blind policy. With identical costs, support and gates, the optimum aggregate regrets obey

    nominal ≤ exact ≤ coarse ≤ blind.

More capacity or preparation budget or menu size enlarges the feasible set. More local ambiguity, more state tuples, a larger reserve or an added background shock shrinks it. These monotonic comparisons require all other model inputs, including the optimistic comparator, to stay fixed. If the information channel consumes resources, its feasible set differs and refinement alone does not imply improvement relative to a no-channel option.

## Dominating outage theorem for this experiment

Suppose an outage f* has weakly lower available capacity than every other outage for every matching local event, with identical eligibility, loss, local observations and preparation requirements. Every feasible policy for f* is then feasible for the other outages, and its maximum regret is identical across those matching events. Any public-signal policy must contain a decision for a cell compatible with f*. Its objective cannot be lower than the optimum for f* alone. Repeating an optimal f* policy in all cells attains that bound. Consequently blind, coarse and exact information have equal robust objective values.

In this fixture the combined outage f=3 dominates each other outage, including the state-dependent additional load: its first component is no lower than that of any other outage, and its second component can only add load. The local event support, losses and eligibility do not change with outage. Thus equality is expected by construction. The experiment confirms the theorem rather than estimating the general value of monitoring. A worst outage that changes eligible actions, loss, observed state support or alternative recovery routes need not satisfy this theorem.

## Direct reference and witness replay

Every selected policy is replayed over raw events. Preparation is checked using the union of actually selected actions. The reference additionally enumerates menu and signal-policy assignments independently of the compressed cells, directly recomputing eligibility, resource demand and local oracle loss for each event. It compares the aggregate primary optimum, not every secondary tie-breaker. The fixtures are shared; this is a cross-check of implementations, not independent data collection.

Methodological context: robust optimization explicitly studies uncertainty and its trade-offs; finite recourse and minimax regret provide relevant mathematical vocabulary.[^hc-e578][^hc-e630][^hc-e631] The particular compression, dominance theorem and experiments here are self-contained project derivations, not a claim of novelty or reproduction of those publications.

## References

[^hc-e578]: Bertsimas D, Sim M. The Price of Robustness. Operations Research. 2004;52(1):35–53. https://doi.org/10.1287/opre.1030.0065. [Canonical E578](../../../evidence/SOURCES.md#e578). Primary publisher indexed bibliographic record checked 2026-12-05; methodology only, not a clinical effect.

[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [Canonical E630](../../../evidence/SOURCES.md#e630). Primary publisher indexed bibliographic record checked 2026-12-05; methodology only.

[^hc-e631]: Aissi H, Bazgan C, Vanderpooten D. Min–max and min–max regret versions of combinatorial optimization problems: A survey. European Journal of Operational Research. 2009;197(2):427–438. https://doi.org/10.1016/j.ejor.2008.09.012. [Canonical E631](../../../evidence/SOURCES.md#e631). Publisher indexed bibliographic record and abstract checked 2026-12-05; methodology only.

These are existing registered methodological references, not clinical evaluations, estimates of project inputs, or independent appraisal of the new algorithms.
