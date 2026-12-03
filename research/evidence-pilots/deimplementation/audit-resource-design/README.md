# Audit resource design under uncertainty

4 December 2026. A research-only continuation of [nonzero verification errors and shared dependency](../audit-dependency/README.md), coordinated with the [multisource safety surveillance programme](../../multisource-safety-surveillance/README.md). The central question is how to allocate scarce independent clinical verification capacity before outcomes are observed.

This package adds a cost-constrained integer allocation model, minimum coverage requirements, a rectangular-uncertainty minimax variance objective, a held-out stress grid, finite-population variance validation and operational constraints. It does not claim that optimizing precision demonstrates clinical safety.

## Research outputs

- [Research question and estimands](ESTIMANDS.md)
- [Mathematical methods](METHODS.md)
- [Integer optimization and algorithm contract](ALGORITHM.md)
- [Uncertainty and held-out comparisons](ROBUSTNESS.md)
- [Resource and equity constraints](RESOURCES.md)
- [Unresolved independent adjudication](UNRESOLVED.md)
- [Prospective protocol](PROTOCOL.md)
- [Pilot workflow](PILOT.md)
- [Field records](FIELD_RECORD.md)
- [Worked examples](EXAMPLES.md)
- [Decision and release gates](DECISION.md)
- [Three audience briefs](AUDIENCES.md)
- [Reproducible results](RESULTS.md)
- [Source check and validation](SOURCE_CHECK.md)
- [Model](model.mjs), [tests](test_model.mjs), [generator](generate.mjs)

Constrained stratified sample allocation is a recognized survey methodology problem.[^hc-e569] The present discrete dynamic program is a separately derived prototype with a cost budget and fixed integer boxes, not an implementation of RNABOX. All populations, cost units, prior risks, stress settings and margins are invented. The variance objective presumes accurate complete verification. The existing hypergeometric envelope is a separate inferential tool for unresolved or nonzero audit results.[^hc-e560]

No real patient data, empirical clinical effect, safety approval, procurement recommendation, or independently appraised research is asserted.

## References

[^hc-e560]: Wang W. Exact Optimal Confidence Intervals for Hypergeometric Parameters. J Am Stat Assoc. 2015;110:1491–1499. https://doi.org/10.1080/01621459.2014.966191 [E560](../../../../evidence/SOURCES.md#e560).

[^hc-e569]: Wesołowski J, Wieczorkowski R, Wójciak W. Recursive Neyman algorithm for optimum sample allocation under box constraints on sample sizes in strata. Survey Methodology. 2024;50(2):487–511. Statistics Canada. https://www150.statcan.gc.ca/n1/pub/12-001-x/2024002/article/00003-eng.htm [E569](../../../../evidence/SOURCES.md#e569).
