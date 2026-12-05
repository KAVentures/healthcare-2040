# Restricted proof verification in a transactional experiment

## Scope and compatibility

This is a second-language implementation of the earlier restricted printable-ASCII version-2 wire profile. It uses exact sorted JSON keys and a duplicate-name rejecting parser. The script accepts strings rather than raw transport bytes. It rejects noncanonical representations by round-trip equality, noninteger numbers, duplicate names, unsupported types, nonprintable characters, malformed nesting, extra fields and noncanonical identity. Strings are nonempty. The protocol is a local subset, not a general JSON canonicalization standard.

The profile is narrower than the previous JS implementation in revision bounds: this store admits at most 128 journal events, so the certificate revision is limited to 128 and request revision to 127. Group counts, population sizes, weights, shared cap, risk denominator, proof cut length and wire size are bounded by the code. The byte limit also applies to the nested event representation before publication. This avoids writing a valid request whose escaped journal representation would exceed the reader's limit. The earlier version-2 schema has not been exhaustively cross-tested with this Python implementation.

## Mathematical objective

The statistical model remains the frozen disjoint roster model of the prior work. For a group of population N and sampled prefix n, a latent adverse count z is locally compatible with the observed center x under radius r. Candidate population count k is between z and N-n+z. The group error is |z-x|, and the sum of errors must not exceed the registered cap. Candidate-to-mixture likelihood is an exact rational computed from binomial coefficients. The uniform alternative gives (n+1)C(n,z)C(N-n,k-z)/C(N,k); the low-count mixture applies factor 2/(1+(n+1)C(n,z)1[z=0]). The strict retained-product threshold uses a reciprocal risk a, multiplied by product(N_i+1) in the all-prefix regime.

Enumerate every raw feasible local option in the registered order. A proof cut partitions all globally budget-feasible complete assignments; a witness supplies a retained feasible lower score. The checker uses Fraction and exact integer combinations. A trie checks complete feasible branch coverage, absence of duplicate or overlapping prefixes, correct support and reference cap. At each cut prefix, memoized suffix maxima separately bound the attainable likelihood product and weighted objective. If even the largest ratio fails the strict threshold, the subtree cannot contain a retained assignment. Otherwise the independent maximum score provides an outer bound for the subtree. Recompute the maximum over all nonexcluded cut bounds and the witness. The declared interval and exactness must match.

The objective is a weighted count maximum over the statistical confidence region. The witness is not a lower confidence bound on the actual count. The upper is a valid outer bound only if the statistical design and reference assumptions are valid. No patient-level status follows.

## Resource scope

The checker meters path visits, trie insertion, suffix loops and tree traversal. A proof that exhausts this deterministic meter raises before publication. The meter is not a global transaction or history work budget: replay checks each proof separately. Parsing, allocation, arbitrary-precision arithmetic, SQLite I/O and construction of local options are not metered. The history event count is bounded, but cumulative bytes and wall time remain significant. A real service needs isolated bounded processes, raw-byte limits and an explicit timeout-to-unavailable contract. The prototype is not a network-facing API.

The four-design primary experiment independently enumerates complete feasible assignments to construct a root cut and a fully expanded cut. The fixture and verifier share the likelihood formula; this is not independent validation of the statistical assumptions. Arbitrary intermediate cuts, cross-language interoperability and complete v2 boundary testing remain future verification work.
