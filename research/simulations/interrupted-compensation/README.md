# Interrupted compensation and future-aware dependency safety

Project author: Koyar Afrasyab, M.D. AI-assisted research modeling and drafting.

**Research only.** This package extends [partial workflow recovery](../partial-workflow-recovery/README.md) to compensations that can be interrupted, lost, or overtaken by pending forward messages. It distinguishes historical effects, current active digital state, compensation receipts, withdrawal of authority, and independently confirmed care. No real patient records, clinical exposure, medical reversal or production safety guarantee.

Technical guidance describes compensation as application-specific work that can fail and must account for concurrent changes.[^hc-e644] The finite models below isolate particular mechanisms; they do not implement a real distributed transaction or a clinical protocol.

- [Bounded state model](METHOD.md)
- [Future-aware dependency theorem](FUTURE_KERNEL.md)
- [Executed results](RESULTS.md)
- [Proposed operational dossier and acceptance cases](CONTRACT.md)
- [Prospective validation](PROTOCOL.md)
- [Three audience briefs](AUDIENCES.md)
- [Reproduction and limitations](REPRODUCE.md)
- [State model](model.mjs) and [summary](summary.json)
- [Future kernel](future-kernel.mjs) and [summary](future-kernel-summary.json)

Both calculations are exhaustive over their stated finite domains. Counts are computational visits or configuration comparisons, not probabilities, patient counts, or observed incidents.

## References

[^hc-e638]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; June 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [canonical E638](../../../evidence/SOURCES.md#e638). HTTP semantics, not clinical execution safety.
[^hc-e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Solution and considerations rechecked 2026-12-05 for concurrent changes, application-specific compensation, recovery of interrupted compensations, and human intervention. Vendor guidance, not a clinical trial or independent appraisal.

Both sources are technical context. They supply no model parameters, clinical-effect estimate or authorization. Independent appraisal remains pending.
