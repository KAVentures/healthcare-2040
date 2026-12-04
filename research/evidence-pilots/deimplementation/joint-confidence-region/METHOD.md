# Joint anytime-valid finite-population confidence region

## Scope and estimands

Freeze two disjoint rosters with N and M eligible obligations. K and L are the unknown counts satisfying an independently defined binary adverse audit outcome. The total is K+L. A total gate is K+L<=G. A joint gate additionally requires K<=g1 and L<=g2. Counts do not measure clinical severity, patient harm, causal effectiveness or overall safety. Independent random permutations are generated before inspection. The next group is chosen using only previously observed data and registered resources; future labels cannot influence selection.

## Candidate count law

For an ordered binary prefix with n observations and x adverse labels from a roster of N with total K, its probability is P_K(n,x)=C(N-n,K-x)/C(N,K). Set impossible binomial coefficients to zero. This is the probability of one particular ordered sequence, not of its unordered count; do not multiply by C(n,x) again. The joint probability for the two ordered prefixes is the product under independent permutations. Given a fixed predictable interleaving rule, probability of the observed action/label path has this product form: actions are determined by past observations and are identical functions under the compared candidate laws.

## Alternative mixture laws

Uniform prior on counts 0,...,N yields Q_U(n,x)=1/[(n+1)C(n,x)]. To derive it, take p uniform on [0,1], generate N Bernoulli(p) labels, and condition on their total; each ordered sequence of K labels has the same probability and the marginal count is uniform. Integrating the ordered prefix probability gives the beta integral x!(n-x)!/(n+1)!. This identity is independently checked by summing exact finite-population prefix likelihoods over every count.

The second alternative is Q_Z=(Q_U+1_{x=0})/2, a mixture of the uniform law and an all-reassuring roster. It retains full support because the uniform component is positive. We take independent products across groups, using either both uniform or both low-count mixtures. The prior weights are prespecified design choices, not clinical prevalence beliefs. Other proper prespecified mixtures are possible. Tuning them on the same inspected data is not covered.

## Anytime validity

For fixed candidate (K,L), let E_t be the alternative path probability divided by candidate path probability on histories with positive candidate probability. Initialize E_0=1. Given the observed history and predictable group choice, the conditional expected next ratio factor under the candidate law is the sum of alternative predictive probabilities over outcomes with positive candidate predictive probability. It is at most 1; therefore E_t is a nonnegative supermartingale under the candidate law. If the candidate assigns zero probability to a history, that candidate is logically impossible and is excluded, without division by zero.

For a finite horizon, let tau be the first time E_t>=a (or the horizon if no crossing). The supermartingale expectation at bounded tau is at most 1 by iterating the stopped process's conditional expectation. On crossing E_tau>=a, so crossing probability is at most 1/a. This is the finite-horizon form of Ville's maximal inequality used in confidence-sequence work.[^hc-e611][^hc-e614] No claim that a candidate's ratio remains a martingale at the edge of its support is required.

At each time retain C_t={(k,l): candidate path probability > Q_t/a}. At the true candidate, exclusion at any time has probability at most 1/a. There is no multiplicity factor over candidate pairs: only the true pair must be retained for simultaneous coverage. The set need not be nested; earlier exclusions may be forgotten. A running intersection would remain valid, but requires additional state to reproduce operating characteristics and is not implemented.

## Projections and gates

Define T=max(k+l), H=max(k), J=max(l), over retained candidate pairs. The family error guarantee simultaneously covers K+L, K and L and any predeclared conjunction of inequalities about them. Unlike separate upper bounds, T can be strictly smaller than H+J because the maximizing pairs need not coincide. Total assurance requires T<=G; joint assurance additionally requires H<=g1 and J<=g2. A total-only pass does not imply either group pass.

The confidence set cannot be empty on a logically possible ordered prefix for these mixtures: Q is a weighted average of candidate likelihoods and at least one candidate has likelihood >=Q>Q/a for a>1. A census leaves exactly the true count pair when all labels are definitive. These properties are mathematical, not statements about a clinical reference method.

## Baseline and comparison

The prefix baseline inverts exact lower-tail hypergeometric tests at risk 1/[a(N+M)] for every nonempty prefix. The union bound gives simultaneous coverage across both strata and adaptive selection. It uses a rectangle and hence T=H+J. Neither family uniformly dominates the other: mixture design, budget, outcome distribution and stopping rule determine operating characteristics. The earlier research and cited statistical methods are distinct; this implementation is a restricted binary-count specialization.

## References

[^hc-e611]: Waudby-Smith I, Ramdas A. Confidence sequences for sampling without replacement. Advances in Neural Information Processing Systems 33 (2020). https://papers.nips.cc/paper_files/paper/2020/hash/e96c7de8f6390b1e6c71556e4e0a4959-Abstract.html ; https://arxiv.org/abs/2006.04347. [E611](../../../../evidence/SOURCES.md#e611).

[^hc-e614]: Spertus JV, Sridhar M, Stark PB. Sequential stratified inference for the mean. arXiv:2409.06680, initially posted 10 September 2024. https://arxiv.org/abs/2409.06680. [E614](../../../../evidence/SOURCES.md#e614).
