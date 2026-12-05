# A second finite model: external effect versus durable receipt

## Problem

Even with a correct logical intent key, a receiver may fail between a side effect and durable recording. This model isolates that window with one actor, one abstract non-repeatable effect, one durable marker, and a bounded number of requests. The first experiment assumes atomic effect/key insertion; this one explicitly tests alternatives to that assumption.

State contains attempts, volatile phase (idle, request queued, reserved, effected), durable marker (absent, reserved, committed), actual effect count, pending reply, closure flag, escalation flag, and crash count. A crash in a reserved or effected phase discards the volatile phase while retaining marker and effect count. Request loss before processing and response loss after processing are distinct events. An actor may retry when no message or response is pending, unless closure or escalation has occurred. When attempts are exhausted, an unresolved record may be explicitly escalated.

| Design | Effect/receipt boundary |
|---|---|
| Prewrite success | Persist a reservation before effect; a later request seeing reservation alone reports success |
| Prewrite unknown | Same marker order, but a reservation alone returns uncertainty and escalates |
| Postwrite | Perform effect before persisting committed marker |
| Atomic | Commit abstract effect and committed marker together |
| Authoritative status | Separate effect and receipt, but a later request has a perfect effect-existence observation at its receiving boundary |

The last two are stronger architectural assumptions. The atomic mode has no modeled failure inside the joint transition. Authoritative status directly accesses the latent effect count; it is not implemented by a transport acknowledgement, a generic record lookup, an LLM inference or another copy of a status message. It does not establish that a real remote effect can be atomically observed before a concurrent retry. The second model has only one actor and no authorization changes.

## Counterexamples and proofs

Prewrite success can record reservation, crash before effect, retry, and report success solely from the reservation. That closes the record with zero actual effects. Prewrite unknown changes that response to uncertainty and retains explicit unresolved status, but can leave an unperformed obligation without automatic progress.

Postwrite can perform the effect, crash before recording its receipt, then retry with no durable marker. This creates a second effect. The durable marker's placement alone cannot solve both failure windows when the effect and marker do not commit together.

Atomic effect/receipt creates exactly one effect and marker in its only mutating transition. Any subsequent request finds the committed marker and returns without effect. Authoritative status obtains a perfect observation at the processing boundary, so an effect already performed is not repeated in this sequential abstraction. Neither guarantees acknowledgement or closure: an entire retry budget can be lost, and unresolved escalation can occur even after actual effect.

## Indistinguishability argument

Consider two possible histories that yield the same observation to a caller: a non-idempotent request was never applied, or it was applied and the response was lost. Suppose the caller cannot distinguish them and the receiver does not provide an effective deduplication contract. A deterministic decision to repeat the effect can duplicate it in the second history. A decision to claim success can falsely close the first history. Choosing neither leaves some obligation unresolved. A guarantee of both at-most-once effect and eventual confirmed completion cannot be derived from this observation alone. Additional reliable evidence, an effect-boundary atomic/idempotent contract, or an accountable reconciliation mechanism is required; eventual progress also needs liveness assumptions.

This is a small information argument, not a claim that every external healthcare workflow is impossible to automate. Clinical reassessment and medically indicated repeat care are different from accidental duplicate execution of a single immutable intent.

The RFC specifies conditions on retrying non-idempotent HTTP methods, while the engineering article describes an atomic recording/mutation boundary and intent identifiers.[^hc-e635][^hc-e636] These are technical context, not proof that physical care can be rolled back, deduplicated or observed atomically.

## Enumeration

Explore the full reachable finite state graph for five modes, three attempt limits, three crash limits, and both settings of request drop and response loss: 180 configurations. Store and replay one shortest witness of each reachable predicate. On 80 small configurations additionally enumerate all event traces without memoizing intermediate states; compare the resulting set of state signatures with the breadth-first reachable set. This checks traversal, not independent transition semantics. No external service or real infrastructure is contacted.

## References

[^hc-e633]: Callen JL, Westbrook JI, Georgiou A, Li J. Failure to Follow-Up Test Results for Ambulatory Patients: A Systematic Review. J Gen Intern Med. 2012;27:1334–1348. https://doi.org/10.1007/s11606-011-1949-5. [Canonical E633](../../../evidence/SOURCES.md#e633). Historical ambulatory follow-up and documentation context; not a current rate or AI-effect estimate.
[^hc-e635]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; June 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [Canonical E635](../../../evidence/SOURCES.md#e635). Official standard text checked 2026-12-05; HTTP semantics only.
[^hc-e636]: Featonby M. Making retries safe with idempotent APIs. Amazon Builders' Library. https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/. [Canonical E636](../../../evidence/SOURCES.md#e636). Primary engineering article checked 2026-12-05; intent IDs, atomic mutation/recording, late requests and mismatched parameters; vendor experience, not clinical evidence.
[^hc-e637]: Herlihy M, Wing JM. Linearizability: A Correctness Condition for Concurrent Objects. ACM Trans Program Lang Syst. 1990;12(3):463–492. https://doi.org/10.1145/78969.78972. [DBLP metadata](https://dblp.org/rec/journals/toplas/HerlihyW90.html); [Canonical E637](../../../evidence/SOURCES.md#e637). Bibliographic record and indexed author-hosted abstract checked 2026-12-05; direct publisher page inaccessible; no full-paper appraisal.

Independent appraisal remains pending. None of these sources validates the fictional models, an actual clinical system, or any clinical safety threshold.
