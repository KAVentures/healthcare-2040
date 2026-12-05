# Exact three-service robust recourse

## Declared finite problem

There are three sites i∈{0,1,2}, four artificial states per site, two observation labels and three possible actions. A deterministic local policy f_i assigns one action to each label. There are exactly 3^6=729 complete policy assignments. A common preparation decision must cover the image of all three local functions; the distinct action count and sum of unique module charges plus per-action maintenance are constrained separately. This global menu does not imply that sites share clinical data or can execute the same action concurrently.

A joint event consists of three states and three compatible visible labels. Two support sets are constructed: a modular restriction and its Cartesian superset. These are mathematical supports, not probability distributions. Adding compatible labels or state tuples adds constraints while leaving loss, eligibility, preparation and resource data unchanged.

Let G_i(s,a) be a hard local eligibility predicate, L_i(s,a) an invented loss, and D_i(s,a,k) a nonnegative demand for resource k. Define O_i(s)=min{L_i(s,a):G_i(s,a)} and r_i(s,a)=L_i(s,a)−O_i(s). The baseline is eligible with zero incremental load. The local oracle ignores all shared capacity and preparation constraints, is optimistic, and is not an achievable regional policy.

For a policy f, let R(f)=max_e Σ_i r_i and W(f)=max_e max_i r_i, using the actions dictated by the event labels. All quantities are integer-valued in the fixture. They are not patient utilities, clinical event rates or monetary costs.

## Capacity hyperedges

For each resource k and each event, define total demand T_k=Σ_i D_i and pairwise demand P_k=max_{i<j}(D_i+D_j). Nonnegativity gives P_k≤T_k. For three sites, P_k=T_k−min_i D_i, which is an exact identity, not an independence assumption.

Four policy modes use identical fixtures and preparation caps:

| Mode | Runtime gate | Objective |
|---|---|---|
| Pairwise | Every pair sum ≤ C_k | Minimize R |
| Network | Total sum ≤ C_k | Minimize R |
| Protected | Total sum ≤ C_k−reserve_k | Minimize R |
| Balanced | Same gate as protected | Lexicographically minimize (W,R) |

The two resource dimensions are never added together. The synthetic grid uses equal numeric capacity and reserve in each dimension for simplicity. In an actual implementation, each role, time window, qualified resource and protected obligation would require its own locally justified limit.

A hard eligibility or resource violation excludes the candidate. A low regret cannot compensate for a violated gate. The balanced objective is a sensitivity analysis of worst-site protection, not an equity metric; it does not represent protected patient groups or individual patient fairness.

## Counterexamples and bounds

Take one resource, three sites each requiring two units, and a capacity of four. Every pair satisfies the capacity inequality, yet total demand is six. With n sites and identical positive demands d, checking all pairs permits all n to act whenever 2d≤C, even when nd>C. Thus pairwise feasibility does not imply full network feasibility for n≥3.

For n≥2 nonnegative scalar loads, summing all pair inequalities gives (n−1)Σ_i d_i≤n(n−1)C/2, hence Σ_i d_i≤nC/2. This bound is attained when all loads equal C/2. For n=3 the maximal ratio is 1.5 in the unconstrained continuous example. This is a mathematical upper bound on demand in this narrow model, not an expected clinical overload ratio.

A more general network may impose many overlapping resource hyperedges, each with a separate capacity. Checking every proper subset of a hyperedge does not establish feasibility of that entire hyperedge. Explicitly identify the resource owner and the complete concurrent demand set; use subset relaxations only as lower bounds, never authorizations.

## Exact compression

For each label triple y and action triple a, traverse all compatible raw events. Record whether the cell occurs, whether all local gates pass, the largest aggregate regret, largest individual regret, largest pairwise demand per resource and largest total demand per resource. These are six scalar maxima plus the two flags. Different maxima may be attained in different events; they are used only for universal constraints and independent maxima, not combined into a purported observed event.

For a fixed local policy, select the single action triple determined by each label triple. The maxima across selected occurring cells equal direct maxima across raw events because the cells partition the events by observed label tuple. Universal eligibility is the conjunction over occurring cells. Empty cells impose no constraint. This proves that the compressed profile is sufficient for all four mode objectives and gates. It does not preserve event ordering, distributions, causal effects or correlations between maxima.

Enumerate every complete assignment once per fixture. Discard any with an ineligible occurring cell. Retain the preparation cost, distinct action count and compressed maxima. For each budget configuration, scan the retained profiles, apply the mode gate and select the best declared objective. Since every admissible assignment occurs exactly once, the finite optimum is exact. The baseline guarantees existence only because the fixture constructs it as feasible. Real-world infeasibility must be represented explicitly.

## Comparisons

For fixed capacities and reserve, the network feasible set is a subset of the pairwise feasible set; the protected set is a subset of the network set. Therefore their minimum aggregate regrets are ordered. Balanced and protected have identical feasible sets: balanced cannot have a larger W than the protected optimizer, and cannot have a smaller R than the aggregate-optimal protected optimizer. These inequalities are separate; an improvement in W may occur with or without an increase in R.

A subtlety: the chosen protected optimum uses deterministic first-encounter tie-breaking and does not optimize W among all R-optimal policies. A balanced improvement in W at equal R may therefore reflect tie-breaking, not an unavoidable trade-off. A strict increase in R under lexicographic W minimization establishes a trade-off in the declared finite set; compare the full Pareto frontier if that distinction matters.

With fixed other inputs, increasing capacity, preparation budget or menu size enlarges feasible sets, and increasing reserve, support or observation ambiguity shrinks them. The program checks monotonicity of R for the first three modes and W for balanced. It does not assert monotonicity of balanced's secondary objective across changing feasible sets.

## Reference implementation and replay

Every selected profile is checked using a raw event loop that recomputes local optimistic comparators, preparation union and pair constraints. The direct exhaustive reference additionally reconstructs all 729 assignments separately, rejects candidates using those raw events, and finds the optimum without the compression method. It compares aggregate minima and, for balanced, the individual optimum and its aggregate tie-breaker. The reference shares the fixture generator, so it is algorithmic cross-checking, not independent data or scientific replication.

Frozen transfer failures are evaluated by applying the selected relaxed policy to the stricter gate without reoptimizing. A failure is an abstract eligibility or capacity violation, not an observed adverse incident. An objective gap is a statement about the two optimization problems; a witness failure is a statement about one selected policy. They need not occur in identical sets of contexts.

## Scope of references

The robust recourse and minimax regret literature supports the methodological orientation, not the clinical efficacy of this construction.[^hc-e630][^hc-e631] The hyperedge counterexample and compression argument are elementary project derivations. No claim of mathematical novelty or empirical validation is made.

## References

[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [Canonical E630](../../../evidence/SOURCES.md#e630). Publisher bibliographic identity rechecked 5 December 2026; independent critical appraisal pending.

[^hc-e631]: Aissi H, Bazgan C, Vanderpooten D. Min–max and min–max regret versions of combinatorial optimization problems: A survey. European Journal of Operational Research. 2009;197(2):427–438. https://doi.org/10.1016/j.ejor.2008.09.012. [Canonical E631](../../../evidence/SOURCES.md#e631). Publisher bibliographic identity and indexed abstract rechecked 5 December 2026; independent critical appraisal pending.
