# Separate real SQLite process-exit probe

The in-memory proof-cut study explicitly stipulates atomic publication. To test a limited storage property in a real local database, this separate Python standard-library experiment writes a synthetic interval body and an authoritative head in one SQLite transaction. It uses rollback journal DELETE and write-ahead logging WAL, with synchronous=FULL on each connection. SQLite documents atomic commit and isolation behavior under specified assumptions.[^hc-e616][^hc-e617]

The body is only a dummy interval, not a mathematically verified proof cut. The probe tests the transactional publication mechanism, not the integration of the JavaScript proof checker with a production storage backend.

## Executed experiment

Run `python sqlite_probe.py --repeats 3` without optimization flags (the probe uses assertions). Python 3.13.5 and SQLite 3.46.1 were used in the authoring environment. Each injected interruption runs a separate child process and uses os._exit(73), bypassing normal Python cleanup. The parent then reopens the database, checks the visible head and body, verifies the proof-row count, and runs PRAGMA integrity_check. Before COMMIT, the old body and head must remain visible; after COMMIT, the new body and head must be visible. The four injection points are after BEGIN IMMEDIATE, after INSERT, after UPDATE, and after COMMIT.

| Completed checks (three repeats per journal mode) | Count |
|---|---:|
| Abrupt child-process exits and recovered revisions | 24 |
| Database integrity and row-count checks | 24 |
| Stale ownership epoch rejection | 6 |
| Duplicate/stale revision rejection after successful publication | 6 |
| WAL read-snapshot isolation checks | 3 |

All completed assertions passed. The one-repeat preliminary run also passed, but is not included in the reported three-repeat counts. A ten-repeat attempt hit the execution-time limit and is not included or represented as a pass. These are limited local tests, not statistically independent estimates of crash reliability.

## Transaction model

BEGIN IMMEDIATE establishes the write transaction. The writer checks the expected design, epoch and revision, constructs a tighter synthetic interval, inserts its immutable body, updates the singleton head with a conditional comparison, and commits. A stale ticket returns false. Both body and head update are inside the same transaction. The reader obtains a joined snapshot of the authoritative head and body and rejects inconsistent contents. The WAL-specific reader test begins a read transaction, observes a revision, allows another connection to commit, confirms the old snapshot remains visible, ends its transaction and checks the new revision. DELETE mode does not run that concurrent snapshot test.

## Limits

os._exit is abrupt process termination, not a simulated disk power failure or forced kernel crash. No hardware-cache loss, filesystem write reordering, distributed storage, concurrent writer race, backup rollback, malicious actor, crash during the COMMIT operation itself, corruption injection, resource exhaustion or actual clinical workflow was tested here. The exact proof checker was not connected to SQLite in this probe. A consistent dummy interval is not a valid statistical proof. Production use requires independently verified proof bodies, real deployment-specific durability configuration, authorization, privacy, independent clinical evaluation and an explicit threat model. The probe is not a clinical service.

## References

[^hc-e616]: SQLite. Atomic Commit In SQLite. https://www.sqlite.org/atomiccommit.html. [E616](../../../../evidence/SOURCES.md#e616).

[^hc-e617]: SQLite. Isolation In SQLite. https://www.sqlite.org/isolation.html. [E617](../../../../evidence/SOURCES.md#e617).
