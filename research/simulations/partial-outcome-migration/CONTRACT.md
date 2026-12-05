# Operational dossier: partial effects, uncertain receipts and current-state guards

Research-only implementation review; no medical or production authorization.

| Evidence boundary | What must be established locally |
|---|---|
| Original care obligation | Stable eligible roster, accountable clinician/service, remaining need and outcome definition |
| Authorized command | Semantic intent, actual scope, current receiving authority, version and supported preconditions |
| Effect decomposition | Individual receiving effects, possible partial subsets, order, intermediate constraints |
| Interruption semantics | Whether nothing, some or all occurred; timeout and receipt meaning |
| Observation | Evidence source, timing, possible erroneous or missing results, actual compatible states |
| Conditional operation | Actual receiving-boundary guard, mismatch behavior, partial-failure contract |
| Verification | Independent evidence, available time, qualified staff cost and reliability |
| Recovery | Permitted operation, actual resource peaks, supported state, conventional escalation |
| Activation and care | Independently verified activation, actual completed care, unresolved needs and responsible owner |

A timeout or failure label must not be treated as proof that no effect occurred. Where the actual state cannot be established, retain uncertainty and review what operations remain justified across the compatible states. A guard may reject a stale expectation, but that is not proof of actual clinical completion or an independent observation of the entire state. Technical sources on idempotency and compensation motivate examining the receiving contract rather than assuming success, rollback, or safe retries.[^e639][^e644]

## Acceptance catalogue

| ID | Synthetic falsification case | Required evidence or question |
|---|---|---|
| PO-01 | Composite command reports interruption with one subeffect applied | Retain actual partial state |
| PO-02 | Interruption leaves original state unchanged | Distinguish stutter from partial commitment |
| PO-03 | Multiple partial subsets remain compatible | Preserve the full supported state set |
| PO-04 | Partial subset violates a prerequisite | Test actual receiving and intermediate constraints |
| PO-05 | Partial subset violates service floor | Test continuous necessary-care protection independently |
| PO-06 | Absolute command converges distinct current states | Verify actual semantics; no unsupported convergence promise |
| PO-07 | Expected state mismatches actual state | Verify receiver rejection and no new mutation |
| PO-08 | Rejection provides incomplete state evidence | Do not silently infer exact state |
| PO-09 | Query consumes limited recovery time | Measure actual delay and resource burden |
| PO-10 | Query unavailable or wrong | Do not assume perfect observation |
| PO-11 | Failure report arrives late | Verify information availability at decision time |
| PO-12 | Success report is incorrect | Test evidence reliability separately |
| PO-13 | Failure budget itself unknown | Track larger hidden state; current proof insufficient |
| PO-14 | Two correlated interruptions | Expand support rather than extrapolate one-failure result |
| PO-15 | Pending external actor changes active state | Revalidate actual state and authority |
| PO-16 | Activation fails or partly commits | Separate new-contract activation mechanism |
| PO-17 | Same semantic intent retried after partial effect | Verify identity and permissible continuation |
| PO-18 | More time needed but care cannot wait | Use conventional clinical route; no arbitrary delay |
| PO-19 | Technical completion despite unresolved clinical need | Independent care outcome and owner |
| PO-20 | Recovery draws staff away from ordinary care | Measure displacement and local stop authority |

PO-01 through PO-09 relate to model mechanisms, not passed real tests. PO-10 through PO-20 require additional mechanisms, actual evidence or independent evaluation. Never use real patients or destructive clinical actions as synthetic fixtures. A clinical decision to repeat, withhold or change care requires the responsible clinician's current assessment, not an abstract mask.

## References

[^e648]: Chatterjee K, Doyen L, Henzinger TA, Raskin JF. Algorithms for Omega-Regular Games with Imperfect Information. Logical Methods in Computer Science. 2007;3(3):4. https://doi.org/10.2168/LMCS-3(3:4)2007. [Canonical E648](../../../evidence/SOURCES.md#e648). Official journal bibliographic record and abstract and Berkeley technical report abstract checked 2026-12-05; no full-text or independent appraisal.
[^e646]: Iyengar GN. Robust Dynamic Programming. Mathematics of Operations Research. 2005;30(2):257–280. https://doi.org/10.1287/moor.1040.0129. [Canonical E646](../../../evidence/SOURCES.md#e646). Previously source-checked abstract-level methodological context.
[^e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Previously source-checked vendor engineering context, not a clinical standard.
[^e639]: Featonby M. Making retries safe with idempotent APIs. Amazon Builders' Library. https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/. [Canonical E639](../../../evidence/SOURCES.md#e639). Previously source-checked vendor engineering context.

The sources motivate mathematical or technical distinctions, not the artificial parameters, safety of any actual receiving operation or clinical efficacy. Independent appraisal remains pending.
