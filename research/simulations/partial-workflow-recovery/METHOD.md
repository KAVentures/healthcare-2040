# Exact bounded exploration of dependent forward effects

## State and assumptions

There are three distinct non-repeatable digital effects with prerequisite masks. The three topologically ordered dependency layouts are chain (0→1→2), fork (0→1 and 0→2), and join (0 and 1→2). Each actual effect is represented by a bit. This is not a real treatment, test or order; a bit only records the abstract receiving mutation.

The state includes actual, acknowledged and sent masks; closure and cancellation bits; masks recording after-cancellation effects and prerequisite violations; and per-step attempts, message phase and status-query counts. A message phase is idle, queued, success response pending or rejection response pending. Initially all values are zero.

A send is enabled when the controller is open, forward authorization remains active, the step has no message in flight, its success is not acknowledged, its attempts are below the bound, and the controller's chosen evidence mask contains its prerequisites. Multiple steps may have messages in flight. The receiver either applies a new effect or returns an existing effect's success. Per-step deduplication and mutation are atomic by assumption. A receiver gate checks current authorization and actual prerequisite effects before any new effect. Deduplicated historical success can still be returned after cancellation; it does not create a new effect.

An acknowledged mask is sound in this abstraction: success replies come only from an actual effect, and optional status queries directly observe actual state. Replies can be lost. Requests can be lost before effect. Cancellation prevents new dispatch but cannot retract a pending request by itself. A separate closure action is enabled if the selected evidence mask contains all three steps and cancellation has not occurred. Optimistic closure based on sent messages may therefore be reachable even without effects. A closure does not erase the actual state or pending replies.

## Compared modes

| Mode | Dependency and closure evidence | Receiver gate | Authoritative status |
|---|---|---|---|
| Dispatch | Sent mask | No | No |
| Receipt | Acknowledged mask | No | No |
| ReceiptGate | Acknowledged mask | Yes | No |
| StatusGate | Acknowledged mask | Yes | Once per sent unacknowledged step |
| DispatchGate | Sent mask | Yes | No |

Status queries are modeled as truthful and current and do not consume time or shared capacity. This is a strong comparator, not evidence that a real status API has those properties. A gate is at the receiving transition, not an earlier local check. The model omits reauthorization, compensation, multiple effects per step, receipt expiry, stale status, independently changing external actors, physical outcomes and real-time scheduling. Compensation is studied separately with a fixed historical snapshot.

## Predicates

- False closure: closed aggregate record but actual mask is not all three steps.
- After cancellation: at least one new effect occurred after withdrawal.
- Broken prerequisite: at least one new effect occurred without all its prerequisites at that moment.
- Partial execution: a nonempty proper subset of effects exists.
- Unacknowledged: actual and acknowledged masks differ.
- Full but open: all effects exist but aggregate closure is absent.

The last three are diagnostic states, possibly transient, not automatically failures. Terminal means no further abstract transition is enabled, not confirmed clinical closure. The terminal graph summaries overlap: cancellation, partial execution and an unresolved acknowledgement can coexist.

## Enumeration and safety arguments

Breadth-first exploration inserts each state signature once and runs to exhaustion. The signature contains every variable consulted by the transition generator. Attempts and queries are bounded, sends and replies progress within each attempt, and cancellation and closure are monotone, so the reachable graph is finite. One shortest event-count witness per reachable predicate is retained and replayed. A small subgrid is cross-checked by nonmemoized trace enumeration using the same transition semantics; that checks traversal rather than independent semantics.

If closure relies on acknowledgement, the actual mask contains every acknowledged bit by construction. Thus closure implies all actual effects occurred. If dependency dispatch uses acknowledgement, each prerequisite has already occurred and remains present, so prerequisite violations cannot occur even without a receiver gate in this monotone forward-only model. A receiver gate separately rules out new effects after withdrawal and requires actual prerequisites. The dispatch-gate comparator demonstrates that correct receiving behavior does not repair optimistic aggregate closure.

No mode guarantees eventual closure. Even if all effects occur, a response can be lost, attempts exhausted, cancellation can prevent closure, or progress can stop at an unresolved status. Actual-effect status is not independently confirmed completed care. HTTP retry semantics motivate a careful effect boundary, not a clinical retry rule.[^hc-e638] A multi-step compensation architecture is application specific.[^hc-e643][^hc-e644]

## References

[^hc-e633]: Callen JL, Westbrook JI, Georgiou A, Li J. Failure to Follow-Up Test Results for Ambulatory Patients: A Systematic Review. J Gen Intern Med. 2012;27:1334–1348. https://doi.org/10.1007/s11606-011-1949-5. [Canonical E633](../../../evidence/SOURCES.md#e633). Historical ambulatory documentation context, not a current rate or AI intervention effect.
[^hc-e638]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [Canonical E638](../../../evidence/SOURCES.md#e638). HTTP semantics only.
[^hc-e643]: Garcia-Molina H, Salem K. Sagas. Proceedings of the 1987 ACM SIGMOD International Conference on Management of Data. 1987:249–259. https://doi.org/10.1145/38713.38742. [Canonical E643](../../../evidence/SOURCES.md#e643). Indexed publisher record and abstract checked 2026-12-05; direct DOI open failed; no full-text appraisal.
[^hc-e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. Updated 20 April 2026. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Primary HTML Solution and Problems and considerations checked 2026-12-05. Vendor engineering guidance, not a clinical standard.

Independent appraisal remains pending. The references supply technical or historical context, not clinical validation of these models or evidence that physical care can be reversed.
