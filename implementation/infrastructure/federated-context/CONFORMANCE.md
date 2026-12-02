# Independent conformance and clinical validation

Conformance is layered. A successful transport request, a valid schema, a recognized code, a plausible summary and an appropriate clinical outcome are distinct endpoints.

| Layer | Negative test examples |
|---|---|
| Request scope | Wrong purpose, unavailable source, inconsistent authorization |
| Identity | Conflicting identifiers, wrong encounter, unmatched source |
| Syntax | Invalid profile, missing required component |
| Semantics | Broader/narrower mappings, version mismatch, ambiguous path |
| Temporal fidelity | Late correction, stale response, unknown availability |
| Completeness | Restricted category, incomplete response, unknown versus explicit empty |
| Workflow | Unacknowledged handoff, unresolved receiving obligation |
| Clinical evaluation | Material omission, unsafe inference, actual outcome and burden |

Use authorized reference cases with independently established expected behavior; preserve discrepancies and uncertainty rather than coercing all inputs to a valid-looking shape. The toy laboratories only evaluate abstract semantics and observation coverage. They do not authenticate identities, enforce clinical access, validate FHIR, test cryptography or assess a clinical system.

A successful fixture suite is not certification. Obtain qualified local security, clinical, standards, legal and operational review. Publish adverse results and correction.

## Version-pinned exchange and replacement research

The [context-exchange laboratory](../../../implementation/infrastructure/context-exchange/README.md) adds a strict fictional request/response contract, declared permission and mapping histories, two synthetic export representations and a recovery replay. The [source check](../../../implementation/infrastructure/context-exchange/SOURCE_CHECK.md) pins official FHIR R4 4.0.1 references; the [acceptance worksheet](../../../implementation/infrastructure/context-exchange/ACCEPTANCE.md) requires actual local conformance, permission, semantic and service evidence. The laboratory is not a FHIR implementation or clinical release certification; no actual authority or clinical validation follows.
