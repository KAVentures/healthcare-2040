# Faster exact group projections by prefix/suffix profiles

The general weighted convolution is required for arbitrary weighted objectives. For all individual group projections, a different factorization avoids recomputing a full objective DP for each group. This extension returns every retained count for each group, not just its maximum.

## Derivation

Let L_i(k,e) be the maximum positive rational candidate-to-mixture likelihood ratio over locally plausible label counts with candidate count k and exact error e. Let A_i(e)=max_k L_i(k,e), with absent states representing no assignment. For profiles A and B, define their exact-budget max-product convolution (A⊗B)(e)=max_{u+v=e} A(u)B(v). The unit has score 1 at error zero and absent elsewhere. Positive rational multiplication is monotone, so the recurrence is associative and accurately represents independent group assignments with shared error accounting.

Build forward profiles F_i=A_1⊗...⊗A_i and backward profiles R_i=A_i⊗...⊗A_H. For group i, the profile of every other group is O_i=F_{i-1}⊗R_{i+1}. Its at-most-budget envelope O_i^*(b)=max_{e<=b} O_i(e) gives the best score available to the other groups.

A candidate count k in group i is retained in the marginal projection exactly if there exists a locally feasible error e<=B with a' L_i(k,e) O_i^*(B-e)>1. Necessity follows because any retained assignment provides a feasible choice for every factor. Sufficiency follows because all maxima over finite sets are attained, and independently combining their witness assignments respects the shared budget. Equality excludes. This computes all retained k even when the marginal set has holes. It is not a test of a group in isolation: the other groups contribute the maximum compatible evidence under the same joint likelihood.

With H groups and shared cap B, profile convolution uses O(H(B+1)^2) rational product comparisons and marginal scanning uses O(sum_i L_i) candidate comparisons after local compression. The implementation uses O(H(B+1)+sum_i L_i) stored profile/local states, plus output. This excludes BigInt arithmetic cost and the cost of constructing local options. The method is exact but specialized to coordinate projections; it does not return the exact joint total by adding its outputs. The general DP remains necessary for weighted totals and cross-classification projections.

## Verification

A separate direct enumerator visits every feasible latent/candidate assignment and compares the complete retained marginal sets. A general one-hot-weight DP independently compares every small-instance marginal maximum. For larger layouts, every group is compared at H up to 16, and four prespecified indices are compared at H=24 and H=32. The large-instance checks are therefore partial comparisons, not exhaustive validation of every group. The implementation is intended for synthetic research, not a production audit or clinical deployment.

| Verification | Count |
|---|---:|
| Small oracle settings | 2880 |
| Complete assignments in direct enumeration | 448648 |
| Complete retained marginal sets compared | 8640 |
| Small one-hot DP comparisons | 8640 |
| Small optimized profile/candidate comparisons | 96332 |
| Small reference DP transitions | 340644 |
| Scaling designs | 144 |
| Larger one-hot reference comparisons | 1152 |
| Larger optimized profile/candidate comparisons, both modes | 152148 |
| Larger reference DP transitions, predictable mode | 1652736 |

All executed comparisons passed. Counts of arithmetic operations are not runtime measurements; implementations differ in BigInt operand sizes and the reference comparison is partial at the largest sizes. In the table below the optimized count covers all group marginals in the predictable mode while the general reference covers only the specified subset. Do not interpret the ratio as a measured wall-clock speedup.

| Groups | Marginals cross-checked | Optimized comparisons | General DP transitions | Reference coverage |
|---:|---:|---:|---:|---|
| 4 | 96 | 2608 | 26324 | all |
| 8 | 192 | 6158 | 171036 | all |
| 12 | 288 | 9512 | 378782 | all |
| 16 | 384 | 12232 | 546992 | all |
| 24 | 96 | 19330 | 203284 | four prespecified per design |
| 32 | 96 | 26234 | 326318 | four prespecified per design |

## Targeted coverage-regime comparison

The original broad synthetic grid had no strict total/weighted widening under the all-prefix regime. This was an informative limitation of that grid, not evidence that the modes coincide. The targeted grid uses all-reassuring observed prefixes, group counts 2,3,4,6, base roster sizes 12,20,32, review fractions 1/4,1/2,3/4, shared caps 0,1,2 and two mixtures. Larger group sizes vary by group index. These are stipulated favorable observed counts, not real patient outcomes. The goal is to expose the statistical price of covering arbitrary selection.

| Quantity | Count |
|---|---:|
| Matched targeted designs | 216 |
| Strict all-prefix widening of total | 214 |
| Strict shared-cap tightening of total | 198 |
| Strict all-prefix widening of individual marginal | 381 |
| General total-DP transitions | 3859580 |
| Strict marginal widening in scaling grid | 1 |

Example inputs and exact projections are included in marginal-summary.json. The all-prefix regime is appropriate only when its broader selection guarantee is needed and all underlying roster/permutation assumptions hold. No reduction in assurance is justified merely by a desire to pass the gate. The source of uncertainty and the selection information regime must be independently reviewed. Clinical ownership and ordinary-care protection remain unchanged.

## Reproduce

Run `node marginal-model.mjs` to regenerate the committed compact summary. The JavaScript calculation functions were executed in the authoring runtime. The Node filesystem wrapper and repository CI were not independently executed. The source code is self-contained and uses exact BigInt rational arithmetic. The derivation is a factorization of the prior project model, not an externally validated clinical method or a novelty claim.
