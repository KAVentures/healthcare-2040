# Multistratum robust projection of joint audit confidence regions

4 December 2026. Research-only continuation of [joint confidence regions](../joint-confidence-region/README.md) and [adaptive stratified audits](../adaptive-stratified-audit/README.md). Contributes to #18, #20, #25 and #7. The earlier exact construction enumerates candidate pairs. This extension handles multiple disjoint groups, nonnegative integer-weighted objectives, shared reference uncertainty budgets, and two distinct coverage regimes. Dynamic programming avoids enumerating the complete candidate Cartesian product for each projection. The mathematics is grounded in sequential finite-population confidence methods and stratified test-supermartingale methods.[^hc-e611][^hc-e614] It is a restricted binary-count implementation, not a replication or claim of novel statistical theory.

- [Estimands and assumptions](ESTIMANDS.md)
- [Likelihood and coverage proof](COVERAGE.md)
- [Reference uncertainty](REFERENCE.md)
- [Exact projection algorithm and complexity](ALGORITHM.md)
- [Implementation contracts and examples](CONTRACT.md)
- [Operational adoption protocol](PROTOCOL.md)
- [Safety, equity and clinical ownership](SAFETY.md)
- [Independent validation plan](VALIDATION.md)
- [Fast exact marginal projection](MARGINALS.md), [worked examples](WORKED-EXAMPLES.md), [marginal model](marginal-model.mjs) and [marginal summary](marginal-summary.json)
- [Results](RESULTS.md), [reproduction](REPRODUCE.md), [model](model.mjs) and [summary](summary.json)

The study uses fictional rosters and exact arithmetic, not clinical outcomes. No patient data, actual clinical gates, clinical-effect estimates or deployment authorization.

## References

[^hc-e611]: Waudby-Smith I, Ramdas A. Confidence sequences for sampling without replacement. Advances in Neural Information Processing Systems 33 (2020). https://arxiv.org/abs/2006.04347v4. [E611](../../../../evidence/SOURCES.md#e611).

[^hc-e614]: Spertus JV, Sridhar M, Stark PB. Sequential stratified inference for the mean. arXiv:2409.06680v5, revised 25 August 2026. https://arxiv.org/abs/2409.06680v5. [E614](../../../../evidence/SOURCES.md#e614).
