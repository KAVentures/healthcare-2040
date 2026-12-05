# Operational implementation and acceptance dossier

Research-only implementation proposal. A valid mathematical path is not a clinical authorization, actual transaction or independently verified care outcome.

| Boundary | Required local evidence |
|---|---|
| Original care obligation | Stable identity, responsible clinician or service, eligible denominator, actual unresolved need |
| Current and proposed contract | Meaning and version of prerequisites, actual authority and effect semantics |
| Schedule | Actual time-indexed qualified capacity, existing commitments and time windows |
| Disruption support | Evidence for possible joint and repeated failures, rationale for exclusions |
| Observation | Actual availability, timestamp, stale and missing information, verified owner |
| Transition | Resource peaks, subeffects, continuity at intermediate points and actual atomicity if claimed |
| Interruption | Actual success, failure, partial or unknown effect; recovery authority and independent evidence |
| Activation | Joint compatibility, pending operations, actual authority, verified activation |
| Deadline | Explicit operational rationale, recovery margin, contingency when missed |
| Outcome | Independently observed necessary completed care and accountable unresolved needs |

Do not treat scenario-by-scenario feasible plans as evidence of a feasible policy. Demonstrate that decisions use only information actually available at their decision boundary. Establish whether the assumed support excludes common-cause or repeated disruptions. Robust sequential methods make support assumptions consequential.[^e646][^e647] Technical compensations are application specific and may themselves fail.[^e644]

## Adversarial acceptance catalogue

| ID | Falsification test | Required distinction |
|---|---|---|
| TM-01 | Nominal path frozen during a capacity loss | Nominal feasibility versus robust policy |
| TM-02 | Disruption appears before current decision | Observed versus not yet available |
| TM-03 | Current signal delayed by one interval | Actual timing of information |
| TM-04 | Two scenarios require incompatible initial action | Clairvoyance versus nonanticipative policy |
| TM-05 | Repeated disruptions beyond single-fault support | Supported scope versus extrapolation |
| TM-06 | Old and new effects need overlapping resources | Endpoint versus actual peak demand |
| TM-07 | Transition leaves starting state unchanged | Failure branch and recovery time |
| TM-08 | Two interruptions instead of one | Failure-budget sensitivity |
| TM-09 | One extra interval restores feasibility | Explicit recovery margin, not arbitrary delay |
| TM-10 | Activation itself interrupted | Strong assumption in current model; test separately |
| TM-11 | Transition partly commits | Not a stutter; actual intermediate state required |
| TM-12 | Response lost after effect | Unknown outcome, not assumed failure |
| TM-13 | Coverage drops within a composite move | Endpoint coverage is insufficient evidence |
| TM-14 | Fault coincides with new authority restriction | Joint support and receiving-boundary check |
| TM-15 | Capacity permanently withdrawn | Fixed short horizon and support no longer justified |
| TM-16 | Technical migration complete but care open | Independent clinical outcome |
| TM-17 | Migration delays ordinary care | Actual displacement and stop authority |
| TM-18 | No robust path can be verified | Accountable unresolved status and conventional care |

TM-01 through TM-09 are related to the finite mechanisms; none is a real-world passed test. TM-10 through TM-18 include unmodeled extensions. Never expose patients to deliberately invalid comparator policies. Preserve ordinary and urgent care; use isolated synthetic effects for fault injection.

## References

[^e645]: Nishimura N. Introduction to Reconfiguration. Algorithms. 2018;11(4):52. https://doi.org/10.3390/a11040052. [Canonical E645](../../../evidence/SOURCES.md#e645). Previously source-checked reconfiguration context.
[^e646]: Iyengar GN. Robust Dynamic Programming. Mathematics of Operations Research. 2005;30(2):257–280. https://doi.org/10.1287/moor.1040.0129. [Canonical E646](../../../evidence/SOURCES.md#e646). Publisher abstract and citation record checked 2026-12-05; no full-text appraisal.
[^e647]: Nilim A, El Ghaoui L. Robust Control of Markov Decision Processes with Uncertain Transition Matrices. Operations Research. 2005;53(5):780–798. https://doi.org/10.1287/opre.1050.0216. [Canonical E647](../../../evidence/SOURCES.md#e647). Publisher-indexed record and author-hosted abstract checked 2026-12-05; no full-text appraisal.
[^e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Previously source-checked engineering context.

These sources are methodological or engineering context, not clinical evidence for the models. The deterministic finite games here are not reproductions of the cited stochastic robust-control methods. Independent appraisal remains pending.
