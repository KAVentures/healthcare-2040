# Budgeted exact branch-and-bound with a live outer bound

Branch-and-bound is a longstanding constrained optimization approach.[^hc-e615] Here the search tree chooses one compressed local option per group. Prefix nodes record processed group index i, accumulated score s, exact reference error e, ratio product p and witness path. The shared remaining budget is b=B-e.

Precompute two independent suffix profiles indexed by group i and at-most budget b. A_i(b) is the maximum attainable suffix ratio product, with a witness and original score. M_i(b) is the maximum attainable suffix objective score ignoring likelihood, with the same error restriction. Each is computed by finite dynamic programming over local options. The maximizing suffixes need not be the same assignment; their separate bounds are valid.

For a prefix node, if a' p A_i(b)<=1, every continuation fails the strict retention condition, so prune. Otherwise the maximizing-ratio suffix supplies a complete retained witness and may improve the incumbent L. The node's objective upper bound is s+M_i(b). If it is at most L, the node cannot improve the maximum and may be discarded. Otherwise it enters a maximum-priority heap keyed by its upper bound.

The root is feasible because the full-support mixture is a convex combination of candidate laws at any compatible observed prefix; the central reference vector is permitted, and some candidate ratio is at least one. The root suffix profile yields an initial retained witness. Expand the heap's highest-bound node, atomically considering all children before recording another checkpoint. Infeasible reference-error children are omitted. Each leaf is either pruned or contributes a witness; a leaf cannot remain above the incumbent.

## Invariant and stopping

Every feasible retained assignment either has a prefix in the frontier or belongs to a subtree proven not to exceed the current incumbent. Initially this holds at the root; each atomic expansion replaces its subtree by children or sound pruning. The incumbent is nondecreasing. Thus U=max(L, maximum frontier upper bound) covers S* after every completed expansion, and L<=S*. Child upper bounds cannot exceed their parent bound because the suffix score profile is exact under remaining budget. The maximum frontier bound is therefore nonincreasing until it meets L. If U=L, the maximum is exactly known even if stale heap entries remain. With unrestricted expansions the finite tree terminates.

The implementation takes a sorted list of expansion limits and returns certified checkpoints from one search, not independent restarts. A limit controls completed node expansions; it is not a wall-clock, memory, or total instruction cap. One node may have many options; suffix preparation occurs before limit zero. Child expansion is atomic only in the in-memory algorithm, not a durable transactional service. A real timeout must use the last durably committed complete checkpoint for the same design, never a frontier snapshot after removing a parent but before inserting all surviving children.

The result includes the feasible lower witness and frontier size, node count and pruning counts. The prototype does not persist the complete frontier or provide a portable proof certificate of maximality. A witness alone verifies L, not U. Verification of U requires independently trusting or replaying the complete algorithm and inputs. Treat untrusted or corrupted checkpoints as unavailable. Computational exhaustion does not establish a reassuring clinical claim.

## References

[^hc-e611]: Waudby-Smith I, Ramdas A. Confidence sequences for sampling without replacement. Advances in Neural Information Processing Systems 33 (2020). https://proceedings.neurips.cc/paper/2020/hash/e96c7de8f6390b1e6c71556e4e0a4959-Abstract.html. [E611](../../../../evidence/SOURCES.md#e611).

[^hc-e614]: Spertus JV, Sridhar M, Stark PB. Sequential stratified inference for the mean. arXiv:2409.06680. https://arxiv.org/abs/2409.06680. [E614](../../../../evidence/SOURCES.md#e614).

[^hc-e615]: Lawler EL, Wood DE. Branch-and-Bound Methods: A Survey. Operations Research. 1966;14(4):699–719. https://doi.org/10.1287/opre.14.4.699. [E615](../../../../evidence/SOURCES.md#e615).
