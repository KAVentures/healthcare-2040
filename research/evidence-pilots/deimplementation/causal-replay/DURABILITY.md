# Replay and persistence boundaries

The prototype rebuilds an in-memory projection by replaying the input journal in original reception order. A deterministic reducer produces the same projection, including duplicate counters and conflict flags, when the same journal is replayed. The restart exercise enumerates cut points and rebuilds from the retained prefix before processing the remainder.

This is not a database crash test. It assumes the acknowledged input journal survives, that complete events can be read in original reception order, and that replay side effects are absent. It does not simulate torn writes, filesystem failure, concurrent consumers, replication, transaction isolation, outbox delivery, network partitions or authenticated sequencing.

## Production design obligations

- Persist event identity, sequence, immutable payload and receipt metadata before acknowledging.
- Atomically update durable projection and any derived action/outbox, or use a rigorously tested recoverable equivalent.
- Make external actions idempotent and independently reconcile their actual effect.
- Protect sequence authority, event authenticity, authorization and audit access.
- Preserve conflicting events as independent durable records; never silently overwrite.
- Rebuild from versioned snapshots only with validated prefix and schema compatibility.
- Test backup restoration, corruption, split ownership, concurrent updates and failover.
- Ensure clinical fallback is independent of the digital projection.

FHIR R5 Provenance discusses an integrity concern when target resources and provenance are stored separately and suggests transaction pairing in the specified RESTful context.[^hc-e599] This is standards context, not certification of the proposed design. The prototype deliberately contains no persistence or external action API.

## References

[^hc-e599]: HL7 International. FHIR Release 5, version 5.0.0: Provenance resource. https://hl7.org/fhir/R5/provenance.html [E599](../../../../evidence/SOURCES.md#e599).
