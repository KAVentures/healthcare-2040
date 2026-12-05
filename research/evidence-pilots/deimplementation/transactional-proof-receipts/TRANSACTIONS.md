# Atomic event, receipt and head publication

The database has three tables: ordered events with canonical body and digest, a singleton head with sequence/epoch/proof/digest, and receipts keyed by operation identifier and referencing their committed event. The trusted genesis proof and design are supplied separately. Initialization checks the proof and registers revision zero. Local rollback journal DELETE and synchronous FULL are used. SQLite describes its commit and transaction behavior under specified assumptions.[^hc-e616][^hc-e618] No WAL test was performed in this study because the prior local engine version has a documented WAL-reset defect.

## Writer state machine

Validate the proposed request and proof before acquiring BEGIN IMMEDIATE. Within the transaction replay the existing history and verify the authoritative materialized head and receipt map. If an independently trusted anchor is supplied, check its position and digest before allowing any operation. If the operation identifier already exists and its entire request matches, return historical without a new event; otherwise reject conflicting reuse. For a new operation, compare expected epoch and revision, require exactly the next proof revision and nonwidening computational bounds, and check capacity. Construct the canonical event and digest; insert the event; insert its receipt; update the singleton head conditional on the old sequence and epoch; commit. No successful state is returned before the commit. The five injected exit points are after replay/pre-write, after event insertion, after receipt insertion, after head update, and after commit.

A precommit exit leaves none of the new event, receipt or head visible in the completed probe. A postcommit exit loses the acknowledgment but leaves all three committed. Identical retry is a new commit if the original did not commit, or a historical receipt if it did. Historical is deliberately distinct from current; it does not report that the old proof is still the authoritative head. The reader reconstructs the complete committed state in one explicit transaction, not by inspecting the most recent row alone.

A fence is a separately committed journal event that advances sequence and ownership epoch but preserves proof revision. It uses the same replay and optional anchor checks. A stale writer cannot introduce a new proof with a stale epoch. This is a local test epoch, not distributed lease authority. Two competing processes in the primary probe both propose the same operation id and ticket; one commits and the other returns historical. The test does not model distinct valid requests with competing ids or Byzantine participants.

## Operational failure semantics

Database errors, invalid proof, mismatched history and invalid anchor raise or reject; no API converts them to a favorable clinical status. A real service should expose explicit unavailable and reconciliation-required statuses. A disconnected client must not infer the result from elapsed time. Reconcile using the identical request and independently verified current head; never generate a replacement operation id merely because the acknowledgment was lost. Keep the clinical follow-up pathway independent of the audit.

The model does not implement network retry policy, busy handling, crash during COMMIT, disk-full/I/O failures, hardware power loss, backup under concurrent writes, distributed consensus, retention, authorization, privacy or a production database adapter. The local storage engine is not recommended for deployment by this experiment.

## References

[^hc-e616]: SQLite. Atomic Commit In SQLite. https://www.sqlite.org/atomiccommit.html. [E616](../../../../evidence/SOURCES.md#e616).

[^hc-e618]: SQLite. Transaction. https://www.sqlite.org/lang_transaction.html. [E618](../../../../evidence/SOURCES.md#e618).

[^hc-e622]: SQLite. Using the SQLite Online Backup API. https://sqlite.org/backup.html. [E622](../../../../evidence/SOURCES.md#e622).

[^hc-e623]: Laurie B, Messeri E, Stradling R. Certificate Transparency Version 2.0. RFC 9162, December 2021. https://www.rfc-editor.org/rfc/rfc9162.html. [E623](../../../../evidence/SOURCES.md#e623).
