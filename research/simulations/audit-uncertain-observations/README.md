# Random clinical outcome audits with incomplete and fallible observations

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. **Research only.** Extends [fallible adjudication](../adjudication-error-assurance/README.md) from complete cohort accounting to fixed-size probability sampling. It distinguishes uncertainty caused by selecting a sample from uncertainty about actual outcomes among sampled records. Two exact synthetic calculations address a single simple random sample and fixed strata with a shared error budget.

Selective availability of reference results can distort diagnostic evaluations.[^e660][^e561] Hypergeometric inference provides a finite-population sampling framework,[^e560] while partial identification motivates explicitly retaining compatible latent outcomes.[^e656] This work combines elementary tail inversion with bounded observation error; it makes no claim of novelty relative to statistical literature.

- [Mathematical methods, assumptions and proofs](METHOD.md)
- [Executed results](RESULTS.md)
- [Clinical audit protocol and operational checklist](PROTOCOL.md)
- [Reproduction and limitations](REPRODUCE.md)
- [Single-stratum experiment](model.mjs) and [summary](summary.json)
- [Shared-budget stratified experiment](stratified-model.mjs) and [summary](stratified-summary.json)

Both calculations use entirely fictional aggregate counts. No actual reviewer reliability, clinical effect, audit sample-size recommendation, deployment authorization or safety threshold is supplied.

## References

[^e560]: Wang W. Exact Optimal Confidence Intervals for Hypergeometric Parameters. J Am Stat Assoc. 2015;110(512):1491–1499. https://doi.org/10.1080/01621459.2014.966191. [Canonical E560](../../../evidence/SOURCES.md#e560). Author institutional repository abstract and bibliographic record checked 2026-12-06. Methodological context; the construction here is elementary two-tail inversion, not a replication of Wang's optimal procedures.
[^e660]: Begg CB, Greenes RA. Assessment of diagnostic tests when disease verification is subject to selection bias. Biometrics. 1983;39(1):207–215. https://doi.org/10.2307/2530820. [Canonical E660](../../../evidence/SOURCES.md#e660). PubMed-indexed abstract passage and institutional metadata checked 2026-12-06; direct PubMed open blocked. Diagnostic verification-selection methodology, not an AI trial.
[^e561]: Cohen JF, Korevaar DA, Altman DG et al. STARD 2015 guidelines for reporting diagnostic accuracy studies: explanation and elaboration. BMJ Open. 2016;6:e012799. https://doi.org/10.1136/bmjopen-2016-012799. [Canonical E561](../../../evidence/SOURCES.md#e561). Publisher and PMC-indexed passages on reference standards, variability and missing or indeterminate results checked 2026-12-06. Diagnostic-accuracy reporting guidance.
[^e656]: Manski CF. Partial identification with missing data: concepts and findings. Int J Approx Reason. 2005;39(2–3):151–165. https://doi.org/10.1016/j.ijar.2004.10.006. [Canonical E656](../../../evidence/SOURCES.md#e656). Previously source-checked methodological background.
[^e611]: Waudby-Smith I, Ramdas A. Confidence sequences for sampling without replacement. Advances in Neural Information Processing Systems 33 (2020). https://arxiv.org/abs/2006.04347. [Canonical E611](../../../evidence/SOURCES.md#e611). Previously source-checked sequential inference context, not implemented here.

Independent appraisal remains pending. None of these sources provides clinical parameters, deterministic reviewer error caps, healthcare AI effectiveness, or validation of the proposed application.
