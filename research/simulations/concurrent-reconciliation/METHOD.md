# Exact bounded exploration of two-actor reconciliation

## State and transition semantics

There is one synthetic non-repeatable digital intent and two actors. Both may act on behalf of the same original obligation; neither actor represents a named clinician or real patient. An effect is counted when the receiving service mutates its abstract effect counter. It does not represent a medical procedure, a test order, or an independently confirmed clinical outcome.

The complete state contains:

- coordinator epoch (bounded integer), current owner or none, cancellation flag, and closure flag;
- number of actual abstract effects, whether any effect occurred after cancellation, and whether an effect occurred without the current lease;
- durable effect-key bitset and a one-time receipt-forgetting flag;
- each actor's local token, attempt count, pending message token, and pending reply status.

The initial epoch is zero, no owner or closure exists, and all counters and local fields are zero. A claim allocates the next epoch to an actor and records it as the current owner. Expiry clears the owner but deliberately leaves the old token and any pending message. In the snapshot modes, observation of an open record gives a local token without an exclusive claim. Cancellation is a permanent modeled authorization change; an already issued message may still be delivered. A local token is not itself a guarantee of current authorization.

An actor may dispatch at most one or two messages over the entire trace, with at most one in flight or pending response per actor. Delivery, loss before effect, loss after response creation, receipt, cancellation, expiry, claim and permitted forgetting are separate events. Epoch budget is one or two. Actors do not reclaim after already obtaining a token. The abstraction does not model real time, clock skew, lease renewal, network partitions with independent coordinators, reauthorization, identity collision, parameter mismatch or arbitrary actor populations.

## Receiving boundary

The optional receiver gate tests cancellation and current ownership/epoch at the instant of modeled delivery. If invalid, it generates a rejection without a new effect. If a valid request has an already recorded deduplication key, it may return a success receipt without another effect. Otherwise it increments the effect counter and stores any selected key in the same abstract transition. This last operation is an explicit atomicity assumption, not a property of a real remote clinical effect.

A stable key identifies the one underlying intent across workers, attempts and epochs. An epoch-scoped key distinguishes each grant; the same intent can therefore have multiple keys. A ledger-only mode suppresses a new effect when the central closure flag is already set; this does not protect the interval before the success receipt closes the ledger. A volatile-key mode allows a recorded key to be forgotten once, even though a retry can still occur.

Receiving a success reply closes the record in all but the optimistic mode, which closes at dispatch. In the optimistic mode, dispatch itself can create a false-closure state before any effect; a dropped request can leave that state unresolved physically. The model's closure concerns a digital effect, not clinical completion.

## Compared designs

| Design | Claim | Receiver checks current authorization/epoch | Duplicate guard | Closure |
|---|---|---|---|---|
| Snapshot | None | No | None | Success receipt |
| Optimistic dispatch | None | No | None | Dispatch |
| Lease only | Yes | No | None | Success receipt |
| Ledger only | Yes | No | Closed record | Success receipt |
| Fence only | Yes | Yes | None | Success receipt |
| Fence + epoch key | Yes | Yes | Per epoch | Success receipt |
| Stable key only | Yes | No | Stable intent | Success receipt |
| Fence + stable key | Yes | Yes | Stable intent | Success receipt |
| Fence + expiring key | Yes | Yes | Stable intent, may forget | Success receipt |

Fencing in this toy system means checking the current token at the actual receiving-effect transition. Merely attaching a token to a request does not implement that property. The receiver is assumed able to know the current coordinator state exactly. The real feasibility of that assumption requires a separate implementation and fault analysis.

## Safety predicates

- Duplicate: more than one abstract effect for the same non-repeatable intent.
- Stale: at least one new effect occurred after modeled cancellation.
- Unowned: in a lease design, at least one new effect occurred without the current owner/epoch at delivery.
- False closure: the local record is closed while no effect has occurred.
- Unconfirmed: at least one effect occurred while the local record is not closed.

Unconfirmed is not necessarily a failure or a violation: a reply may still be pending. At a cutoff or after exhausted attempts it requires an explicit unresolved status. Cancellation is not evidence that an earlier valid effect did not happen.

## Exhaustive algorithm

Breadth-first search starts at the initial state, enumerates every enabled event, and inserts each unique resulting state into the frontier. The state signature includes all variables used by the transition generator and predicates. A repeated signature has identical permitted future transitions in the declared abstraction. The graph is finite because grants, attempts, cancellation, forgetting, and per-attempt message progression are bounded. The queue runs to exhaustion, not a chosen depth limit. The stored first witness for a predicate is a shortest event-count trace under the declared transition order. Each witness is replayed from the initial state.

The 144 systems combine nine designs, two attempt limits, two epoch limits, presence or absence of reply loss, and presence or absence of cancellation. Lease expiry and before-effect request drop are always enabled when applicable. Some factors do not affect particular designs. Repeated counts across configurations do not create independent evidence.

## Invariants and their limits

With the receiver gate, no new effect can occur after cancellation or without a matching current owner/epoch because the only effect-producing transition checks both. With stable durable deduplication and no forgetting, the first effect atomically sets the single intent bit; later deliveries with that bit return without incrementing. Thus at most one effect is reachable. A success reply is emitted only after an effect or when a previously effected key/record exists, so receipt-based closure cannot occur without an effect in the declared model. These inductive arguments agree with the checked graph.

Fence plus stable durable key therefore satisfies the three specified safety properties and the ownership property in this abstraction. Fence-only lacks the duplicate invariant; per-epoch identity loses it at transfer; stable key without the receiver gate lacks current authorization. Forgetting the key reopens a duplicate path. None proves eventual success. Requests can be dropped, replies lost, authorization cancelled, or bounded attempts exhausted.

These are restricted properties, not a proof of linearizability of arbitrary objects or of a real service.[^hc-e640] The HTTP retry guidance concerns intended HTTP effects, not clinical actions.[^hc-e638] The engineering article motivates the atomic key/effect assumption and explicit identity contract, which a remote or physical effect may not support.[^hc-e639]

## References

[^hc-e633]: Callen JL, Westbrook JI, Georgiou A, Li J. Failure to Follow-Up Test Results for Ambulatory Patients: A Systematic Review. J Gen Intern Med. 2012;27:1334–1348. https://doi.org/10.1007/s11606-011-1949-5. [Canonical E633](../../../evidence/SOURCES.md#e633). Historical ambulatory follow-up and documentation context; not a current rate or AI-effect estimate.
[^hc-e638]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; June 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [Canonical E638](../../../evidence/SOURCES.md#e638). Official standard text checked 2026-12-05; HTTP semantics only.
[^hc-e639]: Featonby M. Making retries safe with idempotent APIs. Amazon Builders' Library. https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/. [Canonical E639](../../../evidence/SOURCES.md#e639). Primary engineering article checked 2026-12-05; intent IDs, atomic mutation/recording, late requests and mismatched parameters; vendor experience, not clinical evidence.
[^hc-e640]: Herlihy M, Wing JM. Linearizability: A Correctness Condition for Concurrent Objects. ACM Trans Program Lang Syst. 1990;12(3):463–492. https://doi.org/10.1145/78969.78972. [DBLP metadata](https://dblp.org/rec/journals/toplas/HerlihyW90.html); [Canonical E640](../../../evidence/SOURCES.md#e640). Bibliographic record and indexed author-hosted abstract checked 2026-12-05; direct publisher page inaccessible; no full-paper appraisal.

Independent appraisal remains pending. None of these sources validates the fictional models, an actual clinical system, or any clinical safety threshold.
