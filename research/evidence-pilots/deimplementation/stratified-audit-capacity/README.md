# Stratified audit capacity and simultaneous assurance

4 December 2026. Research-only continuation of [multifile identity](../multifile-provenance/README.md) and [robust linkage](../robust-linkage/README.md). Addresses issues #18, #20, #25 and #7. The question is whether a fixed independent-review capacity can support separate safety and access gates across strata, rather than only a reassuring aggregate.

A finite population confidence sequence for sampling without replacement is an established statistical approach to repeated observations.[^hc-e611] Here we implement a simpler exact fixed-look construction and conservative prespecified error spending; we do not implement or claim superiority to that paper's method.

## Outputs

- [Formal specification](METHOD.md): exact upper bounds, missing outcomes, reference uncertainty, incomplete frames and simultaneous claims.
- [Capacity allocation](CAPACITY.md): two distinct planning objectives, operational constraints and synthetic scenarios.
- [Prospective protocol](PROTOCOL.md): sample design, multiple looks, stop conditions, and independent validation.
- [Operational guidance](OPERATIONS.md): clinical ownership, equity, patient communication and review costs.
- [Results](RESULTS.md), [reproduction](REPRODUCE.md), [model](model.mjs) and [scenario output](scenarios.csv).

No patient records, clinical outcome estimates, real staffing forecasts, clinical authorization, or novelty claim. All numerical inputs are invented.

## References

[^hc-e611]: Waudby-Smith I, Ramdas A. Confidence sequences for sampling without replacement. Advances in Neural Information Processing Systems 33 (2020). https://proceedings.neurips.cc/paper/2020/hash/e96c7de8f6390b1e6c71556e4e0a4959-Abstract.html ; https://arxiv.org/abs/2006.04347. [E611](../../../../evidence/SOURCES.md#e611).
