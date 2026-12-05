# Temporal migration: disruption information and interrupted transitions

Project author: Koyar Afrasyab, M.D. AI-assisted research modeling and drafting.

**Research only.** Extends [executable migration](../executable-migration/README.md) to time-dependent resource constraints, delayed information, expanded outage support and interrupted operations. Distinguishes existence of a nominal path from existence of one nonanticipative policy that meets declared constraints on every supported branch. A second calculation distinguishes successful activation from robust activation before a deadline. Neither abstract active masks nor coverage weights are clinical outcomes.

The methods draw on reconfiguration and robust sequential decision-making as methodological context.[^e645][^e646][^e647] All parameters and scenario supports are fictional. No patients, measured clinical effects, actual production safety or clinical authorization.

- [Scenario-history model and exact recursion](METHOD.md)
- [Interrupted-transition game](STUTTER.md)
- [Results and witness interpretation](RESULTS.md)
- [Implementation and acceptance dossier](CONTRACT.md)
- [Prospective validation and audience guidance](PROTOCOL.md)
- [Reproduction and limitations](REPRODUCE.md)
- [Scenario model](model.mjs) and [summary](summary.json)
- [Stutter model](stutter.mjs) and [summary](stutter-summary.json)

## References

[^e645]: Nishimura N. Introduction to Reconfiguration. Algorithms. 2018;11(4):52. https://doi.org/10.3390/a11040052. [Canonical E645](../../../evidence/SOURCES.md#e645). Previously source-checked reconfiguration context.
[^e646]: Iyengar GN. Robust Dynamic Programming. Mathematics of Operations Research. 2005;30(2):257–280. https://doi.org/10.1287/moor.1040.0129. [Canonical E646](../../../evidence/SOURCES.md#e646). Publisher abstract and citation record checked 2026-12-05; no full-text appraisal.
[^e647]: Nilim A, El Ghaoui L. Robust Control of Markov Decision Processes with Uncertain Transition Matrices. Operations Research. 2005;53(5):780–798. https://doi.org/10.1287/opre.1050.0216. [Canonical E647](../../../evidence/SOURCES.md#e647). Publisher-indexed record and author-hosted abstract checked 2026-12-05; no full-text appraisal.
[^e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Previously source-checked engineering context.

These sources are methodological or engineering context, not clinical evidence for the models. The deterministic finite games here are not reproductions of the cited stochastic robust-control methods. Independent appraisal remains pending.
