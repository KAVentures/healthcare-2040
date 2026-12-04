# Exact fixed-look audit specification

## Population and estimand

For each mutually exclusive stratum h, freeze a deduplicated roster of N_h clinical obligations at an explicitly defined reference date. Define a binary adverse audit outcome for each obligation using an independently specified criterion (for example, required follow-up lacks verified completion). This is not an estimate of resulting patient harm. K_h is the unknown number with the outcome. The total is sum K_h only when identities are mutually exclusive and the outcome definition is common. An overlapping group view is allowed as a separate estimand, not summed.

Draw n_h distinct obligations uniformly without replacement, from a frozen roster with a recorded random seed and independently reproducible permutation. Targeted high-risk investigations are valuable but do not count as this sample. Freeze the endpoint before review. Do not silently substitute accessible cases for inaccessible cases.

## Sampling model and inversion

For fixed N,K,n, the probability of observing exactly j adverse outcomes is C(K,j) C(N-K,n-j)/C(N,n), with impossible choices assigned zero. Define F_K(x) as the sum of those probabilities for j at most x. The model accepts candidates with F_K(x) strictly greater than alpha=a/b. U is the largest accepted candidate. All comparisons are performed by integer arithmetic, rather than comparing rounded decimal probabilities. For n=0, U=N; for a census U=x if all sampled labels are correct and resolved.

The coverage argument is discrete: for fixed true K, exclusion by the lower-tail test occurs only for a prefix of possible observations whose combined probability is at most alpha. Increasing K decreases F_K(x), by coupling populations using nested sets of marked items and the same random sample. The accepted candidates are therefore an interval, making binary search valid. No asymptotic or normal approximation is needed.

## Imperfect reference

Let x be confirmed adverse sample labels, r unresolved sampled labels, and e a justified upper cap on additional falsely reassuring resolved sample labels. Then true adverse sample count is at most y=min(n,x+r+e). Using U(y) retains the bound whenever the cap is valid because U is monotone in y. The cap is an assumption, not estimated by the model. If the cap itself fails with probability at most beta under a separately valid procedure, union bounding gives failure probability at most alpha+beta without independence. Otherwise the result remains conditional on that assumption. If no cap is defensible, use the number of potentially mislabeled resolved negatives; this may yield U=N. An observed disagreement count is not automatically an error cap.

## Missing frame and identity

If there is a justified cap M_h on adverse obligations outside the frame for stratum h, a conditional upper bound for its whole-scope count is U_h+M_h. With no finite cap, report the outside-scope upper bound as unknown, not zero. Do not express a whole-scope rate without a defensible denominator. If linkage yields several plausible partitions or scopes, compute the bound for all admissible configurations under a sampling design valid for each, or decline to combine them. Changing the roster after seeing sampled results can invalidate the design. This module does not resolve identity uncertainty itself.

## Simultaneous and sequential decisions

For a fixed family of strata and looks with allocated alpha_h,t, the probability of any false upper bound is at most the sum of the allocated alphas, plus any separately justified reference and scope error probabilities. This follows by the union bound and does not require independent events. If sampling is adaptive, predefine a random permutation per frozen roster and allocate error across every possible inspected prefix length (not just the realized number of looks). Conditional selection of an outcome or stratum after inspection is outside this guarantee. A simple conservative option for N nonempty prefixes and H strata is alpha/(HN) per look when all have common maximum N; use a fixed prespecified rational allocation in practice. Formal confidence sequences offer a different approach to sequential validity.[^hc-e611]

Report both each protected group and the total. A total bound can be derived by summing simultaneous upper bounds; this may be conservative. Passing an aggregate gate never implies each group passes. If any mandatory stratum is not evaluable, the overall decision is not certified. A false-bound probability is not the probability of harm or the probability that a realized bound is correct.

## References

[^hc-e611]: Waudby-Smith I, Ramdas A. Confidence sequences for sampling without replacement. Advances in Neural Information Processing Systems 33 (2020). https://proceedings.neurips.cc/paper/2020/hash/e96c7de8f6390b1e6c71556e4e0a4959-Abstract.html ; https://arxiv.org/abs/2006.04347. [E611](../../../../evidence/SOURCES.md#e611).
