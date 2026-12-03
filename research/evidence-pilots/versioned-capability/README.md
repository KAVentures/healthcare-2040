# Versioned capability and clinical evidence pilot

Research package, 3 December 2026. Refs HC2040-01, HC2040-02, HC2040-10, HC2040-18 and HC2040-24. Not a current model leaderboard, systematic review, independent appraisal or clinical release decision.

Three distinct evidence families are intentionally not pooled:

- [E001 extraction and interpretation](E001.md) · [machine-readable record](E001.json): version-specific medical benchmark and clinician-query response ratings; includes refusal accounting and the existing critique/reply E214/E215.
- [E002](E002.md): randomized clinician collaboration on diagnostic vignettes, not patient care.
- [MASAI](MASAI.md): staged reports from a single screening trial, including the later interval-cancer primary endpoint and earlier workload and detection measures.

[Search and inclusion record](SEARCH.md) · [Prospective longitudinal protocol](PROTOCOL.md) · [Arithmetic and software model](MODEL.md) · [Extraction dictionary](DICTIONARY.md).

A system that answers more questions may also produce more errors; a selective system can improve conditional accuracy while serving fewer eligible requests. Independent assessment of appropriate deferral, actual escalation, complete care, harm and ordinary alternatives is required. The model's logical score bounds are not clinical effects or confidence intervals.

The pure model and regression bodies passed 76,082 adapted assertions in isolated JavaScript (4,050 bounded-score configurations, 3,276 binary-cohort configurations and 3,310 paired-marginal configurations). Native Node/CI was not awaited. No real patient data, actual deployment authority, model ranking across changing configurations, or independent reviewer sign-off. The accompanying source identities and access limitations are recorded explicitly.

## References

[Existing capability review](../../evidence-reviews/2026-capability-and-safety.md), [safety-capability frontier](../../../implementation/safety-frontier/README.md), [whole-roster ascertainment](../../../implementation/deployment/closed-loop-contracts/ASCERTAINMENT.md). Primary references in the individual extraction documents.
