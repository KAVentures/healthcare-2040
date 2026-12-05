# Exact reconfiguration under cardinality bounds

## Model

A finite directed acyclic graph represents prerequisite closure: if an active item has a prerequisite, that prerequisite must be active. A state is a subset of four abstract digital items. Old and new dependency graphs O and N are independently fixed. The old graph uses ascending vertex order; the new graph uses either ascending or descending order. These are valid DAGs individually, but their union J can contain cycles. The union is used as a closure relation, not assumed to be a DAG.

The initial mask X is old-valid and new-invalid. Locked active vertices L must remain active; forbidden initially inactive vertices F must remain absent. A feasible intermediate state is O-closed, respects L and F, and has cardinality in a specified interval [lower, upper]. A valid switch boundary must also be N-closed. No new-contract-invalid intermediate state is accepted after switching; this experiment stops at the switch boundary and does not model subsequent new-contract execution.

The five bounds are unrestricted (0,4), capacity only (0,|X|), floor only (|X|,4), exact cardinality (|X|,|X|), and slack one (max(0,|X|-1),min(4,|X|+1)). These are fictional counts of digital effects, not actual staff, service coverage or safety thresholds.

## Comparators

1. Atomic new-contract endpoint: any N-closed mask satisfying locks, prohibitions and cardinality bounds, without requiring an old-valid path or even joint validity.
2. Joint endpoint: any feasible mask closed under both O and N.
3. Single-item path: start at X and change one active bit at a time through old-valid feasible masks to a joint endpoint.
4. Exchange-enabled path: also allow a single simultaneous remove/add exchange preserving cardinality.

A simultaneous exchange is modeled as indivisible. No claim is made that two real external effects share an atomic commit. The path search minimizes the number of abstract transitions, not elapsed time or cost.

Breadth-first search is exhaustive because there are only sixteen masks. Every returned path is replayed for endpoint, intermediate validity and adjacency. On a stated subgrid, independent fixed-point reachability enumerates possible state pairs and checks existence. It uses the same feasible masks and is not an independently authored replication. The graph interpretation follows reconfiguration terminology.[^hc-e645]

## Joint endpoint theorem without bounds

Let H_J(L) be the least subset containing L and closed under all old and new prerequisite edges. Compute it by repeatedly adding the prerequisites of present vertices until no change occurs. The process terminates on a finite set even when the union J contains cycles. Every J-closed set containing L contains H_J(L), by induction on the rounds; the fixed point is itself J-closed. Thus a joint endpoint respecting locks and prohibitions exists if and only if H_J(L) is disjoint from F. This theorem concerns endpoint existence without capacity or coverage bounds. It generalizes the previous common-topological-order setting.

## Connectivity theorem for prerequisite-closed sets

Let X and Y be two O-closed sets respecting L and F, with sizes in [a,b]. Suppose every allowed change is an addition or removal of one vertex, or, where explicitly permitted, an atomic exchange of one vertex for another.

If X is larger than Y, choose a maximal vertex of X minus Y in the old prerequisite partial order. No active dependent of this vertex can belong to Y (closure of Y would force the vertex into Y), and maximality excludes active dependents outside Y. Remove it. The resulting set remains O-closed, respects the locks, and has size at least |Y|.

If X is smaller than Y, choose a minimal vertex in Y minus X. All its prerequisites are already active: closure of Y puts them in Y and minimality excludes missing predecessors. Add it. The result respects the prohibitions and has size at most |Y|.

Repeat until the current and target sizes agree. If the masks still differ, select a removable maximal vertex from current minus target and an addable minimal vertex from target minus current. The removed vertex cannot be a prerequisite of the added vertex, because the target is closed and omits the removed vertex. Exchanging them preserves closure, locks, prohibitions and cardinality, and reduces symmetric difference. This establishes connectivity with exchanges for every nonempty cardinality interval.

When a is strictly less than b, any required equal-size exchange can instead be implemented by removing then adding if current size exceeds a, or adding then removing if it is below b. Both orders satisfy closure by the choice of vertices; at least one ordering fits the interval. Therefore single-item connectivity holds when the interval has at least one unit of slack. With a=b, every single-bit move violates cardinality, so distinct states cannot be connected by single-bit moves. Exchanges restore connectivity in this specific model.

The proof is for fixed prerequisite semantics and uniform cardinality, with unrestricted permitted individual changes except for locks and prohibitions. It does not extend automatically to heterogeneous demands, nonfungible service floors, dynamic authority, uncertain effects, time-dependent resources or physically indivisible changes. In particular, if ordinary-care continuity imposes more than a scalar count, a nominal one-unit slack need not permit an exchange.

## Implication

A new-valid endpoint may still fail joint validity; joint validity may fail single-item reachability if the exact count cannot change. These are separate failure classes. The exchange comparator supplies an explicit strong transition assumption, not authorization to suspend care or perform several external operations atomically.

## References

[^hc-e645]: Nishimura N. Introduction to Reconfiguration. Algorithms. 2018;11(4):52. https://doi.org/10.3390/a11040052. [Canonical E645](../../../evidence/SOURCES.md#e645). Publisher Sections 1–2 and bibliographic record checked 2026-12-05 for feasibility, adjacency, reachability and shortest transformations. Mathematical context only.
[^hc-e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Source rechecked 2026-12-05 for application-specific recovery, concurrent changes and interrupted compensation. Vendor engineering guidance, not a clinical standard.

Neither source establishes the invented fixture parameters, clinical effects or production safety. Independent appraisal remains pending.
