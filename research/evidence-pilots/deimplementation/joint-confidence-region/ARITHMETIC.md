# Exact arithmetic and algorithm design

For a single group put z=(n+1)C(n,x). Then P_K/Q_U=z C(N-n,K-x)/C(N,K). For the low-count mixture, P_K/Q_Z=2z C(N-n,K-x)/[C(N,K)(1+z*1_{x=0})]. Store each ratio as an integer numerator/denominator pair, no floating-point comparison. Retain a pair if a times the product of numerators exceeds the product of denominators. Equality excludes. Candidate loops can be restricted to x<=K<=N-n+x; impossible candidates are never retained. The prefix comparator restricts its candidate count to the same support.

For every feasible prefix-state tuple, compute projection maxima. The resulting lookup table is reused across budgets and gates, reducing repeated candidate comparisons. The robust table is the coordinatewise maximum across allowable reference-count states. Store each reachable state with an integer key injective for n,x in 0..N and m,y in 0..M. The script uses a binomial table up to N=40; its declared grid is smaller. It is not a production-scale implementation.

## Worked symbolic examples

- At zero reviews, Q=P=1 for all candidates. For a>1 every pair is retained and T=N+M.
- At a complete census with definitive labels x,y, the only nonzero candidate likelihood is at (x,y). Projections are x+y,x,y.
- If a confidence set contains (1,4) and (4,1) and no pair with sum above 5, then H=4,J=4,T=5. Summing marginal maxima gives 8, which is an unnecessarily loose total bound. This is an abstract illustration, not a particular simulated state.
- At a fixed n and x, increasing N may change the candidate law and the feasible support; a different roster requires a registered design rather than reusing a table for the old roster.
- If the candidate count is impossible because observed definitive adverse labels exceed it, exclude logically. With unresolved labels, this exclusion must be reconsidered over the entire plausible count range.

## Operating characteristics

Under independent uniform permutations at true (K,L), every pair of complete binary sequences is equiprobable. From a state (n,x,m,y), the number of suffix pairs is C(N-n,K-x)C(M-m,L-y). Impossible states have zero weight. For terminal certification or budget exhaustion, multiply the suffix count by the corresponding indicator and accumulated cost. For a nonterminal state recurse on the two outcomes of the chosen group and sum. Memoize by current prefix counts only because the policies and stopping rule do not use past history beyond those counts. The exact denominator is C(N,K)C(M,L).

The oracle walks complete sequence pairs and accumulates the same outputs independently of the suffix recursion; it reuses the inference tables and policy definitions. The oracle is not independent clinical appraisal. Candidate tests, path evaluations and row counts measure different computational activities and must not be added as if they were independent experiments.

