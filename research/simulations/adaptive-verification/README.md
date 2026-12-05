# Adaptive hospital measurement verification under uncertainty

5 December 2026 · Research only · Continuation of [staged investment](../staged-hospital-investment/README.md), [measurement failure](../staged-measurement-failure/README.md), [redundant measurement](../redundant-measurement/README.md) and [action-dependent observations](../endogenous-hospital-observations/README.md).

The question is not simply whether to purchase another measurement. It is whether to act now, wait without purchasing information, or obtain a second observation whose cost and activation delay apply only if requested. This research adds an exact contingent decision tree, a deliberately optimistic independent-reference model, shared outages, and a stress audit in which a previously plausible backup becomes unreliable.

The two calculations each recompute the same 62,208 fictional pathway simulations. The first contains 11,520 architecture-design rows; the second contains 11,520 fault-expansion rows. Repeated scenarios and arithmetic operations are not independent patients, independent experiments, clinical effects or empirical costs.

- [Formal model and exactness proofs](DECISION.md)
- [Executed adaptive-acquisition results](RESULTS.md)
- [Expanded-fault audit](STRESS.md)
- [Operational and comparative evaluation protocol](PROTOCOL.md)
- [Data dictionary and reproduction](REPRODUCE.md)
- [Companion briefs for three audiences](AUDIENCES.md)
- [Main calculation](model.mjs), [shared primitives](core.mjs), [summary](summary.json), [observation trees](observation-trees.json)
- [Stress calculation](stress.mjs), [stress summary](stress-summary.json), [expanded observation trees](stress-trees.json)

Main policy tables: [1](policy-delay-1.csv), [3](policy-delay-3.csv), [7](policy-delay-7.csv), [14](policy-delay-14.csv) days. Stress tables: [1](stress-delay-1.csv), [3](stress-delay-3.csv), [7](stress-delay-7.csv), [14](stress-delay-14.csv) days.

## Main conclusions

Adaptive verification strictly improved primary worst-case regret over both fixed alternatives in 100 of the 11,520 matched rows. It improved over the no-verification strategy in 1,404 rows. Shared failures removed this improvement in the stipulated shared-failure regimes. In the stress audit, all 11,520 frozen-plus-fallback policies satisfied the modeled gates, but 1,924 had strictly worse regret than a reoptimized policy. Even allowing terminal decisions to be repaired without changing early commitments or verification modes left 1,584 rows strictly suboptimal.

These are results of the stated fictional scenario bank, not estimates of clinical or economic benefit. No procurement authority, clinical thresholds, staffing guidance, or recommendation to delay urgent care is implied. Local calibration and independent validation remain outstanding.

## Methodological lineage

The inherited two-stage robust investment work uses existing methodological references on adjustable and decision-dependent robust optimization.[^hc-e627][^hc-e628] The present finite decision-tree proof is self-contained and does not claim to replicate or extend either paper as an academic result. The source records are inherited; no new primary-source appraisal was conducted in this session.

## References

[^hc-e627]: Ben-Tal A, Goryashko A, Guslitzer E, Nemirovski A. Adjustable robust solutions of uncertain linear programs. Mathematical Programming. 2004;99:351–376. https://doi.org/10.1007/s10107-003-0454-y. [E627](../../../evidence/SOURCES.md#e627).

[^hc-e628]: Vayanos P, Georghiou A, Yu H. Robust Optimization with Decision-Dependent Information Discovery. Management Science. 2026;72(2):1509–1528. https://doi.org/10.1287/mnsc.2021.00160. [E628](../../../evidence/SOURCES.md#e628).
