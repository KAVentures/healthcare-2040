# Version-pinned context exchange and replacement laboratory

Research deliverable for [issue #19](https://github.com/KAVentures/healthcare-2040/issues/19), supporting #3, #18, #20 and #25. 3 December 2026. A deliberately narrow fictional interface contract and two independently shaped export formats, with negative fixtures and a recovery ledger. The technical orientation is HL7 FHIR R4 4.0.1, not a FHIR implementation, validated profile, clinical terminology, legal consent mechanism, certification or permission to deploy.

A hospital can change a model or vendor without preserving the meaning of records, permissions, source history or unresolved operations. Conversely, an exact export can preserve an inadequate or incorrect original. Fidelity, local technical conformance, clinical quality, actual service continuity and authorization are distinct questions.

## Deliverables

| Component | Purpose |
|---|---|
| [SOURCE_CHECK](SOURCE_CHECK.md) | Dated inspection of official version-specific technical specifications |
| [CONTRACT](CONTRACT.md) | Request scope, source response, explicit absence, mapping, provenance and grant history |
| [MIGRATION](MIGRATION.md) | Two fictional wire formats, exact archive preservation and manifest comparison |
| [RECOVERY](RECOVERY.md) | Uncertain transport, independently declared receipt and application, version-bound review |
| [ACCEPTANCE](ACCEPTANCE.md) | Procurement acceptance, local evidence and independent conformance gates |
| [PROTOCOL](PROTOCOL.md) | Comparative research design with stronger ordinary alternatives and real outcomes |
| [SCENARIOS](SCENARIOS.md) | Declared negative fixtures and independent expectations |
| [test_model.mjs](test_model.mjs) | Reproducible regression suite |

## Reproduce

From repository root using Node.js:

    node implementation/infrastructure/context-exchange/test_model.mjs
    node implementation/infrastructure/context-exchange/cli.mjs context
    node implementation/infrastructure/context-exchange/cli.mjs challenges
    node implementation/infrastructure/context-exchange/cli.mjs migration
    node implementation/infrastructure/context-exchange/cli.mjs recovery 20

All supplied content is invented. The contract accepts only declared synthetic records and invented code systems, not actual clinical codes. No network, data import from a live service, access token, actual message, clinical action, patient information or real operational instructions are supplied. Do not feed real patient information to the laboratory.

The committed pure modules and regression bodies were executed in an isolated JavaScript runtime after removing imports/exports and replacing Node assertions with a small assertion adapter. 4,309 adapted assertions passed across 47 explicit context challenges, 600 factorial configurations and 15 recovery scenarios with 77 events. Native Node/CLI and CI were not run in that environment. Independently reproduce before drawing even software conclusions.

## Important boundaries

The toy contract uses exact source/category/request matching, declared grant history, abstract clocks and reviewed fictional maps. These do not authenticate a source, independently establish clinical equivalence, validate clinical units, establish lawful access or enforce actual security labels. "All required usable" means only that the declared fictional request has passed the structural rules, including a bounded explicit-empty declaration. It does not mean comprehensive, safe or clinically sufficient context. An optional unavailable source may still matter clinically. Every real authorization output remains false.

The archive audit is a privileged synthetic comparison of both complete supplied archives. It is not a permission to share or inspect real historical or restricted data. A real migration must use independently approved processing, secure local environments, minimized outputs and qualified independent review. An unresolved real operation may require an authorized ordinary recovery process, not an automated retry.

## References

[Source orientation](SOURCE_CHECK.md), [existing portability programme](../portability/README.md), [existing federated-context programme](../federated-context/README.md), [semantic migration audit](../portability/audit/README.md), [closed-loop action contracts](../../deployment/closed-loop-contracts/README.md). No new empirical AI or health outcome result.
