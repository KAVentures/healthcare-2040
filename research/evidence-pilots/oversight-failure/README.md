# Oversight failure and assurance evaluation

Research pilot dated 3 December 2026; refs #2 and #18. This is not a clinical decision system, an independent appraisal or a release authorization.

The [extraction](extraction.json) and [evidence note](EVIDENCE.md) distinguish adaptive benchmark failure, experimental diagnostic performance, and recognition of known errors in simulated outputs. No pooled effect, patient-harm rate or current leaderboard is inferred. The [prospective protocol](PROTOCOL.md) describes how to test the actual supervisory arrangement, including the ordinary comparator and receiving capacity. The [arithmetic](model.mjs) and [tests](test_model.mjs) use reported aggregates and explicitly fictional fixtures.

Run from repository root:

    node research/evidence-pilots/oversight-failure/test_model.mjs

See [existing assurance framework](../../../governance/assurance/README.md) and [version-specific evaluation](../versioned-capability/README.md). No real patient records, model calls, approved clinical thresholds or deployment decisions are included.
