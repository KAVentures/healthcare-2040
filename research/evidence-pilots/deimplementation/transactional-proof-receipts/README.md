# Transactional proof receipts and independently anchored recovery

5 December 2026. Research-only continuation of [strict audit wire and receipts](../strict-audit-wire-receipts/README.md), [integrated SQLite publication](../verified-sqlite-publication/README.md) and [replayable proof cuts](../replayable-audit-checkpoints/README.md). Contributes to #18, #20, #25 and #7.

The previous strict-wire and receipt model stipulated atomic replacement of an in-memory state. This study implements a restricted Python version-2 proof checker, a real local SQLite transaction for event/receipt/head publication, a SHA-256 history chain, and replay against a separately retained minimum checkpoint. It tests abrupt process exits, retries, competing processes, restored backups, alternative valid histories and materialized state corruption. SQLite atomic commit, transaction and backup documentation informs the storage model; standardized append-only Merkle consistency proofs are relevant context but are not implemented here.[^hc-e616][^hc-e618][^hc-e622][^hc-e623]

- [Exact proof and interchange contract](PROOF.md)
- [Transaction and retry semantics](TRANSACTIONS.md)
- [Anchored replay and threat boundaries](ANCHORS.md)
- [Real fault experiments and results](RESULTS.md)
- [Implementation, clinical safety and governance](IMPLEMENTATION.md)
- [Reproduction and limitations](REPRODUCE.md)
- [Python model](model.py), [history probe](history_probe.py), [transaction results](summary.json) and [history results](history-summary.json).

All examples are synthetic. The anchor is an independently retained trusted tuple in the experiment, not an external deployed service. Local process-exit observations are not power-loss durability, a security certification, evidence of clinical benefit or deployment authorization.

## References

[^hc-e616]: SQLite. Atomic Commit In SQLite. https://www.sqlite.org/atomiccommit.html. [E616](../../../../evidence/SOURCES.md#e616).

[^hc-e618]: SQLite. Transaction. https://www.sqlite.org/lang_transaction.html. [E618](../../../../evidence/SOURCES.md#e618).

[^hc-e622]: SQLite. Using the SQLite Online Backup API. https://sqlite.org/backup.html. [E622](../../../../evidence/SOURCES.md#e622).

[^hc-e623]: Laurie B, Messeri E, Stradling R. Certificate Transparency Version 2.0. RFC 9162, December 2021. https://www.rfc-editor.org/rfc/rfc9162.html. [E623](../../../../evidence/SOURCES.md#e623).
