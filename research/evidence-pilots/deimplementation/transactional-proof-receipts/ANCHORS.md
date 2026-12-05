# Anchored hash-chain history and restored backup rejection

## Construction and independent trust

Let h0 be SHA-256 of a fixed domain tag, a 32-byte zero predecessor and the ASCII canonical genesis proof. For each event i, compute hi as SHA-256 of the same domain tag, the fixed-width bytes of h(i-1), and the ASCII canonical event. The event is either a successful new publication carrying the exact request or a fence. The event kind and genesis schema distinguish their representations. The model stores the digest as lowercase hexadecimal. This is a project-specific hash chain, not a signature, Merkle tree, or implementation of a transparency standard.

Replay begins with independently supplied trusted design and genesis. Recompute every digest, require contiguous sequence numbers, validate every mathematical publication, require valid epoch/revision and nonwidening bounds, and reconstruct every receipt. Compare the whole materialized head and receipt map with the replayed state. An attacker who edits only the materialized rows cannot pass the comparison; an attacker who edits an event without recomputing the chain cannot pass digest verification.

The independently retained anchor is a tuple (sequence,digest). Validate its shape, nonnegative bounded sequence and lowercase hexadecimal digest. At the anchored sequence require the recomputed digest to match; reject a shorter history. Both the reader and the writer/fence operations can enforce this anchor. For writes, verification occurs inside the same transaction before any mutation. A restored backup may be internally consistent and valid for its historical position but cannot support a claim about a newer anchored position. A different internally consistent branch at the same or higher sequence is rejected if it conflicts with the anchor.

Under the assumption of a trusted anchor and collision/second-preimage resistance for the specified encoding and hash, matching the anchored digest constrains the earlier chain. This is not a proof of currentness after the anchor. Two valid competing continuations beyond the latest independently retained checkpoint can both pass. If the anchor is not supplied, the store is only internally replay-verified; a consistent rollback cannot be detected from its local state alone. The code allows omitted anchors for testing and must not be used as if it enforced an external currentness policy.

## Backup experiment

The history probe creates an older valid SQLite database, copies it with Python's sqlite3 backup interface, then tests read, new publication and fence against a newer trusted anchor. SQLite's backup API is intended to produce a database snapshot.[^hc-e622] The test does not demonstrate concurrent backup behavior, disaster recovery or restoration from an actual lost production system. A second independently built history toggles the first event and has the same final sequence but a different digest; read, publication and fence are rejected against the original first-event anchor. The source and fork remain internally valid under their respective own anchors. Both cases verify that rejected writes leave the older or forked state unchanged.

## Scaling and security limitations

Every read or write replays the full history and recomputes every mathematical proof. This is expensive and intentionally limited to 128 events. Storing only an independently retained checkpoint digest saves anchor size, not replay work. Standardized append-only Merkle consistency proofs provide relevant context for more scalable verification.[^hc-e623] A future design must specify authenticated append-only commitments, a trusted genesis, independent monotonic authority, proof inclusion/consistency, fork handling, access controls and resource limits. A plain SHA-256 chain does not authenticate its writer or prove the underlying clinical evidence true. No keys, signatures, independent anchor service, key rotation, external timestamp or adversarial cryptographic validation are implemented.

## References

[^hc-e616]: SQLite. Atomic Commit In SQLite. https://www.sqlite.org/atomiccommit.html. [E616](../../../../evidence/SOURCES.md#e616).

[^hc-e618]: SQLite. Transaction. https://www.sqlite.org/lang_transaction.html. [E618](../../../../evidence/SOURCES.md#e618).

[^hc-e622]: SQLite. Using the SQLite Online Backup API. https://sqlite.org/backup.html. [E622](../../../../evidence/SOURCES.md#e622).

[^hc-e623]: Laurie B, Messeri E, Stradling R. Certificate Transparency Version 2.0. RFC 9162, December 2021. https://www.rfc-editor.org/rfc/rfc9162.html. [E623](../../../../evidence/SOURCES.md#e623).
