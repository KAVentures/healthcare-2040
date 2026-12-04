# Robust linkage and evidence-error sensitivity for clinical recovery

4 December 2026. Research-only continuation of [joint linkage](../joint-linkage/README.md). The earlier solver treats every allowed edge and evidence label as correct under its premises. This package explicitly permits bounded missing edges, invalid confirmed links, incorrect affected-status assertions and incorrect recovery assertions. It separates actual latent recovery from recovery supported by a correct positive record and keeps omitted scope explicit.

Doidge and Harron discuss distinct downstream consequences of linkage error, including misclassification, selection and erroneous splitting or merging of entities.[^hc-e607] A corrigendum exists and is registered separately; its substantive correction has not been appraised here.[^hc-e608] Harron et al. describe complementary approaches to linkage quality assessment.[^hc-e605] This is a new deterministic sensitivity model, not a replication of either article.

- [Scope and estimands](ESTIMANDS.md)
- [Error budgets](BUDGETS.md)
- [Exact joint solver](METHODS.md)
- [Ratio and scope bounds](BOUNDS.md)
- [Proofs and independent enumeration](PROOFS.md)
- [Budget calibration and probability audit](CALIBRATION.md)
- [Calibrated confidence-bound interface](CALIBRATED_BOUNDS.md)
- [Feasibility and Pareto diagnostic](FRONTIER.md)
- [Implementation workflow](WORKFLOW.md)
- [Risk and access](ACCESS.md)
- [Prospective validation](PROTOCOL.md)
- [Decision gates](DECISION.md)
- [Field records](FIELDS.md)
- [Examples](EXAMPLES.md)
- [Audience guidance](AUDIENCES.md)
- [Results](RESULTS.md)
- [Verification](VERIFICATION.md)
- [Model](model.mjs) and [tests](test_model.mjs)

All inputs fictional, no patient records, actual clinical effect, clinical priority instruction or authorization. The latent-world results depend on externally justified error and scope bounds. They are not confidence intervals or verified real-world outcomes.

## References

[^hc-e605]: Harron K et al. A guide to evaluating linkage quality for the analysis of linked data. Int J Epidemiol. 2017;46(5):1699–1710. https://doi.org/10.1093/ije/dyx177 [E605](../../../../evidence/SOURCES.md#e605).

[^hc-e607]: Doidge JC, Harron KL. Reflections on modern methods: linkage error bias. Int J Epidemiol. 2019;48(6):2050–2060. https://doi.org/10.1093/ije/dyz203 ; https://pubmed.ncbi.nlm.nih.gov/31633184/ [E607](../../../../evidence/SOURCES.md#e607).

[^hc-e608]: Doidge JC, Harron KL. Corrigendum to: Reflections on modern methods: linkage error bias. Int J Epidemiol. 2020;49(2):709. https://doi.org/10.1093/ije/dyaa028 ; https://pubmed.ncbi.nlm.nih.gov/32091094/ [E608](../../../../evidence/SOURCES.md#e608).
