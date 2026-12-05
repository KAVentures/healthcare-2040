# Independent validation and falsification plan

## Wire

Reimplement the restricted schema in an independent language, validating raw UTF-8 bytes before decoding and rejecting noncanonical representations. Exchange fixtures with explicit field-order, escaped-key, duplicate-key, leading-zero, exponent, fraction, negative-zero, overflow, Unicode, invalid byte, nested and oversized cases. Check schema field equality and strict integer semantics. This is a restricted project format; do not claim JCS conformance without appropriate test vectors and scope. Add malformed-input tests for actual transport adapters, rather than relying solely on parsed JavaScript strings.

## Mathematics and resource control

Recompute small maxima by independent exhaustive enumeration; validate every cut and bound, including empty or census groups, zero weights, caps, threshold equality and intermediate cuts. Compare with the v1 JS and Python checkers after an explicitly defined migration. Verify operation budget exhaustion before publication. Test memory and time limits in a separate process, including worst-case parsing, BigInt arithmetic, trie construction and suffix profiles. The meter is not a complete resource limit. Reject any implementation that returns a proof after incomplete verification.

## Persistence and concurrency

Implement the receipt and proof/head update in a real transaction on an independently patched and validated storage engine. Inject abrupt process exits before and after each persistence boundary, during ambiguous acknowledgments, with concurrent retries, conflicting operation ids, stale epoch, competing writers, readers, disk-full/I/O failures, crash inside commit where possible and backup restore. Verify no partial or duplicate operation becomes visible. Test receipt retention, atomic state transitions, independent monotonic anchors, higher-sequence forks and privileged corruption. The current model is not a substitute for these experiments.

## Clinical evaluation

Verify roster completeness and disjointness, sampling and reference assumptions, meaningful endpoints, actual outcomes, subgroup access, ordinary-care staffing protection and human escalation. Evaluate independently with clinicians, patients and operational staff. Reject applicability if any assumption is unsupported; do not interpret a mathematical or storage failure as evidence a particular patient was harmed. Report negative findings and correction history. Independent scientific review and clinical validation remain pending.
