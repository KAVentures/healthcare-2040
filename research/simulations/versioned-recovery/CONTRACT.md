# Proposed version-change and reauthorization dossier

This is research guidance, not a production protocol or authorization.

| Boundary | Required evidence before claiming readiness |
|---|---|
| Original care obligation | Stable local identity, clinical owner, unresolved need, clinical outcome definition |
| Authorized semantic intent | Stable operation identity, immutable meaning and payload, current scope and expiry |
| Reauthorization | New decision, authority source, generation, reason and affected pending messages |
| Dependency contract | Version, edge semantics, relevant evidence owners and activation interval |
| Receiving gate | Actual check of authority, request generation, contract compatibility and current state |
| Receipt | Actual effect identity, historical scope, provenance and retention |
| Migration | Old and new rules, active state, immutable constraints, planned transitions and independent checks |
| Unresolved state | Blocked effects, unknown outcome, accountable owner, conventional escalation |
| Closure | Separate current digital completion, historical evidence and actual completed care |

Do not treat reauthorization as reviving every pending request. A new authorized action may be a distinct intent; a stable key should be scoped to that semantic intent, not an arbitrary technical epoch or a reusable step name. Material payload changes require explicit conflict or new-intent handling. The technical precedent concerns digital idempotency, not whether a clinical action is indicated.[^hc-e638][^hc-e639]

Before activating a changed dependency contract, check current active state, pending messages and immutable obligations. Determine whether an old-contract-valid preparation path and jointly valid activation state exist. A feasible endpoint alone is not proof of a safe transition. If no valid transition has been demonstrated, retain explicit unresolved status, obtain qualified review and preserve conventional clinical processes. An actual compensating operation may fail or be unavailable.[^hc-e644]

## Proposed acceptance cases

| ID | Test | Diagnostic |
|---|---|---|
| VR-01 | Old message arrives after reauthorization | New authorization must not silently revive old intent |
| VR-02 | Request dispatched under old dependency version | Receiver checks actual supported version semantics |
| VR-03 | Same step name, new semantic intent | No mistaken historical deduplication |
| VR-04 | Same intent retried within valid scope | No unintended duplicate digital effect |
| VR-05 | Same key, materially changed payload | Conflict or explicit new-intent handling |
| VR-06 | Old receipt returned after revised plan | Historical effect is not current completion |
| VR-07 | Active state valid under old but not new contract | Revision itself needs a validation boundary |
| VR-08 | New rule requires absent prerequisite | Test actual authorized migration alternatives |
| VR-09 | Locked active effect has forbidden prerequisite | Explicit infeasible endpoint, no fictitious closure |
| VR-10 | Removal-only fails, addition-only fails | Do not infer mixed/atomic migration is executable |
| VR-11 | No shared topological ordering | Do not apply the current theorem silently |
| VR-12 | External state changes during migration | Reassess actual state and stale plan |
| VR-13 | Dependency evidence inaccessible | Preserve unknown status and clinical accountability |
| VR-14 | Digital closure with unresolved care | Independently confirm actual clinical outcome |
| VR-15 | Migration displaces existing service capacity | Record ordinary-care impact and qualified resources |
| VR-16 | Clinically necessary repeat action | Separate current clinical decision from technical retry |

These are proposed fault-injection and silent evaluation requirements. They are not passed field tests. VR-05, VR-11 through VR-16 require mechanisms beyond the finite calculations. No actual patient record or destructive clinical action should be used in a test. Preserve necessary care under accountable professional oversight.

## References

[^hc-e638]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; June 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [canonical E638](../../../evidence/SOURCES.md#e638). Previously source-checked HTTP retry semantics; not clinical execution safety.
[^hc-e639]: Featonby M. Making retries safe with idempotent APIs. Amazon Builders' Library. https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/. [Canonical E639](../../../evidence/SOURCES.md#e639). Previously source-checked engineering discussion of semantic intent identity, late requests, and mismatched parameters; vendor experience.
[^hc-e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Previously source-checked application-specific compensation and concurrent-change guidance; not a clinical standard.

These are existing registered technical sources. Their retrieval and appraisal limits remain as documented in the canonical register. No new full-text or independent appraisal is claimed for this session. They do not supply model parameters or clinical effects.
