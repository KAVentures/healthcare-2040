# Oversight failure and assurance evaluation

Research pilot dated 3 December 2026; refs #2 and #18. This is not a clinical decision system, an independent appraisal or a release authorization.

The [extraction](extraction.json) and [evidence note](EVIDENCE.md) distinguish adaptive benchmark failure, experimental diagnostic performance, and recognition of known errors in simulated outputs. No pooled effect, patient-harm rate or current leaderboard is inferred. The [prospective protocol](PROTOCOL.md) describes how to test the actual supervisory arrangement, including the ordinary comparator and receiving capacity. The [arithmetic](model.mjs) and [tests](test_model.mjs) use reported aggregates and explicitly fictional fixtures.

Run from repository root:

    node research/evidence-pilots/oversight-failure/test_model.mjs

See [existing assurance framework](../../../governance/assurance/README.md) and [version-specific evaluation](../versioned-capability/README.md). No real patient records, model calls, approved clinical thresholds or deployment decisions are included.

## Verification and limitations

The exact committed pure model and regression bodies were executed in an isolated JavaScript runtime with JSON inputs injected and a small assertion adapter. 16,857 assertions passed over 1,771 binary-cohort configurations, 812 joint-marginal configurations and 81 paired-error configurations, plus challenge-budget and aggregate fixtures. These tests are arithmetic checks, not independent scientific evidence. Native Node filesystem tests and CI were not executed here. The fixed-budget prototype treats incomplete or invalid challenge histories as unresolved unless a valid failure was already observed; it is not a calibrated model of attack validity, patient risk or clinical performance.
