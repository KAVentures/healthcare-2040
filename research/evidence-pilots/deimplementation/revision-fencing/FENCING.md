# Claim expiry, fencing and authority

A worker may hold a snapshot even after its lease expires. Reassigning work cannot remove that snapshot from the worker. A receiver therefore needs a defined contract for accepting an effect, rather than relying on the sender's belief that it holds a valid claim.

## Three different protections

1. **Idempotency:** repeated application of the same stable notification key can be suppressed.
2. **Receiver-monotone fencing:** the receiver rejects revisions below its own latest revision or fences below its maximum observed fence.
3. **Authoritative effect-time validation:** the abstract effect checks current source revision, current claim, expiry and conflict status at the same instant as application.

The second protection cannot detect an unseen newer revision or unseen higher fence. A receiver may accept an obsolete snapshot before it sees the replacement. The third protection assumes an atomic boundary encompassing authority validation and effect. A remote read followed by a separate write does not implement that boundary. Real infrastructure must independently establish whether it can support such a contract and what happens during failure.

Lamport's event-ordering work motivates distinguishing causal and physical event order.[^hc-e598] This prototype does not implement Lamport clocks, distributed consensus, linearizable locks or a particular fencing protocol.

## Clinical restriction

Even a valid fence does not authorize treatment. A real external clinical action may be irreversible or impossible to atomically coordinate with a digital state. Use qualified clinical review and independent reconciliation; do not repeat or suppress necessary care solely because of an administrative key or lease.

## References

[^hc-e598]: Lamport L. Time, clocks, and the ordering of events in a distributed system. Commun ACM. 1978;21(7):558–565. https://doi.org/10.1145/359545.359563 [E598](../../../../evidence/SOURCES.md#e598).
