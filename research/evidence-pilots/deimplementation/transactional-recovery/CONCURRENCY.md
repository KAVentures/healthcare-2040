# Concurrent obligations and authority

The previous causal-replay model assumed an authoritative contiguous order for one obligation. This extension retains that assumption separately for each obligation. Lamport's work distinguishes causal event order from physical time; it does not establish a trustworthy sequence authority for a clinical workflow.[^hc-e598]

Two independent obligations use identical local event IDs and sequence numbers. They must not collide in identity or notification keys. The exhaustive exercise interleaves their eight events under every ordering.

## Stale writers

A writer submits an expected store version. If another transaction has changed that version, the candidate write is rejected rather than overwriting the new state. A real retry must reread the authoritative state, revalidate authorization and evidence, and preserve its stable event identity. The prototype uses a global version; this unnecessarily serializes unrelated obligations and is not a scalability claim.

## Limits

The model does not provide sequence assignment, distributed consensus, leases, fencing tokens, cross-obligation atomicity, actor authentication, or protection against a compromised authority. It does not simulate simultaneous physical writes. A production design must establish the actual database transaction guarantees and failure behavior independently.

Conflicting events freeze the affected obligation's future automatic projection and notification delivery. Already delivered notifications cannot be undone by this freeze; they require independent reconciliation. The model does not resolve conflicting payloads or unfreeze a disputed obligation.

## References

[^hc-e598]: Lamport L. Time, clocks, and the ordering of events in a distributed system. Commun ACM. 1978;21(7):558–565. https://doi.org/10.1145/359545.359563 [E598](../../../../evidence/SOURCES.md#e598).
