# Dependency-contract migration: finite feasibility kernels

## Definition

Let O and N be two prerequisite DAGs on the same topologically ordered vertex set. An active mask is closed under a graph if every active vertex contains all its prerequisites. An initial active set X is O-closed. A new contract can be activated only when the state at activation is N-closed, unless an explicit invalid-state mode is separately designed and governed.

The combined graph J has every edge of O or N. Because both graphs share the same topological order, J is acyclic. A mask is J-closed exactly when it is closed under both contracts. This construction is not a general assertion that arbitrarily versioned real graphs share an order or have no cycles.

Let L be a subset of X whose active effects cannot be removed, and F a subset of the complement of X whose effects cannot be added. These are abstract immutable constraints, not clinical prioritization or irreversible physical treatment. Other changes are permitted mathematically; an actual authorized digital operation, its cost, current capacity and its existence must be independently established.

## Greatest closed subset and least closed superset

For any DAG G, define D_G(X) by traversing vertices in topological order and retaining a vertex of X precisely when all prerequisites have already been retained. The result is closed. Every G-closed subset of X lies inside D_G(X) by induction on the topological order. Thus D_G(X) is the unique greatest closed subset.

Define H_G(X) by traversing in reverse topological order, adding all prerequisites of every currently included vertex. This is closed and contains X. Every closed superset of X contains every prerequisite added by the algorithm; hence H_G(X) is the unique least closed superset.

The family of prerequisite-closed subsets is closed under union and intersection, including the empty and complete sets. These extrema are therefore also the union of closed subsets and the intersection of closed supersets, which supply independent finite enumeration references.

## Three migration conditions

**Removal-only under the old contract before switching:** a jointly valid endpoint exists within X and contains L exactly when L is contained in D_J(X). Necessity follows from greatestness. Sufficiency follows by taking D_J(X), removing the other active vertices in reverse topological order, and switching only at the jointly valid endpoint. Every intermediate state remains O-closed because the final endpoint contains any old prerequisite needed by a retained vertex. No new effect is added, so F is automatically respected.

**Addition-only under the old contract before switching:** a jointly valid endpoint containing X and avoiding F exists exactly when H_J(X) avoids F. Necessity follows from leastness. Sufficiency follows by adding the missing vertices in topological order, respecting old prerequisites at each step, and switching at the jointly valid endpoint. No locked active vertex is removed.

**Atomic final-state replacement:** a new-contract-valid final state containing L and avoiding F exists exactly when H_N(L) avoids F. Necessity follows because every valid endpoint containing L must contain its prerequisite hull. Sufficiency follows by choosing that hull as the endpoint. This comparator assumes the transition can occur atomically across old and new states; it provides no proof that an actual multi-system change is atomic, executable, authorized, or resource-feasible. It is an endpoint existence relaxation.

The third condition can hold even when both monotone joint-contract witnesses fail. It does not imply a mixed sequential path exists under old or new contract; that is a distinct reachability problem. No numerical priority, staffing or actual recovery decision follows from this theorem.

## Finite cross-check

Enumerate 64 possible forward-edge graphs on four numbered vertices for both O and N. For every old-closed initial state X, enumerate every candidate final mask to check the subset and hull extrema under the new and combined contracts. For each initially N-invalid X, enumerate every L contained in X and every F disjoint from X. Directly test all 16 final masks for atomic endpoint existence; check equivalence with the hull criterion. Compare removal-only and addition-only conditions and record the cases that need more than either monotone comparator.

The code records graph-pair rows and selected witnesses. It checks endpoint validity, not individual sequential migration traces. The sequential order argument above is a mathematical proof under the common topological order and unrestricted authorized additions/removals assumptions. External compensation guidance motivates explicitly validating actual semantics and concurrent changes; it does not make an abstract migration physically reversible.[^hc-e644]

## Concrete witness

Graph 0 has no edges. Graph 12 (under the stored edge order) has edges 0→3 and 1→2. Initial mask 12 has vertices 2 and 3. Locked mask 4 retains vertex 2, forbidden mask 1 prohibits adding vertex 0. Removing-only to a joint-valid subset cannot retain vertex 2; adding-only to a joint-valid superset requires forbidden vertex 0. The new-contract hull of locked vertex 2 is mask 6, containing vertices 1 and 2, and avoids the forbidden vertex. A mixed endpoint exists. In this example a real implementation would still need to establish permitted removal of vertex 3 and addition of vertex 1, actual authority, all independent effects and safe intermediate behavior.

## References

[^hc-e638]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; June 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [canonical E638](../../../evidence/SOURCES.md#e638). Previously source-checked HTTP retry semantics; not clinical execution safety.
[^hc-e639]: Featonby M. Making retries safe with idempotent APIs. Amazon Builders' Library. https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/. [Canonical E639](../../../evidence/SOURCES.md#e639). Previously source-checked engineering discussion of semantic intent identity, late requests, and mismatched parameters; vendor experience.
[^hc-e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Previously source-checked application-specific compensation and concurrent-change guidance; not a clinical standard.

These are existing registered technical sources. Their retrieval and appraisal limits remain as documented in the canonical register. No new full-text or independent appraisal is claimed for this session. They do not supply model parameters or clinical effects.
