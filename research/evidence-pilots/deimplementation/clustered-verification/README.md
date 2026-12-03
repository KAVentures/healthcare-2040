# Cluster-weighted safety and independent verification

4 December 2026. Research-only continuation of [comparative safety](../comparative-safety/README.md), with arbitrary within-cluster dependence, nonzero harms, unequal cluster sizes, partial identification of unknown and misclassified outcomes, and a distinct finite-population verification audit.

## Read and reproduce

- [Research question and estimands](ESTIMANDS.md)
- [Mathematical derivation](METHODS.md)
- [Paired design](PAIRED.md)
- [Independent verification](VERIFICATION_DESIGN.md)
- [Prospective protocol](PROTOCOL.md)
- [Field records and release gates](FIELD_RECORD.md)
- [Examples and limitations](EXAMPLES.md)
- [All three audience summaries](AUDIENCES.md)
- [Synthetic sensitivity results](RESULTS.md)
- [Source check and validation](SOURCE_CHECK.md)
- [Model](model.mjs), [test suite](test_model.mjs), [generator](generate.mjs)

Participant-average and cluster-average targets can differ when cluster size is informative.[^hc-e553] A weighted bounded-sum concentration inequality provides a deliberately conservative independent-cluster construction under specified conditions.[^hc-e552] Cluster trial reporting requires clarity about design, allocation and analysis levels.[^hc-e547] None of these sources establishes AI clinical effectiveness.

This package does not replace a clinical trial analysis, actual outcome ascertainment, local clinical review, privacy approval or staffed restoration. It contains no patient records. All numerical inputs are fictional; no real thresholds or empirical treatment effects are inferred.

## References

[^hc-e547]: Campbell MK, Piaggio G, Elbourne DR, Altman DG; CONSORT Group. CONSORT 2010 statement: extension to cluster randomised trials. BMJ. 2012;345:e5661. https://doi.org/10.1136/bmj.e5661 [E547](../../../../evidence/SOURCES.md#e547).

[^hc-e552]: Hoeffding W. Probability Inequalities for Sums of Bounded Random Variables. J Am Stat Assoc. 1963;58:13–30. https://doi.org/10.1080/01621459.1963.10500830 [E552](../../../../evidence/SOURCES.md#e552).

[^hc-e553]: Kahan BC et al. Estimands in cluster-randomized trials: choosing analyses that answer the right question. Int J Epidemiol. 2023;52(1):107–118. https://pubmed.ncbi.nlm.nih.gov/35834775/ [E553](../../../../evidence/SOURCES.md#e553).
