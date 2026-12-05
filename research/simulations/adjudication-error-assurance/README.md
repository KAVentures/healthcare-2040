# Outcome adjudication with fallible and incomplete reference reviews

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. **Research only.** Extends the [equity measurement specification](../../evidence-pilots/followup-delivery-economics/EQUITY_MEASUREMENT.md) and [unknown membership analysis](../unknown-membership-bounds/README.md) by removing the assumption that recorded binary outcome classifications are error-free. Two aggregate-only finite-cohort calculations derive exact lower and upper outcome counts consistent with declared reviewer-specific error caps, including missing ratings. Agreement is not itself a guarantee of accuracy.

The literature on diagnostic tests without error-free references illustrates the importance of explicit identification assumptions.[^e658][^e659] The project models a different problem: bounded classification errors in a fictional review cohort, without requiring conditional independence or equal error probabilities. STARD reporting guidance highlights imperfect reference results and indeterminate or missing classifications.[^e561] This is a methodological analogy, not a diagnostic accuracy study or a clinical AI validation.

- [Mathematical methods and proofs](METHOD.md)
- [Executed results](RESULTS.md)
- [Clinical evaluation and acceptance dossier](PROTOCOL.md)
- [Reproduction and limitations](REPRODUCE.md)
- [Paired ratings model](model.mjs) and [summary](summary.json)
- [Incomplete ratings model](missing-model.mjs) and [summary](missing-summary.json)

The error caps are stipulated absolute counts of incorrect recorded binary ratings. They are not estimated from agreement or disagreement, nor measured from actual care. The latent binary outcome must be meaningful for every eligible record. The calculations do not estimate reviewer sensitivity or specificity, adjudicate an individual, or establish clinical safety.

## References

[^e658]: Hui SL, Walter SD. Estimating the error rates of diagnostic tests. Biometrics. 1980;36(1):167–171. https://pubmed.ncbi.nlm.nih.gov/7370371/. [Canonical E658](../../../evidence/SOURCES.md#e658). PubMed record and abstract opened 2026-12-06; conditional-independence methodology, no full-text appraisal.
[^e659]: Toft N, Jørgensen E, Højsgaard S. Diagnosing diagnostic tests: evaluating the assumptions underlying the estimation of sensitivity and specificity in the absence of a gold standard. Prev Vet Med. 2005;68(1):19–33. https://doi.org/10.1016/j.prevetmed.2005.01.006. [Canonical E659](../../../evidence/SOURCES.md#e659). Publisher-indexed abstract and institutional record checked 2026-12-06; veterinary methodology, not a human clinical effect estimate.
[^e561]: Cohen JF, Korevaar DA, Altman DG et al. STARD 2015 guidelines for reporting diagnostic accuracy studies: explanation and elaboration. BMJ Open. 2016;6:e012799. https://doi.org/10.1136/bmjopen-2016-012799. [Canonical E561](../../../evidence/SOURCES.md#e561). Indexed publisher passages rechecked 2026-12-06 for imperfect references and missing/indeterminate results. Diagnostic-accuracy reporting guidance, not validation of this model.
[^e656]: Manski CF. Partial identification with missing data: concepts and findings. Int J Approx Reason. 2005;39(2–3):151–165. https://doi.org/10.1016/j.ijar.2004.10.006. [Canonical E656](../../../evidence/SOURCES.md#e656). Previously source-checked methodological context.

Independent critical appraisal remains pending. No source establishes the artificial error caps, actual reviewer reliability, clinical effect or permissible deployment scope.
