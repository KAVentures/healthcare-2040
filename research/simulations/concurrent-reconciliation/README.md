# Concurrent reconciliation, intent identity and external effect receipts

Project author: Koyar Afrasyab, M.D. AI-assisted research modeling and drafting.

**Status:** finite-state research on abstract digital effects, not a deployed workflow, distributed transaction implementation, clinical intervention, clinical safety proof, or evidence of improved patient outcomes.

Extends [uncertain completion and verification](../uncertain-completion-reconciliation/README.md) to two situations that a static verification snapshot cannot resolve: concurrent actors may act on the same obligation, and a crash can separate a performed side effect from its durable receipt.

The motivating distinction is between a digital request, an authorized intent, an actual effect, a receipt, and independently confirmed completed care. Historical ambulatory follow-up evidence provides clinical context for documentation uncertainty, not a measured frequency in this system.[^hc-e633] HTTP idempotency rules and engineering experience with durable intent identifiers motivate the technical comparisons.[^hc-e635][^hc-e636] Concurrency correctness is a distinct subject; this package checks particular safety properties in a finite abstraction, not general linearizability.[^hc-e637]

## Package

- [Two-actor state model and invariants](METHOD.md)
- [External effect/receipt crash windows](CRASH_WINDOWS.md)
- [Executed results](RESULTS.md)
- [Proposed operational dossier](CONTRACT.md)
- [Adversarial acceptance catalogue](ACCEPTANCE.md)
- [Prospective validation protocol](PROTOCOL.md)
- [Three audience briefs](AUDIENCES.md)
- [Reproduction and limitations](REPRODUCE.md)
- [Concurrent model](model.mjs) and [summary](summary.json)
- [Crash-window model](crash-windows.mjs) and [summary](crash-summary.json)

Both calculations enumerate entire reachable graphs of small bounded abstract systems, not random trajectories. Their state counts are not patient counts, probabilities, independent observations or actual incident rates. Strong architectures assume an effect-boundary gate or a genuinely atomic effect/receipt step. The models do not implement those assumptions for a real external service. No clinical action should be repeated, withheld or delayed solely on their basis.

## References

[^hc-e633]: Callen JL, Westbrook JI, Georgiou A, Li J. Failure to Follow-Up Test Results for Ambulatory Patients: A Systematic Review. J Gen Intern Med. 2012;27:1334–1348. https://doi.org/10.1007/s11606-011-1949-5. [Canonical E633](../../../evidence/SOURCES.md#e633). Historical ambulatory follow-up and documentation context; not a current rate or AI-effect estimate.
[^hc-e635]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; June 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [Canonical E635](../../../evidence/SOURCES.md#e635). Official standard text checked 2026-12-05; HTTP semantics only.
[^hc-e636]: Featonby M. Making retries safe with idempotent APIs. Amazon Builders' Library. https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/. [Canonical E636](../../../evidence/SOURCES.md#e636). Primary engineering article checked 2026-12-05; intent IDs, atomic mutation/recording, late requests and mismatched parameters; vendor experience, not clinical evidence.
[^hc-e637]: Herlihy M, Wing JM. Linearizability: A Correctness Condition for Concurrent Objects. ACM Trans Program Lang Syst. 1990;12(3):463–492. https://doi.org/10.1145/78969.78972. [DBLP metadata](https://dblp.org/rec/journals/toplas/HerlihyW90.html); [Canonical E637](../../../evidence/SOURCES.md#e637). Bibliographic record and indexed author-hosted abstract checked 2026-12-05; direct publisher page inaccessible; no full-paper appraisal.

Independent appraisal remains pending. None of these sources validates the fictional models, an actual clinical system, or any clinical safety threshold.
