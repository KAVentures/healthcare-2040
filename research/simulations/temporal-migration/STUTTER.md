# Interrupted transitions, flexible activation and recovery time

## Model and boundaries

A separate deterministic fixture bank uses 256 seeds and two orientations, four items with two-dimensional demand and coverage, old/new prerequisite graphs, old-valid new-invalid X, two lock and prohibition constructions, slack 1–3, shock 0 or 2, and move arity 1 or 2. Capacity in each interval is D(X)+slack, except for a reduction in component 0 in slot 1 and component 1 in slot 2. Coverage floors are fixed as in the scenario study. These time-varying schedules are known at planning time.

A state (t,A,p,b) contains slot, actual active mask, phase p (old or new contract), and remaining failure budget b. At each slot the policy may hold, perform an admissible move, or activate the new contract if A is jointly valid in that slot. Activation consumes one slot, always succeeds by assumption, and cannot be reversed. Before activation each destination must satisfy old closure; after activation it must satisfy new closure. Locks, prohibitions, capacity and coverage floors apply in both phases.

An attempted move can succeed, or if b>0 be interrupted and leave the entire previous mask unchanged (stutter), consuming one slot and one unit of the failure budget. Actual outcome and remaining budget are observed before the next decision. If failure is possible, both the previous state and destination must be feasible during that slot. Holds and activation cannot fail in this model. This is not a model of partially committed effects, ambiguous receipts, or correlated external failures. Those must be evaluated separately. A failure budget is a worst-case support assumption, not an estimated failure rate.

The base horizon is four slots, ending in the new phase. One comparator adds a fifth slot with the same capacity and coverage bounds as the fourth. All constraints hold at the modeled slot boundaries; the overlap comparator additionally charges the union demand of start and destination. It does not certify continuous clinical coverage or actual atomic execution.

## Comparators

| Mode | Failure budget | Activation | Horizon | Resource gate |
|---|---:|---|---:|---|
| Nominal | 0 | flexible | 4 | endpoint |
| RetryOne | 1 | flexible | 4 | endpoint |
| RetryTwo | 2 | flexible | 4 | endpoint |
| TerminalOne | 1 | last slot only | 4 | endpoint |
| TerminalTwo | 2 | last slot only | 4 | endpoint |
| OverlapOne | 1 | flexible | 4 | union demand |
| ExtendedOne | 1 | flexible | 5 | endpoint |

## Exact winning-state recursion

At the deadline the winning indicator is 1 exactly when p=new. For each preceding slot, enumerate admissible actions. A hold or activation wins if its single successor wins. A move wins if the success successor (t+1,B,p,b) wins and, whenever b>0, the stutter successor (t+1,A,p,b-1) wins. A state wins if any action wins.

The induction is exact for this fully observed finite game: a deterministic action must have a winning continuation for every allowed outcome, and observing the outcome permits choosing the corresponding continuation. The recursion memoizes winning and losing states. Every selected positive witness is replayed through every allowed failure branch. An independent backward table recomputes feasible-state gates directly on a declared subgrid and compares feasibility.

The feasible sets nest when the failure budget increases or extra transition constraints are added. Last-slot-only activation is included in flexible activation; extra time with identical final bounds includes every base-horizon winning policy by appending a hold to the already active new phase. These statements require the precise modeled assumptions, including successful activation and hold. They do not prove that extending an actual project is always beneficial.

In the fixture bank flexible and terminal-only activation coincide in feasibility for both failure budgets. Do not generalize this observation to arbitrary future resource schedules or post-activation opportunities. The fifth-slot comparator recovers some otherwise infeasible plans, but does not fix all infeasibility.

The literature on robust sequential control motivates explicit uncertainty sets and backward recursion.[^e646][^e647] The finite deterministic game here is not a stochastic robust MDP implementation. Compensating operations must be evaluated against actual application-specific behavior rather than assumed to be reversible.[^e644]

## References

[^e645]: Nishimura N. Introduction to Reconfiguration. Algorithms. 2018;11(4):52. https://doi.org/10.3390/a11040052. [Canonical E645](../../../evidence/SOURCES.md#e645). Previously source-checked reconfiguration context.
[^e646]: Iyengar GN. Robust Dynamic Programming. Mathematics of Operations Research. 2005;30(2):257–280. https://doi.org/10.1287/moor.1040.0129. [Canonical E646](../../../evidence/SOURCES.md#e646). Publisher abstract and citation record checked 2026-12-05; no full-text appraisal.
[^e647]: Nilim A, El Ghaoui L. Robust Control of Markov Decision Processes with Uncertain Transition Matrices. Operations Research. 2005;53(5):780–798. https://doi.org/10.1287/opre.1050.0216. [Canonical E647](../../../evidence/SOURCES.md#e647). Publisher-indexed record and author-hosted abstract checked 2026-12-05; no full-text appraisal.
[^e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Previously source-checked engineering context.

These sources are methodological or engineering context, not clinical evidence for the models. The deterministic finite games here are not reproductions of the cited stochastic robust-control methods. Independent appraisal remains pending.
