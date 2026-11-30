# Synthetic scope declaration audit

Read-only research prototype. All records use invented tokens. Never submit patient records, credentials, actual authorization material or secrets. No clinical action, permission, identity authentication, legal compliance or production security control is established.

## Contract

The input has a declared integer cutoff, declarations and requests. Every declaration identifies one of six toy gates: regulatory, product, service, actor, subject and readiness. These are imposed uniformly in this synthetic experiment and are not a statement of which legal requirements apply to an actual task. A scope is an exact tuple of actor, action, site, population, configuration and synthetic subject. No wildcard, hierarchy, clinical rule, inference or fuzzy matching is supported.

Each declaration has a unique ID, declared issuer and evidence reference, issue time, effective start, exclusive end, optional revocation time and status. Status is affirmed, hold, denied or unknown. A declaration is current only when issued and effective at the cutoff, not expired and not revoked. Evidence and issuer strings are syntactic tokens, not authenticated authorities. Multiple declarations may match; a current nonaffirmative declaration dominates all current affirmations at that gate. An expired or revoked blocker is not current in this toy policy. Real suspension and reinstatement rules may be stricter and require affirmative reauthorization; the prototype does not implement such rules or an event history.

Every gate must have at least one current exact-scope affirmation and no current exact-scope blocker. The result is structural_match_only or structural_gap. It never outputs a permission. A declaration for one subject or configuration cannot satisfy a different request. The schema deliberately rejects unexpected fields and malformed intervals. Duplicate identifiers are rejected rather than silently reconciled.

## Reproduce

    node implementation/responsibility-2040/scope-audit/cli.mjs fixture
    node implementation/responsibility-2040/scope-audit/cli.mjs verify
    node implementation/responsibility-2040/scope-audit/test_model.mjs

The model functions were executed directly in JavaScript during preparation. 297 assertions cover 71 named valid-input scenarios, 18 malformed inputs, all 64 subsets of the six gates, input immutability, declaration-order invariance and subject isolation. The Node filesystem wrapper has not been separately executed.

[Fixture](fixture.json) · [Example report](example-report.json) · [Gate subset results](subset-results.csv) · [Named cases](named-results.csv) · [Malformed inputs](malformed-results.csv).

## Boundaries

A structurally consistent snapshot can still be false, stale, unauthorized, inappropriate or unsafe. The auditor does not verify signatures, external evidence, real identities, statutory applicability, patient consent, clinical eligibility, actual receiving capability, or runtime enforcement. It does not account for broader prohibitions outside exact scope, revocation of dependent records, clock skew, races or compromised input. A real system requires appropriately designed independent controls and clinical review. This prototype is not a permission-checking library for deployment.

The clinical authority programme distinguishes structural verification from legal and clinical authorization. No clinical effect or legal reform is established.
