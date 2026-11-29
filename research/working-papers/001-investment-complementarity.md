# WP001 — Complementary investments and the failure of greedy AI procurement

**Status:** mathematical working note, 30 November 2026, AI-assisted, unreviewed. No novelty claim. Motivated by established Theory of Constraints, resource allocation and optimization methods (E143–E145). Not a clinical resource allocation tool.

## 1. Model

A fixed-mix service requires one visit to each of m sequential stages. Let b_i be the nonnegative baseline capacity of stage i per period. Let D be nonnegative eligible demand. Each candidate investment j provides a nonnegative capacity increment a_ij to stage i, costs k_j > 0, and may be subject to prerequisites and local readiness conditions. Investments are indivisible and effects additive in this deliberately simplified model.

For an eligible portfolio S, define

    Q(S) = min(D, min_i [b_i + sum_{j in S} a_ij]).

Q is a fluid upper bound, not a feasible schedule or a patient outcome. No time-varying demand, variability, shared resources, safety, case mix, rework or interactions are represented. The existing portfolio model uses work multipliers as well; this paper isolates additive increments to clarify a structural point.

## 2. Threshold feasibility

**Proposition 1.** For a target q >= 0, Q(S) >= q if and only if D >= q and every stage has capacity at least q after the investments.

Proof: the minimum of finitely many real numbers is at least q exactly when each term is at least q. Substituting the definition gives the conditions. QED.

Under a budget B, testing whether a target is feasible therefore reduces to choosing an eligible prerequisite-closed set S with total cost at most B and satisfying

    sum_{j in S} a_ij >= max(0, q - b_i) for every i.

This is a discrete covering/portfolio formulation. It can be solved exactly for small instances by enumeration or encoded as an integer linear program. General-purpose optimization and covering formulations are established methods; the healthcare interpretation is the relevant proposal.

## 3. Complementarity at tied constraints

**Proposition 2.** Suppose baseline capacities of two stages equal b and D >= b+h, with h > 0. Investment A raises only stage 1 by h; investment B raises only stage 2 by h. Then Q(empty)=Q({A})=Q({B})=b, while Q({A,B})=b+h.

Proof: apply the minimum definition to (b,b), (b+h,b), (b,b+h), and (b+h,b+h), respectively. QED.

Thus the marginal gain from B is zero without A and h with A. For these sets the diminishing-returns inequality required for submodularity fails. Q is monotone under nonnegative increments, but not generally submodular. A standard greedy approximation guarantee that assumes submodularity cannot be invoked for this objective.

The practical implication is that rejecting every project without standalone throughput gain may miss valuable joint investments. This does not imply every complementary pair is affordable, safe or clinically beneficial.

## 4. A strict greedy counterexample

**Proposition 3.** A greedy procedure that chooses the greatest strictly positive immediate throughput gain per unit cost can have an arbitrarily small ratio of incremental throughput to the optimal portfolio, even for two stages and equal costs.

Construction: baseline (b,b), budget 2, each project costs 1. Let A add (M,0), B add (0,M), and C add (1,1), with M>1 and D>=b+M. At the empty portfolio, A and B have gain zero, while C has gain 1. Greedy chooses C. With one budget unit left, adding either A or B has zero additional gain because the other stage remains b+1. Therefore greedy achieves Q=b+1 whether or not it buys a zero-gain second project. The feasible pair A+B achieves Q=b+M, which is optimal among these three projects. The incremental ratio is 1/M, tending to zero as M increases. QED.

This is a counterexample to this specific greedy rule, not to all heuristics, theory-of-constraints practice or dynamic investment policies. It concerns incremental gains, not absolute throughput ratios.

## 5. Continuous directional sensitivity

Suppose D>min_i b_i and define I={i:b_i=min_k b_k}. For a nonnegative direction v and sufficiently small t>0, no strictly nonbinding stage crosses the binding set. Then

    Q(b+t*v)-Q(b) = t*min_{i in I} v_i.

If there is just one binding stage, a small improvement there can increase the bound while changes to other stages alone do not. If several bind, all must improve for an immediate increase. If demand already binds, no capacity-only increase raises this bound.

Proof: finite positive gaps between binding and nonbinding stages allow t to be chosen so the nonbinding terms and D remain larger than the minimum of the binding terms. The formula follows directly. QED.

Nonbinding-stage improvements can still reduce wait variation, improve quality, increase resilience or benefit a subgroup. This derivative concerns only the stated deterministic bound.

## 6. Example

A service has baseline capacities of 100 at cognitive assessment and 100 at downstream care, demand 180, and budget two units. An AI-enabled assessment redesign adds 60 assessment slots; a staffing and coordination intervention adds 60 downstream slots; a small integrated improvement adds one at each stage. The model selects the first two jointly for 160 potential completions, compared with 101 for the myopic greedy rule.

These are deliberately invented capacities. The relevant research question is whether real clinical services contain such complementary bottlenecks, whether interventions actually change them, and whether joint investment produces better patient outcomes after full costs and risks.

## 7. Uncertainty and equity

If several plausible capacity/demand states exist, compare portfolios across all states, or use explicit defensible probability weights. Maximin and minimax regret are distinct decision criteria. A portfolio with excellent average performance may be poor in a surge or underserved setting. Explicit safety, legal, equity, affordability and feasibility gates should restrict the candidate set rather than be hidden in a throughput objective. A robust throughput calculation does not establish those gates.

## 8. Empirical study

Measure actual work and resource use, demand and receiving capacity. Compare equal-budget product-first, constraint-aware and joint portfolio strategies, including conventional redesign. Prespecify appropriate completed care, delays, clinical harms, equity, workforce burden and costs. Record changing constraints and unintended effects. Use a prospective comparative design and independent evaluation. Falsify the practical hypothesis if the strategy fails to improve the prespecified outcomes or if implementation costs erase its benefit.

The [enumeration and robustness research model](../simulations/investment/README.md) implements a restricted version. It is not a decision tool for real patients.
