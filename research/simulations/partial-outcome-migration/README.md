# Migration with partial effects and ambiguous execution outcomes

Project author: Koyar Afrasyab, M.D. AI-assisted research modeling and drafting.

**Research only.** Extends [temporal migration](../temporal-migration/README.md) to interrupted operations that may apply only some of their intended changes and observations that do not reveal which changes occurred. Compare an absolute target-state command with an expected-state-guarded receiving architecture. The latter rejects a mismatched request without applying it, revealing that the expected state was wrong but not necessarily the actual state.

The literature on observation-based strategies motivates retaining the set of compatible hidden states.[^e648] The models are finite deterministic sure-winning games, not implementations of the cited probabilistic or omega-regular algorithms. All resource and coverage values are fictional. No actual patient information, clinical intervention, demonstrated clinical outcome or production guarantee.

- [Formal model and proof](METHOD.md)
- [Receiving-semantics comparison](GUARDED.md)
- [Executed results](RESULTS.md)
- [Operational dossier and acceptance scenarios](CONTRACT.md)
- [Prospective validation and audience material](PROTOCOL.md)
- [Reproduction and limitations](REPRODUCE.md)
- [Shared model](model.mjs), [absolute-command results](summary.json), [guarded-command results](guarded-summary.json)

Both calculations reuse the same 79,584 context bank. They are a matched architectural sensitivity analysis, not independent samples. A selected policy can use verification, reject a speculative command, or wait, but no modeled action is a clinical retry or rollback recommendation.

## References

[^e648]: Chatterjee K, Doyen L, Henzinger TA, Raskin JF. Algorithms for Omega-Regular Games with Imperfect Information. Logical Methods in Computer Science. 2007;3(3):4. https://doi.org/10.2168/LMCS-3(3:4)2007. [Canonical E648](../../../evidence/SOURCES.md#e648). Official journal bibliographic record and abstract and Berkeley technical report abstract checked 2026-12-05; no full-text or independent appraisal.
[^e646]: Iyengar GN. Robust Dynamic Programming. Mathematics of Operations Research. 2005;30(2):257–280. https://doi.org/10.1287/moor.1040.0129. [Canonical E646](../../../evidence/SOURCES.md#e646). Previously source-checked abstract-level methodological context.
[^e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Previously source-checked vendor engineering context, not a clinical standard.
[^e639]: Featonby M. Making retries safe with idempotent APIs. Amazon Builders' Library. https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/. [Canonical E639](../../../evidence/SOURCES.md#e639). Previously source-checked vendor engineering context.

The sources motivate mathematical or technical distinctions, not the artificial parameters, safety of any actual receiving operation or clinical efficacy. Independent appraisal remains pending.
