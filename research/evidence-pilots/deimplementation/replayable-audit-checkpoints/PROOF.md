# A portable partition certificate for incomplete optimization

## Formal objective

Use the statistical region of the previous studies unchanged. For H disjoint groups, population size N_i, sampled prefix n_i, center count x_i, local radius r_i, and shared error cap B, enumerate latent labels z_i satisfying the local envelope and candidate counts k_i compatible with the sample. Local error e_i=|z_i-x_i| and score s_i=w_i k_i. A complete assignment is feasible if sum e_i<=B. It is retained if the product p of candidate-to-mixture rational likelihood ratios satisfies a' p>1, with a' determined by the registered risk and sampling regime. Let S* be the largest retained score. Neither this model nor the proof cut changes the statistical coverage assumptions.

For every group, enumerate raw local choices in ascending z and then ascending k. The prototype deliberately avoids compression, so a proof cannot silently drop a locally dominated alternative without also checking the compression theorem. A prefix is an ordered list of integer option indices; its accumulated error, score and ratio are reconstructed from the immutable design. Every budget-feasible prefix has at least one feasible completion because each remaining group admits an error-zero option.

## Cut definition

A proof cut is a finite collection of feasible prefixes that is prefix-free and whose descendant sets partition all feasible complete assignments. The singleton root (empty prefix) is a valid cut. Replacing a nonterminal prefix by all of its budget-feasible children preserves completeness and disjointness. Pruned subtrees remain represented by their prefix: pruning is a bound calculation, not deletion from the proof. A leaf may be a complete assignment.

For each cut prefix v, let b be remaining error budget, p_v its accumulated positive ratio and s_v its score. Let A_i(b) be the largest ratio product among feasible suffixes and M_i(b) the largest suffix score, each optimized independently. If a' p_v A_i(b)<=1, the subtree contains no retained assignment. Otherwise s_v+M_i(b) bounds all retained completions. It is not required that the maximizing score and ratio belong to the same suffix. The ratio-maximizing suffix is a retained witness when the strict threshold passes.

A complete retained witness supplies L, its attained score. Define U=max(L, all nonexcluded cut bounds). Then L<=S*<=U because the cut covers every feasible complete assignment and each constituent bound is sound. If L=U the maximum is exactly known. A narrow interval is only computational assurance about a registered confidence region, not a clinical confidence interval for the actual count.

## Proof checker

The verifier reconstructs the raw options from the immutable design. It checks every witness index, shared error, logical support, exact threshold and reported lower score. It builds a trie from the cut and rejects duplicate prefixes, ancestor/descendant overlap, invalid option indices, over-budget nodes and extraneous children. At every non-leaf trie node, it independently enumerates every locally feasible child and requires a matching trie child. At a terminal trie leaf it recomputes the bound using suffix profiles. An uncovered terminal is an error. Recompute U and exactness, and reject any mismatch.

The producer computes at-most-budget suffix profiles directly. The verifier computes exact-budget suffix profiles and then takes prefix maxima; these are mathematically equivalent but distinct recurrences. Both share the raw option likelihood formula. The checker is not a fully independent statistical implementation; separate enumeration against raw counts is included. A verifier need not replay the producer's expansion order. A proof cut can be verified without trusting search counters or a priority queue.

## Refinement and soundness

Replacing a prefix by every feasible child cannot increase U: each child has a subset of the parent's completions, its maximum possible score cannot exceed the parent score bound, and an excluded parent cannot have a retained child. Reuse or improve the retained witness to make L nondecreasing. After every complete refinement the interval remains sound. Interruptions during a refinement must leave the preceding complete cut visible until the replacement is published atomically.

The proof can be large because it records even excluded branches. A production checker should have explicit input and resource limits, reject oversized or malformed proofs safely, and support independently verified compression if required. A failed verification is not a passing audit.
