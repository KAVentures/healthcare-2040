# Regional outage recourse, public coordination information and shared readiness

**Status:** finite synthetic methods research, not a clinical deployment, staffing standard, clinical effect or procurement recommendation.

Extends [whole-network capacity](../network-capacity-hyperedges/README.md) to resource shocks and imperfect public outage information. The central decision is whether a common set of pre-prepared alternatives can support several regional services under an outage, without drawing on protected ordinary-care capacity or assuming knowledge of an unobserved state.

## Two complementary experiments

1. **Dominating common-mode outage:** three services, local ambiguous observations, two resource dimensions, four outage states, shared preparation, and a protected ordinary-service reserve. Compare nominal-only, outage-blind, coarse public signal and exact public signal. The experiment finds no robust value of more precise outage signals on this fixture: the combined outage dominates. This is a useful negative result.
2. **Non-dominating faults:** separate two incompatible resource-specific failures, compare exclusive and common-mode uncertainty sets, add overlapping observation cells and charge a fictional readiness and operational overhead for information. The positive result under exclusive faults is conditional on excluding the combined outage; adding that outage removes the gain in this specific construction.

- [Formal model and proofs](METHOD.md)
- [Executed results](RESULTS.md)
- [Non-dominating fault and public-signal methods](SIGNALS.md)
- [Robustness, information and feasibility interpretation](INTERPRETATION.md)
- [Proposed local protocol and field dossier](PROTOCOL.md)
- [Regional coordination and restoration](COORDINATION.md)
- [Review exercises for all three audiences](AUDIENCES.md)
- [Reproduction and limitations](REPRODUCE.md)
- [First experiment](model.mjs) · [summary](summary.json)
- [Second experiment](signal-experiment.mjs) · [summary](signal-summary.json)

These are project-specific finite formulations motivated by robust optimization, finite recourse and minimax regret.[^hc-e578][^hc-e630][^hc-e631] All resource units, costs, losses, eligibility and outage states are invented. The public signal is shared information, not necessarily a central clinical decision-maker; actual privacy and authorization must be assessed separately.

The studies are complementary mechanism checks, not independent samples or external replications. Neither establishes that an outage signal is worth buying, that particular staffing is adequate, or that AI improves clinical care.

## References

[^hc-e578]: Bertsimas D, Sim M. The Price of Robustness. Operations Research. 2004;52(1):35–53. https://doi.org/10.1287/opre.1030.0065. [Canonical E578](../../../evidence/SOURCES.md#e578). Primary publisher indexed bibliographic record checked 2026-12-05; methodology only, not a clinical effect.

[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [Canonical E630](../../../evidence/SOURCES.md#e630). Primary publisher indexed bibliographic record checked 2026-12-05; methodology only.

[^hc-e631]: Aissi H, Bazgan C, Vanderpooten D. Min–max and min–max regret versions of combinatorial optimization problems: A survey. European Journal of Operational Research. 2009;197(2):427–438. https://doi.org/10.1016/j.ejor.2008.09.012. [Canonical E631](../../../evidence/SOURCES.md#e631). Publisher indexed bibliographic record and abstract checked 2026-12-05; methodology only.

These are existing registered methodological references, not clinical evaluations, estimates of project inputs, or independent appraisal of the new algorithms.
