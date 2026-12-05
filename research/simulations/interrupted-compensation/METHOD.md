# Interrupted compensation: finite transition model

## Initial state and events

There are three abstract digital effects, numbered in topological order, with a chain, fork or join dependency layout. An active effect requires all its prerequisite effects to remain active. This is a declared model convention, not a universal rule for clinical pathways. Every initial mask is prerequisite-closed. Forward authority has already been withdrawn at the initial boundary, but some messages sent previously may remain in flight. Specifically every initially absent step whose immediate prerequisites are initially active has one pending forward message. No new forward dispatch is allowed.

The state includes current active mask, historical ever-performed mask, compensated mask, acknowledged compensation mask, sent compensation mask, controller-known snapshot, pending forward mask, cleanup closure flag, compensation authorization withdrawal flag, and diagnostic masks for late forward effects, broken dependency and stale compensation. Each step has bounded compensation attempts and an in-flight message or response state. An optional query obtains a perfect snapshot of active state at its transition. It can become stale afterward. The model omits actual wall-clock time, resource costs, concurrent new clinical intentions, independent failures of the receiver's authorization service and receipt storage.

A pending forward message can be delivered or dropped. A design with a forward gate rejects all such forward effects after withdrawal. Without a gate, delivery activates its bit even if prerequisites disappeared after it was sent; the model records a violation. This is an intentionally defective comparator.

A compensation dispatch requires a known reversible active target, remaining attempts, no in-flight response, and no known dependent whose selected evidence has not yet been obtained. Evidence can mean sent compensation or acknowledged compensation. Irreversible effects are never targeted. Compensation can be dropped, delivered or lose its response. A delivered compensation checks whether it already occurred; repeated delivery receives historical success without a new removal. Otherwise the receiver may optionally validate current authority, actual target presence and absence of active direct dependents. In a defective design, invalid dependency or authority conditions are recorded rather than prevented; compensation of an absent target is rejected even there.

Only the actual successful compensation transition removes a bit from active state and records it as compensated. Historical occurrence never disappears. No compensation reactivates an effect and no forward message targets an initially active effect. Consequently active and compensated masks remain disjoint and their union equals the historical mask.

## Compared designs

| Mode | Dispatch evidence / cleanup claim | Current compensation gate | Reject late forward effects | Current-state query / closure |
|---|---|---|---|---|
| SnapshotSent | Sent compensation | No | No | No |
| SnapshotReceipt | Acknowledged compensation | No | No | No |
| ReceiverGuard | Acknowledged compensation | Yes | No | No |
| WithdrawalGuard | Acknowledged compensation | Yes | Yes | No |
| Reconciled | Acknowledged compensation for dispatch | Yes | Yes | One query; actual-state closure |

The first four declare reversible cleanup complete when every reversible bit in the known snapshot has the selected evidence. SnapshotSent does not resend a step once marked sent, even if it is dropped. The other modes can retry when a response is not acknowledged and attempts remain. The Reconciled closure transition requires zero actual reversible residual, no pending forward message and no compensation request or response in flight. It directly consults latent actual state: this is an explicit strong oracle assumption. It need not require acknowledgement of every successful historical compensation. It does not imply independently confirmed care or resolution of irreversible effects.

## Properties and enumeration

False cleanup means a closed cleanup record with at least one active reversible effect. Broken dependency means at least one transition activated a step without its prerequisite or removed a prerequisite while a dependent remained. Stale compensation means a new removal after compensation authority was withdrawn. Late forward means a new forward effect after the initial withdrawal. Unconfirmed means a compensation occurred but was not acknowledged. Irreversible residual and open residual are diagnostic, not automatically safety violations.

For all configurations, breadth-first search enumerates the complete reachable graph under the finite event and attempt bounds. Signatures include all state variables. Each first predicate witness is replayed from the initial state. At every state the code checks acknowledgement soundness, irreversibility and historical conservation. At each edge it checks monotonic historical masks. Applicable guard, forward withdrawal and actual-state closure invariants are asserted.

Current compensation guarding alone cannot prevent an unguarded forward operation from arriving later and reintroducing a dependent without its prerequisite. Receipt-based snapshot cleanup can still be false if a late message created an effect outside the snapshot target. Rejecting new forward effects at their receiving boundary and verifying actual state are distinct capabilities. The Reconciled architecture assumes both and has no false-cleanup, broken-dependency, late-forward or stale-compensation witness in the bounded domain. It can still leave open residuals or unconfirmed removals.

The model assumes atomic per-step deduplication and mutation, exact current receiving checks and a sound reply. Actual external effects may not have such a contract. HTTP retry semantics and technical compensation guidance motivate explicitly verifying these boundaries, not inferring that clinical actions are repeatable or reversible.[^hc-e638][^hc-e644]

## References

[^hc-e638]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; June 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [canonical E638](../../../evidence/SOURCES.md#e638). HTTP semantics, not clinical execution safety.
[^hc-e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Solution and considerations rechecked 2026-12-05 for concurrent changes, application-specific compensation, recovery of interrupted compensations, and human intervention. Vendor guidance, not a clinical trial or independent appraisal.

Both sources are technical context. They supply no model parameters, clinical-effect estimate or authorization. Independent appraisal remains pending.
