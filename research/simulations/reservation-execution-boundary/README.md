# Reservation, execution validity and two-period obligation recovery

**Status: synthetic finite mechanism research.** No real healthcare intervention, patient data, observed outcome, clinical authorization, safety threshold, or staffing recommendation.

This package extends [discordant outage signals and verified admission](../discordant-outage-signals/README.md) to two problems that a one-time admission check does not solve: capacity or authorization changes between verification and execution, and recovery of pending obligations without conflating performed work with independently confirmed completion.

The first experiment compares snapshot admission, static worst-capacity reservation, exact finite-support reservation, and renewed subset admission at execution. It proves an equality that limits the value of more complicated uncertainty representation for a fixed demand vector under separate componentwise universal capacity constraints. This is a useful negative result. The second experiment adds time and deadlines, allowing the second-period decision to adapt to observed capacity. It retains an information-relaxed upper bound, an explicit unresolved denominator and a separate confirmation mask.

- [Formal reservation model and proof](RESERVATION.md)
- [Two-period recovery model](RECOVERY.md)
- [Executed results](RESULTS.md)
- [Operational contract and review dossier](CONTRACT.md)
- [Prospective research protocol](PROTOCOL.md)
- [Three audience briefs](AUDIENCES.md)
- [Reproduction and limitations](REPRODUCE.md)
- [Reservation model](model.mjs) and [summary](summary.json)
- [Recovery model](recovery.mjs) and [summary](recovery-summary.json)

The methodology is related to robust optimization and finite two-stage recourse.[^hc-e578][^hc-e630] The project models and proofs are self-contained constructions, not claims of mathematical novelty or replications of those publications. The two experiments have different fixture grids and are not independent samples or clinical trials. Their operation counts describe computational work only.

## References

[^hc-e578]: Bertsimas D, Sim M. The Price of Robustness. Operations Research. 2004;52(1):35–53. https://doi.org/10.1287/opre.1030.0065. [Canonical E578](../../../evidence/SOURCES.md#e578). Publisher-indexed bibliographic record and abstract context rechecked 2026-12-05; independent critical appraisal pending.

[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [Canonical E630](../../../evidence/SOURCES.md#e630). Publisher-indexed bibliographic identity rechecked 2026-12-05; independent critical appraisal pending.

These references concern mathematical robust optimization, not clinical outcomes, actual staffing requirements, authorization, project parameter estimates, or an independent validation of these experiments.
