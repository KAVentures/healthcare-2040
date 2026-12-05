# Dependency-safe compensation under uncertain history

## Declared problem

There are four abstract digital steps numbered in topological order, with one of three dependency graphs: chain, fork with a join, or two parallel chains. A history X is a prerequisite-closed mask of active effects; initial known-positive and known-negative evidence restricts the possible histories. A further synthetic support restriction limits the number of unrecorded effects relative to a generated compatible anchor. This is an artificial stress support, not a clinical missingness estimate.

An irreversible mask J identifies effects that may not be compensated in the declared abstraction. The other effects R=U\J have positive fictional residual weights, compensation costs and query costs. These classifications are fixed for the fixture. The forward operation is assumed stopped; there are no late arrivals or concurrent mutations during compensation. The model grants a successful compensation when executed. These strong assumptions exclude actual compensation crashes, authorization changes, or physical effects that cannot be restored.

Choose a verification subset Q before its result arrives. An exact reading reveals the selected history bits. An erased reading may omit any one queried bit or none, with the remaining values truthful. Missing is not reported as negative. The observation partitions or covers the finite set of compatible histories. Each branch has a capacity budget after verification.

A compensation set C must satisfy all of the following in every compatible history:

1. C is a subset of X: no compensation of an absent effect.
2. C does not intersect J: no unauthorized compensation of an irreversible effect.
3. X\C is prerequisite-closed: no remaining dependent loses a required effect.
4. Verification plus compensation costs fit the budget.

Compensation removes an effect only from the active abstraction; the historical effect remains recorded. The selected set can be executed in reverse topological order, and the replay checks every intermediate active state. A dependent irreversible effect can prevent removal of a prerequisite that is itself labeled reversible. A zero residual reversible weight does not establish that all effects disappeared, that the original obligation has been resolved, or that care was undone.

## Objective and six comparators

Minimize the worst total artificial weight of reversible active effects remaining after compensation. Irreversible residuals are separately reported; they are not assigned a fictitious undo operation or credited as removed. The empty compensation is feasible in each state because the initial histories are prerequisite-closed.

| Comparator | Information and decision |
|---|---|
| Naive | Incorrectly treats unrecorded effects as absent; closes known positives under prerequisites and plans on that single assumed history |
| Blind | Select compensation robust to the full support without queries |
| Free | Choose exact verification subset at zero cost |
| Paid | Choose exact verification subset at positive cost |
| Erasure | Choose paid verification robust to one erasure or none |
| Ideal | Free exact verification of all uncertain bits |

The naive comparator is intentionally unsuitable for actual use. Its objective is computed on an incorrectly restricted support; the replay tests the frozen mask against the true declared support. Invalid replay events are not given a feasible compensation result. This comparator diagnoses the consequence of omitted dependent effects.

For every verification subset, enumerate compatible observation cells. Within each, enumerate all sixteen compensation masks and select the least worst reversible residual, breaking local ties by compensation cost. Then minimize the worst cell result across feasible verification subsets; ties prefer lower verification cost and fewer queries. Branches are alternative observations, not simultaneous expenditures. This gives the exact primary finite optimum; no global clinical utility or secondary lexicographic optimum is asserted.

On the minimization objective, free exact equals ideal, free exact is no worse than paid exact, paid exact no worse than paid erasure, and paid erasure no worse than blind. The relations follow by refining information, removing resource cost, or selecting the empty query. The oracle independently reconstructs observation cells, resource costs and dependency checks and enumerates every compensation mask.

## Scope

A compensation may be an explicit, independently authorized digital amendment rather than reversal of a historical fact. A receiving owner must define whether such an operation exists, its actual effect, and what cannot be restored. The technical literature treats compensation as application-specific and distinguishes it from restoring an earlier database image.[^hc-e643][^hc-e644] Nothing here authorizes clinical reversal, automatic cancellation of necessary care, or arbitrary deletion of an audit trail.

## References

[^hc-e633]: Callen JL, Westbrook JI, Georgiou A, Li J. Failure to Follow-Up Test Results for Ambulatory Patients: A Systematic Review. J Gen Intern Med. 2012;27:1334–1348. https://doi.org/10.1007/s11606-011-1949-5. [Canonical E633](../../../evidence/SOURCES.md#e633). Historical ambulatory documentation context, not a current rate or AI intervention effect.
[^hc-e638]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [Canonical E638](../../../evidence/SOURCES.md#e638). HTTP semantics only.
[^hc-e643]: Garcia-Molina H, Salem K. Sagas. Proceedings of the 1987 ACM SIGMOD International Conference on Management of Data. 1987:249–259. https://doi.org/10.1145/38713.38742. [Canonical E643](../../../evidence/SOURCES.md#e643). Indexed publisher record and abstract checked 2026-12-05; direct DOI open failed; no full-text appraisal.
[^hc-e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. Updated 20 April 2026. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Primary HTML Solution and Problems and considerations checked 2026-12-05. Vendor engineering guidance, not a clinical standard.

Independent appraisal remains pending. The references supply technical or historical context, not clinical validation of these models or evidence that physical care can be reversed.
