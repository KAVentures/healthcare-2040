# How to justify error bounds rather than guess them

Harron et al. describe reference-link assessment, comparisons of linked and unlinked records, and sensitivity analysis as complementary quality checks.[^hc-e605] Doidge and Harron distinguish effects of linkage error on analysis, including measurement and selection problems.[^hc-e607] Neither source supplies a transferable error budget for a new clinical workflow.

## Proposed local validation design

Freeze four distinct reference frames when feasible: independently enumerated true candidate pairs outside the proposed graph (or an independently justified broader pair frame), asserted confirmed links, determinate affected assertions, and positive recovery assertions. Define each error and the unit of sampling before seeing results. A sample of asserted positive links alone cannot quantify omitted true links. Pair-frame and obligation-frame sampling are not interchangeable. Distinct frame identifiers do not establish completeness.

The existing [exact audit module](../joint-linkage/AUDIT.md) supplies a one-sided finite-population upper count conditional on fixed frame, valid simple random sampling, and independently justified reference error budgets. If four separate valid upper bounds have error probabilities alpha_i, the event that all four budgets cover has probability at least 1−sum(alpha_i) by the union bound. Under the remaining deterministic model premises, a sensitivity interval using those four upper budgets then covers the target on that simultaneous event. The [calibration interface](CALIBRATED_BOUNDS.md) implements this arithmetic and budget composition. It does not implement actual sampling or establish a clinical confidence claim.

Do not estimate a budget and then treat it as deterministic without accounting for uncertainty. Do not select frames or alpha allocations after observing favorable results. If the omitted-edge frame is unavailable or unbounded, the candidate graph assumption cannot be certified from a convenient sample. Report uncertainty, review actual identity and clinical evidence, and retain unresolved cases.

A new identified clinical obligation requires appropriate clinical review immediately, regardless of research schedules.

## References

[^hc-e605]: Harron K et al. A guide to evaluating linkage quality for the analysis of linked data. Int J Epidemiol. 2017;46(5):1699–1710. https://doi.org/10.1093/ije/dyx177 [E605](../../../../evidence/SOURCES.md#e605).

[^hc-e607]: Doidge JC, Harron KL. Reflections on modern methods: linkage error bias. Int J Epidemiol. 2019;48(6):2050–2060. https://doi.org/10.1093/ije/dyz203 ; https://pubmed.ncbi.nlm.nih.gov/31633184/ [E607](../../../../evidence/SOURCES.md#e607).
