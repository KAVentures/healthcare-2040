# Nonfungible resources, service floors and transition arity

The second experiment uses five abstract items. For each of 512 deterministic seeds and two choices of new-graph orientation, generate old and new DAGs, positive two-dimensional demand vectors d_i and positive two-dimensional coverage vectors v_i. Each component is an invented integer from one to four. Both graphs are acyclic; their union need not be.

For every old-valid new-invalid X, choose two lock-mask constructions and two prohibition-mask constructions (empty and a deterministic subset). Some constructions coincide and are counted as repeated contexts. For each slack s in {0,1,2,4}, set resource ceilings D_k(X)+s and coverage floors max(0,V_k(X)-s), where D and V are the respective componentwise sums. All feasible masks must respect each dimension separately as well as immutable constraints and old dependency closure. The switch target is also new-closed.

The four transition arities allow any nonempty symmetric difference of at most 1, 2, 3 or 5 bits respectively. Unlike the same-size exchange in the cardinality study, a two-bit transition here may add or remove two items or exchange one for another. These multi-bit edges require a genuinely indivisible abstract transition. They do not model execution within that transition, failed subeffects, temporary peak demand or an actual transaction across remote services.

The primary algorithm exhaustively searches the feasible-state graph with breadth-first search, returning a shortest path if it exists. Every positive path is replayed with state and arity checks. A separate fixed-point procedure on selected seeds checks reachability. Larger arity contains every smaller-arity edge; unrestricted five-bit adjacency reaches any nonempty joint-target set directly from a feasible initial state. The code asserts these inclusion relations. New-only endpoint feasibility is a strictly weaker relaxation.

## A concrete counterexample

Seed 1, same orientation, initial mask 18 (vertices 1 and 4), no locks, forbidden vertex 2, ceilings (6,7), floors (4,3). The old graph requires vertex 0 for vertex 3; the new graph has prerequisites 0→2, 1→3, and 3→4. The unique jointly valid feasible mask is 11 (vertices 0,1,3). A three-bit move removes vertex 4 and adds vertices 0 and 3. No path using at most two changed bits per step exists in the enumerated feasible graph. The demands and coverage vectors and full witness are stored in the JSON summary.

A further fixture requires more than three simultaneous changes under the declared constraints. Neither example establishes a real need for atomic clinical actions. The correct interpretation is that the specified fictional state constraints and adjacency cannot all be met by smaller moves. Alternative actual architecture, staged preparation, additional qualified capacity or a revised locally authorized scope might change the feasible graph.

## Research boundaries

There is no time model, uncertainty about actual state, concurrent external mutation, clinical patient demand, transition cost or recovery after a failed atomic operation. Additive coverage is not a validated proxy for clinical quality. It is not appropriate to replace actual clinical floors with these values or to treat modeled coverage as independently verified completed care.

The exercise illustrates why feasible endpoints and permissible transformation rules must be defined together.[^hc-e645] Real compensation may be application-specific, interrupted and affected by other operations.[^hc-e644] Test actual intermediate constraints and receiving semantics independently before an implementation claim.

## References

[^hc-e645]: Nishimura N. Introduction to Reconfiguration. Algorithms. 2018;11(4):52. https://doi.org/10.3390/a11040052. [Canonical E645](../../../evidence/SOURCES.md#e645). Publisher Sections 1–2 and bibliographic record checked 2026-12-05 for feasibility, adjacency, reachability and shortest transformations. Mathematical context only.
[^hc-e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Source rechecked 2026-12-05 for application-specific recovery, concurrent changes and interrupted compensation. Vendor engineering guidance, not a clinical standard.

Neither source establishes the invented fixture parameters, clinical effects or production safety. Independent appraisal remains pending.
