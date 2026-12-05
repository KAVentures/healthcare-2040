# Resource-bounded exact proof-cut checker

## Statistical target

Reuse the earlier finite-population confidence region. Each disjoint group has frozen size N, observed prefix length n, reference center x and plausible error radius r. A latent prefix count z lies within its local radius; the sum of absolute deviations across groups is at most B. Candidate count k satisfies z<=k<=N-n+z. For an ordered binary prefix the candidate likelihood is C(N-n,k-z)/C(N,k). For the uniform count mixture the ratio of candidate to alternative likelihood is (n+1)C(n,z) times that likelihood. For the low mixture multiply by 2/(1+(n+1)C(n,z) 1_{z=0}). Retain a complete vector when the product of ratios times a' exceeds one; a'=a for predictable sampling and a'=a times product(N_i+1) for the all-prefix regime. The prior coverage assumptions still apply and are not established by this checker.

The objective is a prespecified nonnegative integer weighted count. Enumerate raw options by ascending z then k; no compression is trusted. Store each option's shared error contribution, objective contribution and exact rational likelihood ratio. The prototype uses unreduced BigInt rational products; all comparisons are exact. Logical support and reference cap are checked for every supplied path. A lower witness must be complete, retained and have the declared objective.

## Suffix bounds and cut

At suffix index i and remaining cap b, independently maximize the ratio product and objective score across all feasible suffix assignments. Base profiles at H are ratio one and score zero for every nonnegative cap. The recurrence ranges over every feasible local option, multiplies the ratio by the best suffix ratio, and independently adds its score to the best suffix score. The two maxima need not be attained together.

Build a trie from the supplied cut. Reject duplicates, overlaps and over-budget paths. Starting at the root, visit each feasible child whenever no declared cut prefix terminates the subtree. Require all feasible children; reject any extraneous children. At each cut prefix, if accumulated ratio times best suffix ratio times a' is at most one, the subtree is excluded. Otherwise accumulated score plus best suffix score bounds all retained completions. The maximum over all nonexcluded cut bounds and the lower witness is a valid upper bound. Equality of lower and upper proves the optimization maximum, not the clinical truth. The verifier recomputes both reported bound and exact flag.

## Work meter

The meter counts path option visits, trie insertion steps, local-option iterations in suffix preparation, trie nodes and candidate child iterations. Each tick checks the limit before incrementing. Exhaustion throws without returning a successful proof. The test measures each valid proof's completed work, rejects limits zero and one below that count, and verifies that the exact counted limit suffices. This gives a reproducible work-unit contract for a bounded algorithm, not a real instruction, memory, CPU or wall-clock bound.

Input parsing, canonical re-encoding, preparation of the raw option table, validation, BigInt arithmetic cost, allocations, recursion and output serialization are not charged to this counter. The wire size, group/population/cap and cut limits restrict some costs, but do not constitute a complete denial-of-service defense. A future service needs transport limits, process isolation, wall-clock and memory caps, and a checked timeout-to-unavailable contract. The model does not expose a server.

## Correctness boundary

The checker returns only after validating the whole proof. No prefix of a failed checker invocation authorizes publication. The synthetic direct enumeration uses the same local likelihood formula, so agreement is not an independent derivation of the statistical assumptions. External reference uncertainty, roster quality, sampling validity, clinical relevance and patient-level care are independent prerequisites.
