# Simultaneous finite-population assurance with adaptive allocation

Freeze two disjoint deduplicated rosters of N and M eligible obligations. K and L are their unknown counts of a binary independently adjudicated material deficiency. The combined count is K+L. A total-only gate requires K+L<=G. A joint gate additionally requires K<=g1 and L<=g2. The count is not actual patient harm, severity, incidence or a causal treatment effect. All gates are defined before inspecting samples and all counts refer to the same endpoint, time window and unit.

Each roster is randomly permuted independently, with permutations hidden from the reviewer except for the next sampled obligation. At state (n,x,m,y), n and m are inspected prefix lengths and x and y the adverse counts. Allocation may depend on previously observed results, registered costs and bounds; it may not inspect the next outcome or substitute a convenient record.

## Exact upper bounds and proof

For a fixed prefix n of size N, the lower-tail probability at hypothetical count k is
F_k(z)=sum_{j<=z} C(k,j) C(N-k,n-j)/C(N,n).
The upper bound U(n,z) is the largest k with F_k(z)>1/[a(N+M)], where 1/a is the family error budget. At zero observations U=N. Monotonicity in k follows by coupling nested sets of marked items using the same sample. Monotonicity in z follows from the CDF. Fixed-prefix noncoverage has probability at most its assigned risk by inversion of a discrete lower-tail test: the excluded observations under the true k form a lower tail of mass at most the risk. All comparisons use exact integers.

For any true K,L, there are N+M nonempty prefixes across both rosters. Union bounding over these prefixes yields a single event of probability at least 1-1/a on which every bound contains its respective true count. On this event the two bounds are valid at every adaptively selected pair of prefix lengths. Thus a total certificate U+V<=G is correct, and a joint certificate additionally requiring U<=g1 and V<=g2 is correct. The proof does not depend on allocation heuristics or independence between noncoverage events; independent permutations are needed for the particular exact joint operating-characteristic calculation.

No multiplicity correction over the many simulated alternative designs is necessary for the stated guarantee of one design chosen in advance. Selecting a design or endpoint after inspecting results is not covered. The same simultaneous count event supports both predeclared gates; it does not license unregistered groups or outcomes. Stronger methods may reduce conservatism. Spertus et al. discuss combining stratumwise confidence bounds as a conservative baseline and develop union-of-intersections tests using supermartingales; Waudby-Smith and Ramdas develop confidence sequences under sampling without replacement.[^hc-e614][^hc-e611] This project uses neither published supermartingale construction.

## Logical consequence for equity

A total-only certificate is not a joint certificate. If g1=1,g2=4,G=4 and K=3,L=0, the total gate is true but the first group gate is false. No statistical error is needed for an inequitable conclusion if a reviewer misstates the estimand. The same distinction holds when both true group gates pass but one confidence bound does not yet support the group claim. The output tracks these cases separately.

For H prespecified strata with sizes N_h and an allocation alpha_{h,n} over all nonempty prefixes summing to at most alpha, the identical union argument applies, even with adaptive interleaving. Overlapping group definitions require separately valid sampling frames and risk allocation; group totals must not be added.

## References

[^hc-e611]: Waudby-Smith I, Ramdas A. Confidence sequences for sampling without replacement. Advances in Neural Information Processing Systems 33 (2020). https://proceedings.neurips.cc/paper/2020/hash/e96c7de8f6390b1e6c71556e4e0a4959-Abstract.html ; https://arxiv.org/abs/2006.04347. [E611](../../../../evidence/SOURCES.md#e611).

[^hc-e614]: Spertus JV, Sridhar M, Stark PB. Sequential stratified inference for the mean. arXiv:2409.06680, initially posted 10 September 2024. https://arxiv.org/abs/2409.06680. [E614](../../../../evidence/SOURCES.md#e614).
