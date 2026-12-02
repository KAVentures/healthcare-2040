# Vendor replacement, archive and consumer-view fidelity

The laboratory provides two fictional export formats over exactly the same declared synthetic context contract. They are not actual vendor exports, FHIR Bundle serializations, security protocols or claims of interoperability.

## Two formats

A is an object envelope containing the strict synthetic package. B is a relational-shaped export with a request header, needs table, source-response table, separate record-history table, grants table and mapping table. Each response row has a composite key derived from request, source, category and timestamps. Record rows join to that key. The decoder rejects unknown format versions, extra fields, invalid row widths, duplicate response keys and orphan records. Nested value, reference and provenance structures remain explicit cells rather than flattened strings.

The source and target adapters are deliberately small, with strict input validation. They do not reconstruct information a real vendor omitted, verify source identity or establish that a real export is complete. A round-trip equality test checks the modeled representations only.

## Distinct tests

1. **Schema/decoding:** can the supplied object be interpreted without silently discarding fields?
2. **Archive fidelity:** are request, responses, all supplied historical values, source versions, provenance, grant history, labels and mapping records preserved?
3. **Consumer manifest fidelity:** does the same declared request produce the same per-need current view and uncertainty?
4. **Structural usability:** does the request satisfy the toy rule? Exact fidelity of an unusable source is still fidelity, not readiness.
5. **Clinical/operational evaluation:** outside this prototype. Is the information correct, lawful, sufficient and clinically meaningful; is the receiving service actually able to act?

The archive comparison is intentionally stronger than comparing current views. Changing an old value while leaving the current record unchanged fails archive fidelity even when the current manifest is identical. Ordering of sets and rows is ignored; any substantive modification is reported rather than silently accepted. The comparator refuses ambiguous duplicate record identities. A change to scope, permitted categories or retention may be justified, but requires a separate authorized decision, not a hidden migration exception.

## Local replacement sequence

Before actual procurement or migration, independently verify export scope and lawful handling; enumerate actual data, history, mappings, permissions, outstanding workflows, actual dependencies and excluded artifacts. Define an approved reference manifest and version-specific reconciliation method. Use lawful synthetic or appropriately governed local tests. Compare source and target semantic content and actual use, not only count of files.

Preserve unresolved operations across switch-over. A target that cannot establish whether a source operation was applied must not treat a missing target record as proof that no action occurred. Independently verify actual receiver evidence and ordinary fallback. Compare rollback and replacement under an authorized nonclinical test environment. No deliberate disruption of necessary care for experimentation.

Assess staff training, error correction, actual clinical workflow, interruption, recovery cost, ongoing support, access restrictions, deletion/retention obligations and real patient consequences. Independently test permissions after change, including restricted and revoked access. Document material differences and limits; if an essential semantic, permission or continuity property cannot be demonstrated, do not claim readiness.

## Security and evidence boundaries

This is a privileged synthetic comparison of two complete supplied fixtures; a real archival audit needs separately verified lawful access and minimization. A denied consumer view does not authorize an audit of restricted history. Comparison reports contain abstract issue scopes/counts rather than record values, but are not a reviewed redaction or security mechanism. The canonical string comparison is not cryptographic integrity, a digital signature or tamper resistance. Do not upload real archives.

## References

[Source orientation](SOURCE_CHECK.md), [contract](CONTRACT.md), [existing portability exit contract](../portability/EXIT_ACCEPTANCE.md), [migration and reconciliation](../portability/MIGRATION.md), [existing semantic audit](../portability/audit/README.md), [recovery](RECOVERY.md).
