# Joint confidence regions for adaptive clinical assurance audits

Research-only extension of [adaptive stratified audit allocation](../adaptive-stratified-audit/README.md) and [sequential boundaries](../sequential-audit-boundaries/README.md). Contributes to #18, #20, #25 and #7. The earlier adaptive study used a union bound across all within-group prefixes. Here we invert joint count-specific likelihood ratio processes to retain a two-dimensional confidence region, and compare it with the conservative prefix-bound baseline. The construction draws on established sequential inference principles, especially prior/posterior confidence sequences for sampling without replacement and union-of-intersections approaches to stratified inference.[^hc-e611][^hc-e614] It is not a novel statistical theorem claim, a replication of either publication, or a clinical effectiveness study.

- [Mathematical specification](METHOD.md)
- [Exact arithmetic and examples](ARITHMETIC.md)
- [Uncertain references](UNCERTAINTY.md)
- [Comparison design](DESIGN.md)
- [Results and verification](RESULTS.md)
- [Implementation and resource constraints](IMPLEMENTATION.md)
- [Independent evaluation and falsification](VALIDATION.md)
- [Safety and clinical ownership](SAFETY.md)
- [Three audience guidance](AUDIENCES.md)
- [Reproduction and data dictionary](REPRODUCE.md)
- [Model](model.mjs) and [compact summary](summary.json)

All inputs are fictional; generated output is available locally via the deterministic script, not committed as a large dataset.

## References

[^hc-e611]: Waudby-Smith I, Ramdas A. Confidence sequences for sampling without replacement. Advances in Neural Information Processing Systems 33 (2020). https://papers.nips.cc/paper_files/paper/2020/hash/e96c7de8f6390b1e6c71556e4e0a4959-Abstract.html ; https://arxiv.org/abs/2006.04347. [E611](../../../../evidence/SOURCES.md#e611).

[^hc-e614]: Spertus JV, Sridhar M, Stark PB. Sequential stratified inference for the mean. arXiv:2409.06680, initially posted 10 September 2024. https://arxiv.org/abs/2409.06680. [E614](../../../../evidence/SOURCES.md#e614).
