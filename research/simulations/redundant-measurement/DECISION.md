# Redundancy, compatibility sets and exact decisions

## Observation architecture

The inherited 32 scenarios encode five binary factors. The true bottleneck code t is 2 × bed-tight flag + community-tight flag, hence t is in {0,1,2,3}. Each proposed feed reports one of 0–4; 4 is an explicit erasure, never a truth value. An observation is an ordered tuple of reports from n feeds. The possibility set is defined by a deterministic fault bound, not independence probabilities, an estimated reliability rate or a sensor specification.

| Architecture | Possible tuple / transformation |
|---|---|
| Blind | One common label |
| Single perfect | One report equal to truth |
| Single erasure | Truth or erasure |
| Dual one erasure | At most one erased report, others truthful |
| Dual one error | At most one arbitrary wrong or erased report |
| Dual consensus | Same as dual one error; discard disagreements into a common erasure label, retain unanimous non-erased readings |
| Dual selective common | Dual one error plus all erased if surge or group-mix flag is set |
| Dual universal common | Dual one error plus all erased in every scenario |
| Triple one error | At most one arbitrary wrong or erased report |
| Triple two erasure | At most two erasures, others truthful |
| Triple two error | At most two arbitrary wrong or erased reports |
| Triple majority two error | Triple two error, majority label if at least two reports agree on a non-erased code; otherwise erasure |
| Triple selective common | Triple one error plus all erased if surge or group-mix flag is set |
| Triple universal common | Triple one error plus all erased in every scenario |

A common failure that returns confidently wrong values is not specifically modeled in the common-erasure rows. It could be more dangerous than a visible outage. No number of copies alone proves the fault bound.

## Recoverability

For n identical-truth feeds with at most k known erasures, n > k implies at least one valid report remains; the surviving reports agree and recover t. For arbitrary faulty reports including erasures, if n > 2k then at least n-k reports equal t and at most k equal any other symbol. Strict majority recovers t. The condition is tight for exact recovery of every distinct truth under adversarial substitutions: when n <= 2k, split positions between two truth values, with each occurring at least n-k times when that quantity is positive. Both truths admit the same tuple. When k >= n, all tuples are possible for every truth.

These arguments are elementary finite coding facts under the stipulated common-truth model, not claims about clinical data or novelty. Two disagreeing non-erased feeds under one arbitrary fault cannot in general identify the correct feed. Their raw tuple identifies a subset of possible truths, however. Mapping all such disagreements to the same label can discard useful distinctions.

## Robust optimization

The predecessor's early/final schedules, cost, group gates, loss, 28-day horizon and scenario oracle are retained. For each observed label y let U(y) be the set of scenario indices allowing that label. A final option is eligible if the early mask is contained in the final mask, the branch budget including the stipulated fee is respected and all scenario-specific gates pass in U(y).

Each branch contributes a maximum regret, maximum absolute loss and total cost. The policy minimizes the global maximum of these quantities lexicographically in that order, then deterministic mask ties. The predecessor's threshold proof applies unchanged: for fixed early mask, minimize the maximum regret across branch lists; restrict to the corresponding threshold; minimize the maximum absolute loss, restrict again, and minimize maximum cost; then choose lowest final masks. Enumerate early masks. See [the complete predecessor proof](../staged-measurement-failure/DECISION.md).

### Compatibility compression

If two labels admit the identical scenario set, their feasible option lists and all three score coordinates are identical. An unrestricted policy can choose different options for them, but forcing the same option cannot worsen the optimal three-coordinate objective. To see this, take the three global thresholds of an optimum. The intersection of the three admissibility conditions in either identical list is nonempty, and either surviving option can be assigned to both labels. Conversely a compressed policy expands to a raw policy by assigning the chosen option to every label of its class. Thus the optimal three-coordinate vector is unchanged. Mask vector tie-breaking depends on label order; only the declared three-coordinate equality is used for raw/compressed comparisons.

### Information ordering and common outages

Coarsening an observation replaces its original label by a deterministic function of that label. A coarse policy is implementable with raw labels, so the raw optimum is no worse at the same fee. Adding possible observation-scenario edges cannot improve the robust optimum; the expanded policy restricted to original edges is feasible for the original channel.

If an all-erased tuple is possible for every scenario, its branch alone must meet the all-scenario blind problem at that early mask and fee. Any feasible measured policy therefore has a global objective at least as large as the optimal blind policy. Assigning the blind policy to every label establishes the opposite bound. Equality concerns worst-case objectives, not expected effects. A selective common-outage label need not include every scenario, so equality in that case is an empirical property of this synthetic grid, not a theorem.

## Costs and scope

The main comparison sets identical fees across architectures to isolate information value. A separate stipulated surcharge gives one feed cost 0, two feeds cost 1, three feeds cost 2 and compares against a no-fee perfect single feed. The perfect single feed is an optimistic information upper bound, not an available procurement alternative. Cost units are invented and not monetary estimates. Do not select real architecture or clinical thresholds from these outputs.
