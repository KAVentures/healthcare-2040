# Discordant regional outage signals and verified admission

Research-only extension of [regional outage recourse](../regional-outage-recourse/README.md) and [whole-network capacity](../network-capacity-hyperedges/README.md). The earlier study assumed the public outage signal reached every site consistently. Here each service receives its own possibly incorrect signal before selecting a locally contingent prepared alternative. A second experiment studies a stronger information architecture: a shared admission mechanism with actual current capacity and eligibility information, which can accept all or a subset of proposed actions.

Both models use invented quantities. They do not measure clinical effectiveness, the reliability of a real monitoring system, financial return, staffing requirements or lawful scope of clinical practice.

- [Formal discordance model and exactness](METHOD.md)
- [Verified admission and stale-capacity sensitivity](ADMISSION.md)
- [Executed results](RESULTS.md)
- [Counterexamples and information boundary](COUNTEREXAMPLES.md)
- [Prospective protocol](PROTOCOL.md)
- [Implementation and recovery dossier](COORDINATION.md)
- [Three audience briefs](AUDIENCES.md)
- [Reproduction and limitations](REPRODUCE.md)
- [Discordance model](model.mjs) and [summary](summary.json)
- [Admission model](admission.mjs) and [summary](admission-summary.json)

The mathematical framework draws on robust uncertainty, finite recourse and minimax-regret methods.[^hc-e578][^hc-e630][^hc-e631] The new finite construction, equality argument and proposed governance design are project contributions, with no novelty or external validation claim.

## References

[^hc-e578]: Bertsimas D, Sim M. The Price of Robustness. Operations Research. 2004;52(1):35–53. https://doi.org/10.1287/opre.1030.0065. [Canonical E578](../../../evidence/SOURCES.md#e578).
[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [Canonical E630](../../../evidence/SOURCES.md#e630).
[^hc-e631]: Aissi H, Bazgan C, Vanderpooten D. Min–max and min–max regret versions of combinatorial optimization problems: A survey. European Journal of Operational Research. 2009;197(2):427–438. https://doi.org/10.1016/j.ejor.2008.09.012. [Canonical E631](../../../evidence/SOURCES.md#e631).

Publisher-indexed bibliographic records rechecked 2026-12-05; no independent critical appraisal. These are mathematical background, not clinical evidence or estimates of the fictional model parameters.
