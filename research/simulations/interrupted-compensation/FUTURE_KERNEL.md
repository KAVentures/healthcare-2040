# Future-aware dependency kernel

## Problem

The preceding static [dependency kernel](../partial-workflow-recovery/KERNEL.md) assumes the possible active history is fixed during compensation. This extension assumes a finite DAG with prerequisite edges i→j. Every possible pair (X,Y) consists of a prerequisite-closed initial active set X and prerequisite-closed eventual forward set Y containing X. New forward effects Y minus X can arrive during compensation. A chosen compensation set C must consist of initially active, authorized reversible effects and cannot include a future-only arrival.

For each pair, consider all interleavings of two fixed orders: forward additions in topological order, compensation removals in reverse topological order. No receiver rejects an action in this mathematical interleaving model. An interruption can stop at any prefix. The required invariant is that the active set is prerequisite-closed at every prefix. This is a stronger requirement than testing a single final snapshot.

Let S be a nonempty family of possible pairs. Write I for the intersection of the initial sets X, U for the union of eventual sets Y, and R for the fixed set of eligible reversible effects.

## Theorem

The following are equivalent:

1. C is contained in X∩R for every pair, and every prefix of every permitted interleaving is prerequisite-closed.
2. C is contained in I∩R, and every direct dependent in U of every vertex in C also belongs to C.

Necessity: containment follows from the universal initial constraint. If i is removed and a direct dependent j in U is not removed, there exists a possible pair with j in Y. The final state of its interleavings is Y minus C, which contains j without i; this violates closure.

Sufficiency: consider a forward addition of j. Its prerequisites are initially present or already added in topological order. None can have been removed: if prerequisite i belonged to C, then because j belongs to U the local gate would force j into C, contradicting j being future-only. Hence the new vertex preserves closure. Consider a removal of i. Every active direct dependent belongs to U, so it must belong to C; by reverse topological order it has already been removed. Hence removal preserves closure. Initial closure and induction prove the property for every prefix, including interruption.

This proof does not depend on timing probabilities or independence of arrivals. It does depend on a fixed DAG, monotone forward additions disjoint from compensation targets, fixed reversible eligibility, and both internal orders. It does not cover reactivation, evolving dependency semantics, multiple compensations per vertex or arbitrary unordered delivery. A real receiver may instead reject operations; this theorem characterizes unconditionally safe interleavings of these declared operations, not a real transactional implementation.

## Greatest set

The reverse-topological construction from the static kernel applies with the initial intersection I and **future** union U. Include a reversible certain vertex only if all its possible direct dependents have already been included. Induction proves every safe set is contained in the resulting set, which is itself safe. This greatest set is unique. The static construction using the union of initial X can be too permissive: it ignores dependents that may arrive later. Because the initial union is contained in the future union, the future-aware greatest set is a subset of the static greatest set.

Counterexample: two effects A→B; initial active set {A}; possible final forward set {A,B}. Static compensation can remove A; future-aware compensation cannot. B may arrive after removal, leaving a broken prerequisite. Withdrawal at the controller alone does not establish that B cannot arrive. If independently verified receiving gates rule out every late addition, the pair support reduces to Y=X and the static theorem is recovered.

## Finite verification

Enumerate the 64 edge subsets on four topologically numbered vertices. For each graph enumerate every pair of prerequisite-closed masks X⊆Y. For each C contained in X, recursively enumerate every shuffle of topological forward additions and reverse-topological removals; check every prefix and compare universal safety with the local gate.

For group supports, enumerate every pair of initial and final observation masks, then group compatible pairs by the observed bit projections. These are structured support families, not all subsets of the pair universe. Intersect each pair's independently replayed feasible-set bitset. Compare all sixteen candidate sets to the local gate for every group. For every irreversible mask, compare the greedy greatest set with the union of the filtered reference sets. The code also checks subset inclusion relative to the static kernel. Counts include repeated pair membership and equivalent observation groups.

Application-specific recovery must account for concurrent changes and interrupted compensation; the technical guidance does not establish that actual clinical effects can be undone or that this abstract order matches a real workflow.[^hc-e644]

## References

[^hc-e638]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; June 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [canonical E638](../../../evidence/SOURCES.md#e638). HTTP semantics, not clinical execution safety.
[^hc-e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Solution and considerations rechecked 2026-12-05 for concurrent changes, application-specific compensation, recovery of interrupted compensations, and human intervention. Vendor guidance, not a clinical trial or independent appraisal.

Both sources are technical context. They supply no model parameters, clinical-effect estimate or authorization. Independent appraisal remains pending.
