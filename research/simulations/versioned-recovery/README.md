# Versioned recovery, reauthorization and changing dependency contracts

Project author: Koyar Afrasyab, M.D. AI-assisted research modeling and drafting.

**Research only.** Extends [interrupted compensation](../interrupted-compensation/README.md) to reauthorization, identity across workflow generations, and changing dependency semantics. Two finite calculations separate receiver-level safeguards from migration of already active digital state. No clinical deployment, physical rollback, actual patient information or patient-outcome claim.

A current authorization flag, a version fence, a durable semantic operation identity, a current dependency check, and an independently supported completion record serve different purposes. Technical retry and compensation sources motivate separating these concepts.[^hc-e638][^hc-e639][^hc-e644]

- [Bounded state model](METHOD.md)
- [Contract migration theorem](MIGRATION.md)
- [Executed results](RESULTS.md)
- [Implementation and acceptance dossier](CONTRACT.md)
- [Prospective validation](PROTOCOL.md)
- [Three audience briefs](AUDIENCES.md)
- [Reproduction and limitations](REPRODUCE.md)
- [State model](model.mjs) and [summary](summary.json)
- [Migration model](migration.mjs) and [summary](migration-summary.json)

The first calculation explores state graphs to exhaustion under bounded events. The second exhaustively checks four-vertex DAG pairs and admissible masks. Neither count represents independent patient observations.

## References

[^hc-e638]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; June 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [canonical E638](../../../evidence/SOURCES.md#e638). Previously source-checked HTTP retry semantics; not clinical execution safety.
[^hc-e639]: Featonby M. Making retries safe with idempotent APIs. Amazon Builders' Library. https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/. [Canonical E639](../../../evidence/SOURCES.md#e639). Previously source-checked engineering discussion of semantic intent identity, late requests, and mismatched parameters; vendor experience.
[^hc-e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Previously source-checked application-specific compensation and concurrent-change guidance; not a clinical standard.

These are existing registered technical sources. Their retrieval and appraisal limits remain as documented in the canonical register. No new full-text or independent appraisal is claimed for this session. They do not supply model parameters or clinical effects.
