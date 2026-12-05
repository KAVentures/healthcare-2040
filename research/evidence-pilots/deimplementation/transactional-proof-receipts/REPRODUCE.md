# Reproduce and independently validate

Run python model.py and python history_probe.py from this directory. They use the standard library, local temporary directories and disposable synthetic SQLite databases. The first script launches itself in child mode for process-exit and competing-request experiments. The second uses SQLite's backup interface and direct SQL corruption only on disposable copies. Do not run these probes against real clinical systems.

The final locally executed model file has Git blob  ef51a2e7c2da6ff6fb395fe44dccebfb4870e789; the history probe has f6d64ebaa4d83976c66a1cca9bfa4428c64019a3. The repository blobs were compared against these exact local hashes. Both scripts completed; the earlier larger history sweep timed out. Compare stdout counts to summary.json and history-summary.json. The latter records only the selected eight histories. The reported Python and SQLite versions describe the local experiment, not a minimum or recommended production version.

## Follow-on independent checks

- Cross-language raw-byte and proof exchange for the restricted v2 profile; malformed UTF-8, surrogate escapes, duplicate member names, huge numeric tokens, depth and size boundaries, and all certificate limits.
- Independent mathematical recurrence and arbitrary intermediate cut validation, including alternative mixture and strict threshold edge cases; separate assessment of statistical validity.
- Distinct competing operation ids, concurrent anchor advances, multiple writers and readers, process loss during COMMIT, disk exhaustion, real backup under concurrent writes, ambiguous network acknowledgments and retry retention.
- Verified patched storage engine and deployment filesystem; threat-specific tests for privileged corruption, rollback of the anchor authority, conflicting valid suffixes, replay and privacy.
- Aggregate replay budgets, bounded parser and process resources, explicit failure status and independent clinical governance. The current per-proof counter does not bound the cost of full history replay.

Evidence search record, 5 December 2026: consulted indexed primary SQLite Online Backup API documentation and RFC 9162 HTML for snapshot context and standardized append-only Merkle consistency proofs. E622 and E623 are methodological sources; the project's hash chain is not an RFC 9162 implementation. No systematic clinical evidence search or full independent source appraisal is claimed.
