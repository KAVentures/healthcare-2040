# Three-slot scenario-history migration game

## State and admissibility

Four abstract digital items have old and new prerequisite DAGs. For each of 256 deterministic seeds and two orientations of the new graph, generate the two graphs, two positive demand components and two positive coverage components per item. These integers are from one to three. Every old-valid, new-invalid initial mask X is considered. Locks are either empty or a deterministic subset of X; prohibitions are empty or a deterministic subset of its complement. Coincident choices remain repeated matched contexts.

There are three slots t=0,1,2. A move changes at most one or two bits, including zero-bit holds. The destination respects old prerequisite closure, locks and prohibitions; the final destination must also be new-closed. Activation itself and post-activation behavior are not modeled in this first experiment.

Let D and V denote additive two-component demand and coverage vectors. For slack s in {1,2,3}, capacity before disruption in slot t is D(X)+s in each component, with one additional unit in component 0 in slot 1. Coverage floors are max(0,V(X)-s) componentwise. A fault symbol f in {0,1,2} either reduces neither capacity or reduces one component by h in {1,2}. There are no probabilities. Exclusive support contains the all-zero sequence and all six sequences with exactly one nonzero fault in one slot. Expanded support is the Cartesian product of three symbols at each of three slots (27 sequences).

Endpoint feasibility checks D(B) and V(B) for the next mask B in the current slot. The overlap sensitivity instead checks D(A union B), where A is the starting mask, while retaining V(B) as the coverage proxy. This is a conservative specified demand-overlap assumption, not a proof of continuous coverage during the transition; neither comparator models the actual subeffects of a composite operation. The endpoint model may leave a starting state that is infeasible under the new slot's capacity by changing to a feasible destination. It must not be interpreted as guaranteeing feasibility throughout a real change.

## Information structures

| Mode | Scenario support | Information before each decision |
|---|---|---|
| Nominal | all-zero only | Known nominal sequence |
| Blind | exclusive | No fault observations |
| Delay | exclusive | Faults through preceding slot |
| Observe | exclusive | Faults through current slot |
| Clairvoyant | exclusive | Entire sequence before first action |
| RectObserve | expanded | Faults through current slot |
| OverlapObserve | exclusive | Faults through current slot; union demand gate |

Each policy observes the actual current active mask, assumes requested moves succeed, and retains its full permitted fault history. No future information is exposed to Observe or Delay. Clairvoyance is an information relaxation, not an implementable comparator. Observation and reconfiguration concepts have methodological antecedents.[^e645][^e646][^e647]

## Exact recursion

At time t let C be a nonempty cell of scenarios compatible with the observed history, and A the common active mask. At t=3, the winning condition is joint old/new validity. For t<3, enumerate all B satisfying the specified transition gate for every scenario in C. Partition C according to the information that will be available at the next decision. A candidate B wins if every successor cell admits a winning continuation from B. A cell wins if at least one candidate wins. All initial observation cells must win.

Induction proves exactness for deterministic policies on the declared finite tree: every admissible policy selects a common B in its current cell, and every winning collection of successor policies can be combined because their observations distinguish the branches. Terminal validity is checked directly. The memo key includes time, mask and compatible scenario IDs; the support and information mode are fixed within one solve. There is no assumption of independence across slots. Expanded support is a separately defined larger set, not a statistically estimated distribution.

The following inclusions hold by ignoring additional information, restricting support or removing a stronger resource gate:

    blind <= delay <= observe <= clairvoyant <= nominal
    rectObserve <= observe
    overlapObserve <= observe

Here <= compares feasibility indicators within a matched context. The first chain does not imply that the nominal policy itself is robust. The nominal selected path is frozen and separately replayed on every exclusive scenario. Every positive policy is replayed along every supported scenario and checked against transition and terminal gates.

The direct recursive reference rebuilds resource inequalities and prerequisite checks rather than using compiled adjacency bitsets. It shares fixtures and the observation partition definition, so it is an algorithmic cross-check, not an independent replication.

## Interpretation

Observe can outperform Delay because a decision made before the current disruption is known may commit to an invalid destination. In the tested fixtures Delay and Blind have equal feasibility; this is a negative empirical result for this finite grid, not a general equality theorem. A gap between Clairvoyant and Observe establishes the inability to combine individually feasible scenario paths into a nonanticipative policy under the exact declared information structure.

No probabilities, delay estimates, actual staffing requirements, measured care continuity or clinical effectiveness are supplied. A real plan must establish the actual timing and semantics of receiving effects, observations, resource use and clinical care separately.

## References

[^e645]: Nishimura N. Introduction to Reconfiguration. Algorithms. 2018;11(4):52. https://doi.org/10.3390/a11040052. [Canonical E645](../../../evidence/SOURCES.md#e645). Previously source-checked reconfiguration context.
[^e646]: Iyengar GN. Robust Dynamic Programming. Mathematics of Operations Research. 2005;30(2):257–280. https://doi.org/10.1287/moor.1040.0129. [Canonical E646](../../../evidence/SOURCES.md#e646). Publisher abstract and citation record checked 2026-12-05; no full-text appraisal.
[^e647]: Nilim A, El Ghaoui L. Robust Control of Markov Decision Processes with Uncertain Transition Matrices. Operations Research. 2005;53(5):780–798. https://doi.org/10.1287/opre.1050.0216. [Canonical E647](../../../evidence/SOURCES.md#e647). Publisher-indexed record and author-hosted abstract checked 2026-12-05; no full-text appraisal.
[^e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Previously source-checked engineering context.

These sources are methodological or engineering context, not clinical evidence for the models. The deterministic finite games here are not reproductions of the cited stochastic robust-control methods. Independent appraisal remains pending.
