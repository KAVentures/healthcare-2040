# Integrated transaction and recovery contract

The local prototype stores proof bodies by revision and a singleton head referencing one proof row. Foreign keys are enabled. It initializes a validated revision zero in one explicit transaction. A publication validates the proposed proof against the trusted design, opens BEGIN IMMEDIATE, reads and verifies the authoritative old proof, checks expected epoch and revision, checks successor revision and monotonic interval containment, inserts the proposed body, conditionally changes the head, and commits. The transaction contains both body and pointer. The database is local and disposable. SQLite permits a single simultaneous writer; acquiring an immediate transaction can return a busy error rather than confer ownership.[^hc-e618]

The reader uses one joined query to obtain the authoritative epoch, revision and proof body; it checks mathematical validity and equality of body revision and row revision before returning it. Invalid, missing or incompatible proofs raise rather than produce a passing result. There is no API layer that converts these errors into clinical status; a deployment would need explicit unavailable semantics and incident handling. The epoch is changed in a separate test transaction to exercise stale tickets; there is no real lease authority.

Subprocess injection calls os._exit(73) at four boundary points. Before commit the expected authoritative proof is revision zero; after successful commit it is revision one. The experiment reopens the database, revalidates the mathematical proof, checks row count and integrity. It does not inject a crash inside COMMIT or prove hardware durability. Each case uses a new temporary directory.

Two independent child processes receive the same epoch and revision. Both try to publish the same successor; exactly one must succeed and the other must reject its stale ticket. These experiments exercise competing processes, not controlled instruction-level interleavings. They do not prove all races are covered. In WAL mode the reader establishes a read transaction, sees the old proof during a separate connection's successful commit, and then sees the new proof after ending the read transaction; SQLite describes this snapshot behavior.[^hc-e618][^hc-e619]

The corrupted-body check deliberately updates an existing proof row through direct SQL. This is a fault-injection bypass, not a supported publication operation. The reader rejects the altered upper even though the body is valid JSON. The schema does not enforce immutable rows against privileged writers; application authorization, tamper evidence and independently anchored history remain necessary. Rollback of the entire database and epoch could make an earlier valid proof appear current; the prototype cannot detect it.

## References

[^hc-e618]: SQLite. Transaction. https://www.sqlite.org/lang_transaction.html. [E618](../../../../evidence/SOURCES.md#e618).
[^hc-e619]: SQLite. Write-Ahead Logging, including section 11 (WAL-reset bug). https://www.sqlite.org/wal.html. [E619](../../../../evidence/SOURCES.md#e619).
