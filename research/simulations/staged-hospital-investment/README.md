# Staged hospital investment with irreversible early decisions and uncertain measurements

5 December 2026. Research contribution to #5, #6, #8, #13, #18 and #20. Extends [measurement before investment](../ed-measurement-sequencing/README.md) to a common early portfolio and later signal-dependent additions. Two-stage adjustable robust optimization is an established methodological framework for separating decisions before and after information is revealed.[^hc-e627] This study is a finite discrete simulation, not a replication of the cited linear-programming method or a mathematical novelty claim.

- [Pathway model and assumptions](MODEL.md)
- [Optimization and proof](DECISION.md)
- [Results and interpretation](RESULTS.md)
- [Predecessor cross-check and prefix-gate sensitivity](CROSSCHECK.md), [script](crosscheck.mjs) and [summary](crosscheck-summary.json)
- [Prospective evaluation protocol](PROTOCOL.md)
- [Clinical and equity safeguards](SAFEGUARDS.md)
- [Reproduction and data dictionary](REPRODUCE.md)
- [Model](model.mjs), [summary](summary.json), [policy results](policy-results.csv), and pathway tables for [1](pathway-delay-1.csv), [3](pathway-delay-3.csv), [7](pathway-delay-7.csv) and [14](pathway-delay-14.csv) days.

All parameters are invented. The model uses integer count and stock-exposure proxies, not actual hospital costs, waiting times, patient outcomes, clinical thresholds or staffing advice. No clinical deployment authorization.

## References

[^hc-e627]: Ben-Tal A, Goryashko A, Guslitzer E, Nemirovski A. Adjustable robust solutions of uncertain linear programs. Mathematical Programming. 2004;99:351–376. https://doi.org/10.1007/s10107-003-0454-y. [E627](../../../evidence/SOURCES.md#e627).
