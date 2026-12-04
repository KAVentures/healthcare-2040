# Budget-limited conservative projections for clinical audit confidence regions

4 December 2026. Research-only continuation of [multistratum robust projection](../multistratum-robust-projection/README.md), [joint confidence regions](../joint-confidence-region/README.md) and [adaptive stratified audit](../adaptive-stratified-audit/README.md). Contributes to #18, #20, #25 and #7.

Exact arithmetic is not enough if a calculation cannot finish within the available computing resources. We derive two methods that return a feasible lower witness and conservative upper bound on the maximum retained weighted count: quantized max-product convolution and interruptible branch-and-bound search. Confidence sequences and sequential stratified inference provide statistical context; branch-and-bound is established discrete optimization methodology.[^hc-e611][^hc-e614][^hc-e615] The algorithms here specialize the prior project model. They are not claims of mathematical novelty or clinical-effect evidence.

- [Formal specification](SPECIFICATION.md)
- [Rounded objective proof](ROUNDING.md)
- [Bounded search proof](SEARCH.md)
- [Decision and interruption semantics](DECISIONS.md)
- [Evaluation and computational limitations](RESULTS.md)
- [Prospective operational protocol](PROTOCOL.md)
- [Independent verification](VALIDATION.md)
- [Clinical and equity safeguards](SAFETY.md)
- [Audience guidance](AUDIENCES.md)
- [Reproducibility](REPRODUCE.md), [model](model.mjs), [summary](summary.json) and [paired comparison data](comparisons.csv).

All inputs are invented. The lower witness is a retained possible assignment, not a lower confidence bound on the true clinical count. The upper bound preserves the earlier confidence-region guarantee conditional on valid reference, frame and sampling assumptions. No actual medical threshold, patient data or clinical deployment authorization.

## References

[^hc-e611]: Waudby-Smith I, Ramdas A. Confidence sequences for sampling without replacement. Advances in Neural Information Processing Systems 33 (2020). https://proceedings.neurips.cc/paper/2020/hash/e96c7de8f6390b1e6c71556e4e0a4959-Abstract.html. [E611](../../../../evidence/SOURCES.md#e611).

[^hc-e614]: Spertus JV, Sridhar M, Stark PB. Sequential stratified inference for the mean. arXiv:2409.06680. https://arxiv.org/abs/2409.06680. [E614](../../../../evidence/SOURCES.md#e614).

[^hc-e615]: Lawler EL, Wood DE. Branch-and-Bound Methods: A Survey. Operations Research. 1966;14(4):699–719. https://doi.org/10.1287/opre.14.4.699. [E615](../../../../evidence/SOURCES.md#e615).
