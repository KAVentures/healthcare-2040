# Statistical coverage under two information regimes

## Ordered prefixes

For a fixed count k in a population N, the probability of one particular ordered binary prefix of length n with z adverse labels is P_k=C(N-n,k-z)/C(N,k). Impossible choices have probability zero. The uniform count mixture has Q_U=1/[(n+1)C(n,z)]; the low-count mixture Q_L=(Q_U+1_{z=0})/2. Both are proper full-support alternative sequence laws. The derivation is in the preceding [joint-region paper](../joint-confidence-region/METHOD.md). For independent roster permutations, the fixed-prefix joint likelihood ratio in candidate-to-mixture direction is R=product(P_k/Q). Retain a count vector when a'R>1, where a' is the reciprocal of the allocated error probability. Equality excludes.

## Predictable adaptive selection

Under a fixed candidate count vector, assume every next-group choice is predictable with respect to the ideal revealed-label history and any independent randomization whose law is common to candidate and mixture. Conditional on the past, the expected next alternative-to-candidate likelihood ratio factor is at most one; it equals the sum of alternative predictive probabilities over outcomes with nonzero candidate probability. The resulting nonnegative supermartingale starts at one. Stopping at the first ratio at least a, or a bounded horizon, gives a crossing probability at most 1/a by the stopped expectation argument. Hence with probability at least 1-1/a the true count vector remains in every registered confidence set along that audit path. These are familiar principles of confidence sequences and stratified test supermartingales.[^hc-e611][^hc-e614]

A predictable policy based on an auxiliary observation may not satisfy this likelihood argument if the auxiliary law varies across candidate and alternative and is not modeled. Do not equate apparently adaptive behavior with predictable selection in the ideal filtration. The computation can invert a valid likelihood ratio, but cannot independently establish whether the design assumptions are true.

## All-prefix protection

For each fixed vector n=(n_1,...,n_H), the joint alternative-to-candidate likelihood ratio has expectation at most one under the true candidate, by summing the alternative probabilities over the candidate support. Define D=product(N_i+1), including zero prefixes. At every vector use a'=aD. Markov's inequality gives fixed-vector exclusion probability at most 1/(aD). Union bounding over all D possible prefix vectors gives probability at most 1/a that any fixed-vector set excludes the truth.

This simultaneous event covers any data-dependent choice of prefix vector, even one selected with auxiliary information, provided the underlying independently uniform permutations were valid and the inspected records remain their prefixes. It is not a guarantee for a nonrandom or altered sampling frame. No independence of exclusion events is necessary for the union bound. Independent permutations are used for the fixed-vector product likelihood.

The all-prefix regime is deliberately conservative; D can be enormous, and many prefixes may be operationally inaccessible. A preregistered subset of possible vectors or a prespecified nonuniform allocation can reduce conservatism if its coverage is justified. The implementation uses the full grid rather than claiming a sharper construction.

## Uncertainty and projections

If reference evidence contains the true ideal prefix vector simultaneously, taking the union of confidence regions over that envelope preserves coverage. If an independent validation supplies a simultaneous failure probability beta for the envelope, add beta to alpha by union bounding; otherwise the result is conditional. Every upper projection of the retained joint set simultaneously contains its corresponding true linear objective on the coverage event. No extra multiplicity correction over predeclared projections is needed for that same event. A newly selected cohort or changed sampling frame is a different estimand and is not protected automatically.

## References

[^hc-e611]: Waudby-Smith I, Ramdas A. Confidence sequences for sampling without replacement. Advances in Neural Information Processing Systems 33 (2020). https://arxiv.org/abs/2006.04347v4. [E611](../../../../evidence/SOURCES.md#e611).

[^hc-e614]: Spertus JV, Sridhar M, Stark PB. Sequential stratified inference for the mean. arXiv:2409.06680v5, revised 25 August 2026. https://arxiv.org/abs/2409.06680v5. [E614](../../../../evidence/SOURCES.md#e614).
