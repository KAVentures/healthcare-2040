# Certified quantized objective convolution

For integer quantum q>=1, assign each option bucket b_i=floor(s_i/q), retaining its original s_i. Since s_i is a nonnegative integer,
q b_i <= s_i <= q b_i+q-1.
Summing gives q b <= s <= q b+H(q-1), where b=sum b_i.

For each partial group set, maintain a map of (bucket sum, exact shared error) to maximum positive ratio product and a concrete maximizing path. The recurrence is the prior exact max-product dynamic program with bucket objective replacing the original score. An induction on the number of groups proves that every bucket/error state stores its maximum possible ratio. If the maximum is not retained, no assignment in that state is retained. If the maximum is retained, its stored witness gives an attained original score. Ties in ratio can choose the larger stored original score without reducing future feasibility.

Let b* be the largest retained bucket among final states and let L be the largest original score of all retained stored witnesses. Then L<=S*<=q b*+H(q-1). The upper bound may be clipped to the logical maximum sum_i w_i N_i. Since a retained witness in bucket b* has score at least q b*, L>=q b*. Therefore U-L<=H(q-1). The q=1 case is exact because each bucket identifies the original score. The bound is additive, not a relative approximation guarantee. It may be loose for small true counts or large q.

Computational states are bounded by (1+sum_i floor(w_i N_i/q))(B+1), excluding BigInt bit cost and witness storage. A larger quantum can decrease state count but may not reduce arithmetic proportionally. Quantum selection can be done without statistical error spending because every computed U bounds the same S*, provided the statistical region and inputs remain fixed. Taking min of several valid U and max of several valid L remains valid; choose a concrete witness corresponding to the lower bound. Independently chosen q values need not produce nested intervals. Do not claim monotone improvement by merely changing q unless demonstrated or explicitly intersecting certified intervals.

## Failure semantics

The rounded DP must finish all states for the chosen q. A partially completed table is not an upper certificate. If computation terminates before completion, report a previously finished conservative bound for the identical design or a logical upper bound, not the maximum of processed buckets. Do not round likelihood ratios or use floating-point logs to decide retention. The reference cap, candidate support and strict threshold remain unchanged. No clinical deployment decision follows merely from a narrow computational gap.
