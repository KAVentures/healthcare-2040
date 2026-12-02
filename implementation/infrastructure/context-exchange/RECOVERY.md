# Recovery and unresolved-operation preservation

Research-only event replay. No real action, request, patient, system connection or authorization is modeled. Transport, receipt, application and actual care are distinct. A migration or outage cannot safely assume that an absent target record means that a source operation was never applied.

## Proposed state vocabulary

| State or evidence | Meaning in the toy history | Not established |
|---|---|---|
| approval | Declared independent actor approved exact operation and source revision within an abstract validity window | Real clinical or legal authority |
| attempt | Locally recorded attempt tied to exact approval | Delivery or application |
| transport | Source declares sent, failed or unknown | Receiving evidence |
| receipt | Separate declared receiver evidence | Applied change or care |
| application | Declared receiver reconciliation: applied, not-applied or unknown | Appropriate completed clinical service |
| correction | Source revision changed; prior approval invalidated | Correctness of actual clinical information |
| fallback | Declared start, completion or unavailability | Application of the original operation or recovered care |
| invalidate | Material-change block | Authorization to restart |

Each event has distinct observed and recorded time, declared evidence, exact operation and revision. Replay at a cutoff uses records known by that cutoff, even if an event happened earlier. A late application record can establish a historical declared application after invalidation; it cannot reauthorize action. Invalid or ambiguous transitions remain in a blocked trace. Structural invalidity rejects the input.

## Reconciliation rather than blind retry

The toy approval is exact to operation and revision, independently declared and time-limited. Each attempted operation consumes the approval. A second attempt needs a new key and review. A sent message, a failed transport indication, unknown receipt or a receiving message alone does not demonstrate nonapplication. The toy model permits a new attempted operation only after all previous operations have separately declared receiver reconciliation as not-applied. An applied operation cannot be repeated by this instance. This is a conservative toy rule, not a recommendation to delay real care or a substitute for clinical and operational judgment.

A revision change invalidates prior approvals but retains outstanding operations. Fallback completion does not close an unresolved operation. A receiver must be independently identified in reality; declared actor strings in this model are not authentication or actual reconciliation evidence. Real systems may have compensating actions, partial application, irreversible effects, multiple recipients, concurrent updates and other dependencies that need separate design and review.

## Replacement fidelity

The replay comparator checks preservation of the supplied roster and event history, plus derived states at selected cutoffs. The history must remain equal even when a missing or altered event leaves the final state unchanged. This helps expose deletion of evidence of past uncertainty. No hidden target state, omitted source operation, actual distributed ordering or external event is known to the prototype.

A local exit exercise must demonstrate:
- a complete inventory of outstanding operations from independent source and recipient evidence;
- confirmed actor ownership, ordinary fallback resources and authority;
- actual transfer, receipt, review, application and correction records;
- version-bound change control and clinical continuity;
- independent review of ambiguous or irreconcilable states before any actual operation is resumed.

No clinical action timing, actual retry policy, live control, guarantee of exactly-once processing or clinical completion follows from the prototype. The fixture's validity window is abstract. No real interruption of care for testing.

## References

[Version-specific standards orientation](SOURCE_CHECK.md), [existing closed-loop contracts](../../deployment/closed-loop-contracts/README.md), [operational recovery](../federated-context/OPERATIONAL_RECOVERY.md), [vendor portability](../portability/README.md). The event protocol is a local proposal rather than an implementation of any referenced standard.
