# Finite policy, uncertainty and exact decision rules

## Design

Reuse the predecessor's six route classes, two abstract groups, five irreversible actions, 32 scenario combinations and four observation delays (1, 3, 7, 14 days). An early mask E must be contained in every final mask F. Total branch expenditure is the final mask cost plus measurement cost m. No resource, budget or gate can be averaged across incompatible branches.

Truth is a two-bit encoding of the stipulated bed and community constraints. Signal 4 is explicit missingness, not a fifth clinical state. The channels are:

| Channel | Possible observations conditional on scenario |
|---|---|
| Blind | One common observation, 0 |
| Perfect | True two-bit code |
| Selective erasure | Truth, plus 4 if surge or group-mix flag is set |
| Selective error | Selective erasure, plus bed-bit flip if surge and community-bit flip if group-mix flag is set |
| Universal erasure | Truth or 4 in every scenario |
| Universal error | Any code 0–4 in every scenario |

All edges are possibilities, not probabilities. Simultaneous two-bit error is not included in selective error; universal error includes it. Missingness is deliberately correlated with fictional scenarios and must not be interpreted as measured missing-not-at-random behavior. The selective uncertainty sets are assumptions, not estimated confidence regions.

For each scenario i, the oracle O_i minimizes the inherited proxy loss over all eligible early/final schedules with the full budget and no measurement fee; it knows i in advance. All candidates use the same scenario-specific comparator. A gate requires no worse group-specific completed episodes and stock exposure than baseline, up to stipulated tolerance, with optional prefix requirements. These gates are purely mathematical.

## Globally lexicographic solution

For a fixed early mask, each observation y has a set of feasible final masks, passing the cost and gate constraints for every scenario compatible with y. For any eligible option define r_y as its maximum regret relative to O_i, a_y as its maximum absolute loss, and c_y as its cost. Select one option per observed code. Minimize in order:

1. R = max_y r_y.
2. A = max_y a_y, subject to attaining minimum R.
3. C = max_y c_y, subject to attaining both minima.
4. Early mask as an integer, then final-mask vector in ascending signal order, solely for deterministic ties.

For fixed E, branch independence gives R* = max_y min_option r_y. Every feasible vector has maximum regret at least R*; selecting a local regret minimizer for each branch attains it. Restrict each branch to options with r_y <= R*. These nonempty restricted lists describe exactly the vectors attaining the global primary minimum. Apply the same argument to A, then to C, progressively restricting lists. The lowest final mask in each remaining list yields the lexicographically smallest vector. Enumerate E and compare the resulting full keys. Infeasible early masks are skipped. This proves the finite optimization result, conditional on correct input values and separability; it does not prove validity of clinical assumptions.

Merely using the local lexicographic minimizer of (r_y,a_y,c_y) is insufficient to guarantee globally best secondary objectives: if another branch already fixes global regret, accepting more regret in the first branch (without exceeding that global threshold) may reduce its absolute loss. This extension uses threshold passes rather than assuming branchwise tie-breaking suffices. The predecessor's primary minimax-regret result is not challenged by this observation.

## Invariants

With identical measurement fees, a channel admitting more scenario–signal edges cannot improve the first three lexicographic objective coordinates taken together: it imposes additional constraints on a policy. A policy for the larger channel restricts to one for the smaller. Blind decisions can always be replicated on all observed branches. When a common erasure code is possible in every scenario, its selected branch is itself a feasible blind policy and bounds the three-coordinate objective from below. Replicating the optimal blind choice across all codes gives the reverse inequality. Hence universal erasure and universal error are equivalent to equal-cost blind decisions in the first three coordinates. This says nothing about expected utility, probabilities, or useful measurements when outages are rare.

Increasing a blind measurement fee reduces feasible decisions; the common unpaid oracle is unchanged. Therefore paid blind cannot improve over unpaid blind. Define information advantage as paid blind regret minus measured regret, and opportunity loss as paid blind regret minus unpaid blind regret. Net advantage is their difference. Do not equate any of these units with money or health.

A joint loss coupling multiple branches, probabilistic risk measure, shared consumable recourse, endogenous observations or contingent costs would need a different optimization proof.
