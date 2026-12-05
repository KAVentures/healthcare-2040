# Unreliable receipts and verification-source independence

Project author: Koyar Afrasyab, M.D. AI-assisted research modeling and drafting.

**Research only.** This package extends [partial-outcome migration](../partial-outcome-migration/README.md) by isolating the evidence problem after an ambiguous or potentially false receipt: can a controller establish whether every required digital effect actually occurred, despite unreliable observation? It does not simulate an actual clinical procedure or the migration transitions themselves.

The finite model distinguishes truthful observations, one detectable erasure, one undetectable flipped reading, persistent source-level error, an independently truthful source, and mixed-source verification. It considers every nonempty support of three-bit actual states, every nonempty required-effect set, and seven verification budgets. A positive or negative classification is admissible only if every still-compatible actual state agrees; otherwise the status remains unresolved. The model assumes actual state remains fixed during observation.

Fault diagnosability and observation-based strategies supply mathematical background.[^e649][^e648] Historical clinical research on acknowledgement tools and US diagnostic-excellence guidance motivate distinguishing receipt, review, action and actual clinical completion.[^e650][^e651] No clinical effectiveness, deployment guarantee or measured failure prevalence follows.

- [Formal verification model and proofs](METHOD.md)
- [Executed results](RESULTS.md)
- [Clinical translation and acceptance catalogue](CLINICAL_TRANSLATION.md)
- [Prospective validation](PROTOCOL.md)
- [Reproduction and limitations](REPRODUCE.md)
- [Executable model](model.mjs) and [summary](summary.json)

The intended larger dynamic migration solver exceeded the authoring execution limit before committing any results; the smaller static verification study was implemented instead. It should not be presented as a completed dynamic false-receipt recovery experiment.

## References

[^e649]: Sampath M, Sengupta R, Lafortune S, Sinnamohideen K, Teneketzis D. Diagnosability of discrete-event systems. IEEE Transactions on Automatic Control. 1995;40(9):1555–1575. https://doi.org/10.1109/9.412626. [Canonical E649](../../../evidence/SOURCES.md#e649). Institutional abstract and publisher-indexed metadata checked 2026-12-05; direct IEEE page blocked; no full-text appraisal.
[^e650]: Dalal AK, Pesterev BM, Eibensteiner K, Newmark LP, Samal L, Rothschild JM. Linking acknowledgement to action: closing the loop on non-urgent, clinically significant test results in the electronic health record. J Am Med Inform Assoc. 2015;22(4):905–908. https://doi.org/10.1093/jamia/ocv007. [Canonical E650](../../../evidence/SOURCES.md#e650). PubMed record and abstract checked 2026-12-05; historical single-network study, no full-text appraisal or AI-effect estimate.
[^e651]: Centers for Disease Control and Prevention. Core Elements of Hospital Diagnostic Excellence (DxEx). https://www.cdc.gov/patient-safety/hcp/hospital-dx-excellence/. [Canonical E651](../../../evidence/SOURCES.md#e651). Official Patient, Family, and Caregiver Engagement; Actions B; and Measurement C sections checked 2026-12-05. US guidance, not a local legal standard.
[^e648]: Chatterjee K, Doyen L, Henzinger TA, Raskin JF. Algorithms for Omega-Regular Games with Imperfect Information. Logical Methods in Computer Science. 2007;3(3):4. https://doi.org/10.2168/LMCS-3(3:4)2007. [Canonical E648](../../../evidence/SOURCES.md#e648). Previously source-checked abstract-level methodological context.

Independent critical appraisal remains pending. The references motivate technical distinctions and clinical evaluation questions; they do not supply the parameters or validate the conclusions as clinical outcomes.
