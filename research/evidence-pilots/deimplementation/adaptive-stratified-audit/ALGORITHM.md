# Exact path-count operating characteristics

Under independent uniform permutations and fixed K,L, the pair of binary sequences has C(N,K)*C(M,L) equally likely outcomes. For a state (n,x,m,y), there are C(N-n,K-x)*C(M-m,L-y) possible pairs of suffixes consistent with the prefix pair. An impossible state contributes zero.

The allocation policy is a deterministic function of the state and fixed design parameters. For a terminal state, multiply each terminal indicator and accrued review cost by its suffix count. For a nonterminal state, recurse on the two possible outcomes of the chosen next review. Sum the resulting vectors. Memoization reuses the result for states with identical remaining counts, bound values, costs and policy decisions. A policy depending on more history would require a larger state.

At the root, the vector includes certified sequence pairs, total incurred cost, sum of group-one review counts, sum of group-two review counts and total certifications without simultaneous group-bound support. Each component is an exact integer. Divide by the root denominator to obtain an operating probability or expectation. Conditional dependence in real sampling would require a different joint law.

## Validation

1. Fixed-prefix exact noncoverage is checked across small populations, all true counts and nonempty prefix sizes under multiple conservative-inflation settings.
2. Independent full-sequence enumeration walks each sequence pair directly, rather than evaluating suffix-count recursion; it compares all six root vector entries.
3. For each registered grid design and every count pair in its composite null, compare certification count times a with its denominator.
4. Check basic conservation: certification count cannot exceed denominator, incurred cost cannot exceed B times denominator, and group-bound-gap count cannot exceed certifications.

The enumeration reuses the registered policy and bound arrays. It is an independent counting implementation, not independent review of the policy or statistical derivation. The statistical guarantee is analytic; numerical checks find implementation mistakes but cannot prove general validity alone.
