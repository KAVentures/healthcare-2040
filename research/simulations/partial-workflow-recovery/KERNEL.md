# Universal dependency-safety kernel

## Theorem

Let G be a finite directed acyclic graph with edges i→j meaning active effect j requires active effect i. Let S be a nonempty family of prerequisite-closed histories, and let I be their intersection and U their union. Let R be the set of effects eligible for abstract compensation. For any proposed compensation mask C, the following are equivalent:

**Universal gate:** for every X in S, C is contained in X and R, and X\C is prerequisite-closed.

**Local edge gate:** C is contained in I∩R; and for each i in C, every direct dependent j of i belonging to U also belongs to C.

Necessity: universal containment yields C⊆I∩R. If i is removed and a direct dependent j belongs to U but not C, there is a compatible history containing j. That history contains i by closure, and after removal still contains j without i, a contradiction.

Sufficiency: for any X in S, containment follows from I. If an active j in X\C has prerequisite i, then i belongs to X. Were i removed, the local edge condition would require j to be removed because j belongs to U, contradiction. Thus all prerequisites remain.

This result does not assume independent unknown steps, probabilistic faults, or that U itself is a possible state. Only the universal constraints and the declared history support matter. I and U suffice for this gate, not necessarily for the objective or actual observation timing.

## Greatest safe compensation set without resource limits

Visit vertices in reverse topological order. Include i exactly if i belongs to I∩R and all its direct dependents belonging to U have already been included. Call the result C*. The local gate immediately holds for C*. Every other safe C is a subset of C*: inductively, any i in C must be eligible and certain and must have all possible direct dependents in C, which are already included in C* by the reverse-order induction. Hence C* is greatest under inclusion and unique.

Every subset of C* need not be safe: removing a prerequisite alone can violate the edge condition. A resource-constrained selection still requires a feasible subset with the appropriate dependency relation. The kernel supplies an upper envelope, not a cost-feasible plan or clinical priority rule.

When executing any safe C in reverse topological order, removing a vertex cannot leave an active direct dependent: such a dependent is either outside the compatible history or in C and already removed. Thus each intermediate active mask is prerequisite-closed. The order is proved for this dependency convention; actual compensating operations may have other constraints or a different ordering.[^hc-e644]

## Exhaustive finite verification

Four vertices in fixed topological order permit six forward edges and 64 edge-subset graphs, covering every four-vertex DAG up to topological relabeling. Enumerate every prerequisite-closed history for each graph, every nonempty support of those histories, and all sixteen irreversible masks. Use an independent per-history bitset of admissible compensation sets (before irreversibility). Intersect these bitsets over each support and compare all sixteen candidates with the local edge condition. Then filter each direct reference by irreversibility and take the union of every valid candidate; verify the reverse-topological algorithm equals that union, is itself valid, and excludes irreversible effects.

For each support/irreversibility pair, replay the greatest set against a representative compatible history in reverse order, checking each intermediate state. This representative replay is not a claim that every trace has been individually executed; the universal gate and independent history intersections establish the stronger finite set condition. The result is a project-specific proof and exhaustive check, not an independent mathematical novelty or clinical safety claim.

The counter blockedCertainReversiblePairs identifies cases where a certain reversible effect is excluded from the greatest safe set because of the dependency closure constraint. Such exclusion can arise from an irreversible dependent, uncertainty about a dependent, or a chain of both. It is not purely a measure of information loss.

## References

[^hc-e633]: Callen JL, Westbrook JI, Georgiou A, Li J. Failure to Follow-Up Test Results for Ambulatory Patients: A Systematic Review. J Gen Intern Med. 2012;27:1334–1348. https://doi.org/10.1007/s11606-011-1949-5. [Canonical E633](../../../evidence/SOURCES.md#e633). Historical ambulatory documentation context, not a current rate or AI intervention effect.
[^hc-e638]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [Canonical E638](../../../evidence/SOURCES.md#e638). HTTP semantics only.
[^hc-e643]: Garcia-Molina H, Salem K. Sagas. Proceedings of the 1987 ACM SIGMOD International Conference on Management of Data. 1987:249–259. https://doi.org/10.1145/38713.38742. [Canonical E643](../../../evidence/SOURCES.md#e643). Indexed publisher record and abstract checked 2026-12-05; direct DOI open failed; no full-text appraisal.
[^hc-e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. Updated 20 April 2026. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Primary HTML Solution and Problems and considerations checked 2026-12-05. Vendor engineering guidance, not a clinical standard.

Independent appraisal remains pending. The references supply technical or historical context, not clinical validation of these models or evidence that physical care can be reversed.
