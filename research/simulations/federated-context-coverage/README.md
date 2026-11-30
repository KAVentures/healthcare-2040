# Federated context coverage audit

Synthetic independently specified reference sets and responses. No clinical codes, patient data, live exchange, FHIR implementation or authorization mechanism. A bit represents an invented item; version 2 is current by construction. Real completeness, version freshness, identity and access authority require independent evidence.

Each requested source has an independently declared permission flag and reference set. The supplied response can be complete, explicitly empty, partial, unavailable, restricted or unknown. The fixture also introduces falsely empty, stale and extra-item responses. A permitted response of the stipulated current version contributes usable items; a response outside the stipulated permission is recorded as a violation and excluded. An unavailable or restricted source is never treated as empty. No actual access control is enforced.

The audit separates claimed completeness from independently verified completeness, which requires a current, permitted, complete or empty response with exactly the reference items. This is an offline reference test, not something a receiver can infer from a response alone. A fully correct union can conceal a missing source when other sources contain the same items. Source-level completeness may matter for provenance and accountability even when content overlaps. The strict whole-request metric includes restricted sources; the separate permitted-scope metric excludes them and is undefined as a success when no source is permitted. Real clinical adequacy is not equivalent to either metric.

The six reference profiles vary empty, distinct, overlapping, mixed, redundant and asymmetric content. Each enumerates eight response modes independently for three sources and two declared scopes, giving 1,024 requests and 3,072 source records per profile. Modes and scopes are deliberately crossed even when a response violates scope. No distribution or actual failure frequency is assumed. The reference sets are fixed per profile, not estimates of clinical populations.

31499 explicit assertions executed directly in JavaScript. Includes exhaustive single-source set comparisons, factorial invariants and targeted negative cases. Node filesystem reproduction supplied but not independently executed.

    node research/simulations/federated-context-coverage/cli.mjs summary
    node research/simulations/federated-context-coverage/cli.mjs grid redundant
    node research/simulations/federated-context-coverage/cli.mjs details redundant
    node research/simulations/federated-context-coverage/test_model.mjs

[Examples](examples.json) · [Summary](summary.csv) · [Source details](example-details.csv) · [Data dictionary](DATA.md). Not a clinically validated conformance suite.
