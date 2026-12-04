# Mathematical verification notes

## Exact reachable tuples

Induct on the processed left prefix. At zero vertices the only state is an empty mask and zero counts. Given all feasible prefix matchings, the next vertex is either unmatched or matched to a compatible unused right neighbor; the required-edge conditions remove exactly the forbidden choices under the premises. Every extension is included. Two prefixes with identical mask and counts have identical available suffix choices, hence deduplication loses no feasible tuple. At the end unmatched right records become singleton entities. Applying the frame-size condition removes exactly the tuples exceeding M.

An independently implemented brute-force routine enumerates edge subsets, rejects incidence conflicts, checks required edges and combines labels separately. The test compares complete tuple sets rather than merely their extrema. A second routine enumerates all integer possible affected counts per tuple, comparing the finite-world extrema with the analytical ratio and count endpoints.

## Exact tail inversion

For fixed population size, coupling samples as affected labels are added makes the hypergeometric count stochastically nondecreasing in D. Consequently the lower-tail probability at fixed k is nonincreasing, and binary search is valid. The lower-tail test rejects D when P_D(X≤X_observed)<alpha. Its rejection probability is at most alpha for a discrete distribution. Exact rational arithmetic retains equality conservatively.

The coverage audit enumerates all possible sample counts for small finite populations, checks total probability mass against the exact combinatorial denominator and directly verifies rejection mass against the rational alpha threshold. It separately tests valid false-negative budget substitutions.

These arguments depend on the exact model and assumptions; the finite tests are not independent scientific appraisal or proof of arbitrary production implementation correctness.