# Explicit sequence, gaps and comparison policies

Lamport formalized event causality as a partial order and provided logical-clock ordering methods.[^hc-e598] This laboratory does not derive order from clocks or implement Lamport clocks. It assumes a separately authenticated authoritative per-obligation contiguous sequence with unique positive integers, starting at one. Without that authority, the claimed convergence does not follow.

## Ordered projection

Store structurally valid first-seen events by ID and sequence. A future sequence is buffered. Starting at the next expected sequence, apply only the contiguous prefix. If a valid transition is impossible at the next sequence, freeze automatic projection rather than skipping it. Exact duplicates are ignored; changed payload for the same ID or different ID at the same sequence freezes projection. A conflict observed after application does not undo the prior projection: the output is flagged unusable and must be reconciled independently.

## Direct comparison

The direct comparator applies first-seen events immediately, in arrival order, rejecting invalid transitions permanently. It uses the same transition rules and identity collision checks but does not buffer or enforce sequence. It is an abstract extension of the earlier fail-closed approach, not the exact earlier implementation. An arrival-order state may be internally consistent yet differ from the canonical intended result.

## Conditional convergence

For a complete, uniquely sequenced, conflict-free set of semantically valid events, the ordered projector eventually processes the canonical sequence regardless of input order. Proof: sequence one is applied when available; induction on the next sequence shows each subsequent event is applied after its predecessors when all are received. A missing sequence prevents progress beyond it. This establishes conditional convergence in the finite prototype, not recovery when data are lost, malicious, inconsistent, or never delivered.

Do not infer that a timestamp, random UUID or ordering from the evaluated system proves event authenticity. The sequence authority must be independently designed, tested and governed.

## References

[^hc-e598]: Lamport L. Time, clocks, and the ordering of events in a distributed system. Commun ACM. 1978;21(7):558–565. https://doi.org/10.1145/359545.359563 [E598](../../../../evidence/SOURCES.md#e598).
