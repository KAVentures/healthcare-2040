# SQLite version-specific deployment risk

The local Python runtime reports SQLite 3.46.1. The official WAL documentation, section 11, describes a WAL-reset corruption race discovered on 3 March 2026. It states the likely affected range includes versions 3.7.0 through 3.51.2, with a fix in 3.51.3 and later and backports in 3.44.6 and 3.50.7.[^hc-e619] The local runtime falls within the documented affected range and is not one of those listed fixed versions. No evidence of an independently applied vendor patch was obtained.

The defect concerns concurrent operations around a WAL reset and checkpoint. A small successful process-crash test is not a reproduction of that race and cannot rule it out. The research used disposable data only. Do not select the local runtime version for deployment on the strength of the results. Before a production-like WAL evaluation, verify the actually linked SQLite engine and distributor patch provenance, choose a supported build containing the fix, repeat the full test suite there, and review current upstream advisories and operating constraints. Do not infer fixed status from the Python version alone.

WAL also has deployment constraints: the official documentation describes same-host shared-memory requirements, checkpoint behavior, and the need to preserve the WAL alongside the database when relevant.[^hc-e619] These are methodological constraints, not evidence that this prototype is a suitable hospital storage engine. Evaluate the intended deployment filesystem, backup mechanism, concurrency, access control, monitoring and clinical governance independently.

The local process-exit probe does not test power failure, checkpoint reset races, file corruption, resource exhaustion or disaster recovery. DELETE-mode observations do not establish production readiness either.

## References

[^hc-e618]: SQLite. Transaction. https://www.sqlite.org/lang_transaction.html. [E618](../../../../evidence/SOURCES.md#e618).
[^hc-e619]: SQLite. Write-Ahead Logging, including section 11 (WAL-reset bug). https://www.sqlite.org/wal.html. [E619](../../../../evidence/SOURCES.md#e619).
