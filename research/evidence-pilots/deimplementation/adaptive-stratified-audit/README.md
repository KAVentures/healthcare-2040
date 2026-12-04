# Adaptive stratified audit allocation under protected-group and total assurance gates

4 December 2026. Research-only continuation of [sequential audit boundaries](../sequential-audit-boundaries/README.md), [stratified audit capacity](../stratified-audit-capacity/README.md), and [multifile provenance](../multifile-provenance/README.md). Contributes to issues #18, #20, #25 and #7.

The next audit review may be allocated adaptively between strata, subject to finite capacity. We study simultaneous total and subgroup assurance under that design. Time-uniform confidence sets and sequential stratified inference are established research areas.[^hc-e611][^hc-e614] Our deliberately conservative prefix-union construction and exact small-population operating-characteristic evaluator are not implementations of the cited methods, nor claims of novelty or optimality.

- [Statistical model and proof](METHOD.md)
- [Resource allocation and policies](POLICIES.md)
- [Dynamic counting and validation](ALGORITHM.md)
- [Reference and scope uncertainty](UNCERTAINTY.md)
- [Results](RESULTS.md)
- [Prospective protocol](PROTOCOL.md)
- [Clinical and equity safeguards](SAFEGUARDS.md)
- [Audience guidance](AUDIENCES.md)
- [Reproducibility and data dictionary](REPRODUCE.md)
- [Model](model.mjs) and [summary](summary.json)

All inputs are invented and unweighted. No real clinical effects, patient data, clinical thresholds or deployment authorization.

## References

[^hc-e611]: Waudby-Smith I, Ramdas A. Confidence sequences for sampling without replacement. Advances in Neural Information Processing Systems 33 (2020). https://proceedings.neurips.cc/paper/2020/hash/e96c7de8f6390b1e6c71556e4e0a4959-Abstract.html ; https://arxiv.org/abs/2006.04347. [E611](../../../../evidence/SOURCES.md#e611).

[^hc-e614]: Spertus JV, Sridhar M, Stark PB. Sequential stratified inference for the mean. arXiv:2409.06680, initially posted 10 September 2024. https://arxiv.org/abs/2409.06680. [E614](../../../../evidence/SOURCES.md#e614).
