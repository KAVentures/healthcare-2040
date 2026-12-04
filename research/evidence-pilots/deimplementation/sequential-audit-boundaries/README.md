# Exact sequential audit boundaries under constrained review capacity

4 December 2026. Research-only continuation of [stratified audit capacity](../stratified-audit-capacity/README.md), [multifile provenance](../multifile-provenance/README.md), and [robust linkage](../robust-linkage/README.md).

A team may need to decide whether there is sufficient evidence before all scheduled reviews are finished. A single nominal fixed-time confidence procedure cannot generally be reused at arbitrary times without adjusting for repeated looks. Confidence sequences for sampling without replacement are an established methodological response.[^hc-e611] This study derives and tests a distinct finite binary-population boundary construction for a prespecified one-sided count gate. It compares exact cumulative error spending, Bonferroni fixed-look spending and an intentionally invalid repeated-nominal baseline. No clinical deployment is authorized.

- [Formal estimands and derivation](METHOD.md)
- [Design choices and limitations](DESIGN.md)
- [Reference and scope uncertainty](REFERENCE.md)
- [Operating protocol](PROTOCOL.md)
- [Interpretation and results](RESULTS.md)
- [Clinical and equity safeguards](SAFEGUARDS.md)
- [Three audience guidance](AUDIENCES.md)
- [Reproducibility and data dictionary](REPRODUCE.md)
- [Executable model](model.mjs), [summary](summary.json), [boundary schedules](data/boundaries.csv)

All inputs are invented. The row-level outputs are operating characteristics of model designs, not patient-level data, observed effects, or forecasts.

## References

[^hc-e611]: Waudby-Smith I, Ramdas A. Confidence sequences for sampling without replacement. Advances in Neural Information Processing Systems 33 (2020). https://proceedings.neurips.cc/paper/2020/hash/e96c7de8f6390b1e6c71556e4e0a4959-Abstract.html ; https://arxiv.org/abs/2006.04347. [E611](../../../../evidence/SOURCES.md#e611).
