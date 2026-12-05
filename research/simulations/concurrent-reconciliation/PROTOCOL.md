# Prospective evaluation of concurrent reconciliation and effect uncertainty

Status: unapproved, unregistered proposal. No patient enrollment or real intervention.

## Questions

1. Can a candidate coordination architecture demonstrate at-most-once execution of a specified non-repeatable digital intent under concurrent actors, lost responses and ownership transfer?
2. Can it prevent a new digital effect after authorization is no longer valid at the receiving boundary?
3. Can it distinguish reservation, digital effect receipt and independently confirmed care?
4. Which unresolved obligations remain after ambiguous responses, crash recovery, retention expiry and unavailable authoritative sources?
5. Does any operational gain translate into actual completed care, fewer delays or less unintended repeat work, without displacing ordinary care?

The historical ambulatory follow-up review is contextual evidence of follow-up and ascertainment challenges, not evidence that the proposed architecture improves clinical outcomes.[^hc-e633] The technical sources inform retry and concurrency semantics, not clinical efficacy.[^hc-e638][^hc-e639][^hc-e640]

## Unit and comparisons

Specify the semantic operation and receiving boundary before testing. Define a stable eligible original obligation roster, each authorized intent and independently identifiable digital effect. Retain both intent-level and obligation-level denominators. One obligation can legitimately require multiple distinct intents; multiple records can refer to the same effect. A clinically appropriate repeated action must not be categorized as an accidental duplicate solely from similar payload.

Compare existing conventional coordination, candidate receipt-based reconciliation, and independently verified effect-boundary mechanisms. Unsafe comparators belong exclusively in synthetic or offline replay, not an exposed clinical arm. Include non-AI improvements and conventional escalation.

## Staging

1. Inventory actual APIs, ownership, authorization, retention and effect/receipt capabilities.
2. Execute synthetic fault injection using test effects and separate environments.
3. Independently validate record identity, provenance, time alignment, effect semantics, cancellation and receipt truth.
4. Conduct retrospective time-pinned replay and version-pinned prospective silent evaluation with no future-information leakage.
5. Seek independent clinical, security, privacy, legal, workforce, procurement, ethics and statistical review. Only separately authorized clinical evaluation may modify actual workflows.

## Outcomes

Technical outcomes: unintended duplicate digital effects per immutable intent; effect after verified authorization withdrawal; closure without independently verified effect; effect without verified receipt at cutoff; unresolved and escalated obligations; mismatch and false-deduplication outcomes. Report denominators, failures to ascertain truth, retry horizon, capacity and staff time. A transient pending response is not an incident unless the defined cutoff and operational consequence are specified.

Clinical outcomes must be separately defined and independently observed: completed necessary care, clinically appropriate repeated care, unintended repeat work, unresolved or delayed needs, harms, patient experience, ordinary-service displacement and relevant subgroup outcomes. Do not use the bounded state count as an event frequency or effect size.

## Analysis and decision

Prespecify estimands, episode inclusion and time windows. Account for dependence among actors, services, patients and faults. Report absolute counts, uncertainty and reasons for missingness. Distinguish actual nonexecution from inability to confirm execution; preserve all eligible obligations, including cancellation and correction. Report negative findings and unsupported receiver assumptions.

No sample size, acceptable clinical failure rate, automatic retry rule or retention duration is prescribed. These require local evidence, qualified review and appropriate oversight. The modeled safety conditions alone do not authorize any care decision.

## References

[^hc-e633]: Callen JL, Westbrook JI, Georgiou A, Li J. Failure to Follow-Up Test Results for Ambulatory Patients: A Systematic Review. J Gen Intern Med. 2012;27:1334–1348. https://doi.org/10.1007/s11606-011-1949-5. [Canonical E633](../../../evidence/SOURCES.md#e633). Historical ambulatory follow-up and documentation context; not a current rate or AI-effect estimate.
[^hc-e638]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; June 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [Canonical E638](../../../evidence/SOURCES.md#e638). Official standard text checked 2026-12-05; HTTP semantics only.
[^hc-e639]: Featonby M. Making retries safe with idempotent APIs. Amazon Builders' Library. https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/. [Canonical E639](../../../evidence/SOURCES.md#e639). Primary engineering article checked 2026-12-05; intent IDs, atomic mutation/recording, late requests and mismatched parameters; vendor experience, not clinical evidence.
[^hc-e640]: Herlihy M, Wing JM. Linearizability: A Correctness Condition for Concurrent Objects. ACM Trans Program Lang Syst. 1990;12(3):463–492. https://doi.org/10.1145/78969.78972. [DBLP metadata](https://dblp.org/rec/journals/toplas/HerlihyW90.html); [Canonical E640](../../../evidence/SOURCES.md#e640). Bibliographic record and indexed author-hosted abstract checked 2026-12-05; direct publisher page inaccessible; no full-paper appraisal.

Independent appraisal remains pending. None of these sources validates the fictional models, an actual clinical system, or any clinical safety threshold.
