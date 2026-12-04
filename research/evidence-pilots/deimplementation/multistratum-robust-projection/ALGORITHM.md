# Exact max-product convolution

## Local options

For each group enumerate every locally plausible latent count z and every logically compatible candidate count k in z..N-n+z. Associate the exact positive rational score p=P_k/Q and error e=|z-x|. For fixed (k,e), retain the option with maximum p, together with a witness z. This is safe because later groups depend only on the remaining error budget and objective contribution, not on z itself.

## Dynamic program

For any registered weight vector w, define F_i(s,e) as the maximum product of local scores attainable using the first i groups with weighted count s and exact total error e. Start F_0(0,0)=1 and all other states absent. For each local option (k,e',p), update
F_i(s+w_i k,e+e') = max(existing,F_{i-1}(s,e)*p)
when e+e'<=B. Store one maximizing witness path. This is an exact recurrence, proved by induction: any feasible prefix assignment ends in one local option; among assignments with identical state, maximizing the positive product cannot reduce the score of any continuation. Conversely, each update corresponds to a real feasible assignment. Neither negative scores nor hidden cross-group constraints are allowed.

At the final layer, a weighted score s is retained exactly when there exists e<=B with a'F_H(s,e)>1. The maximum retained s is the required upper projection. The set of scores need not be an interval; the implementation retains all feasible scores, not merely endpoints. Repeating the recurrence with all-one weights, a registered weighted objective, and one-hot group indicators yields exact total, weighted and marginal maxima. The sum of marginal maxima is an upper bound on the joint total but need not itself be attainable. Similarly, the weighted sum of marginal maxima may be loose.

## Complexity and safety

Let S=sum_i w_i N_i and L_i be the number of compressed local options. The state space per layer is at most (S+1)(B+1). A direct update takes at most O((S+1)(B+1) sum L_i) rational comparisons, excluding integer arithmetic and witness copying. This is pseudo-polynomial in the weights and budget, not polynomial in their bit lengths. The full Cartesian product grows multiplicatively across groups. BigInt cost grows with denominator and numerator sizes; the implementation uses gcd cancellation to control this, without assuming constant-time arithmetic.

The code stores only current and next maps, but witness arrays increase memory by a factor up to H. It is a research prototype. For real deployments, introduce validated resource caps, sparse-profile dominance pruning with proof, checkpointing or conservative outer approximations. A timeout must not be interpreted as a certificate. An outer approximation may widen an upper bound; an unverified heuristic that drops a retained score may invalidate coverage.

A witness proves one retained feasible assignment, not maximality by itself. Maximality rests on the recurrence and its full execution. The brute-force oracle independently enumerates every local latent/candidate combination and compares the entire retained-score set.
