# When public outage information changes feasible recourse

The first experiment contains a dominating common-mode outage. This separate, smaller mechanism isolates what happens when two single-resource faults are mutually exclusive in the declared uncertainty support. The purpose is to challenge the negative result, not to manufacture a positive clinical finding.

## Model

There are three fictional service decisions and three actions per service. Action zero has zero incremental load. Alternatives 1 and 2 have different two-dimensional resource demands; their losses and resource vectors can vary by deterministic seed and heterogeneity flag. All actions are eligible in this separate model. There are exactly 3^3=27 regional action triples, with a shared finite prepared menu across every signal branch. There are no additional local labels in this experiment.

Outage vectors are (0,0), (3,0), (0,3) and (3,3). The exclusive support is {0,1,2}; the common support adds 3. These are hypothetical uncertainty sets, not estimates of real fault independence. The support distinction is the intervention under study. Background load is optionally added in nonnominal states. All costs and losses are invented.

The compared information structures (cells are sets of compatible true outage states, intersected with the selected support) are:

| Mode | Declared compatibility cells |
|---|---|
| Blind | {0,1,2,3} |
| Coarse | {0}, {1,2,3} |
| Exact | {0}, {1}, {2}, {3} |
| Adjacent ambiguity | {0,1}, {0,2}, {1,3}, {2,3} |
| Swapped-fault ambiguity | {0}, {1,2}, {2,1}, {3} |

The final two structures are covers, not disjoint partitions: several signals may be compatible with one state. A policy must work for every state-signal pair in the cover. The duplicated {1,2} cell represents two distinct signals that cannot distinguish the resource-specific faults, not two independent observations. Empty cells are removed; all supported states still have at least one possible signal. An ambiguous signal is not a stochastic error model and no misclassification rate is asserted.

An additional exact-signal comparator charges one unit against the preparation budget and one unit against each resource's runtime capacity. These are independent fictional charges, not the same physical unit or an actual channel price. An infeasible paid channel is retained as infeasible; the baseline is not guaranteed to fit after the channel and background demand have consumed available capacity.

## Optimization

For each admissible prepared menu and signal cell, enumerate all 27 triples allowed by that menu and evaluate the worst regret across compatible outages. Reject any triple violating capacity, reserve or charged overhead. Select the least-worst triple for the cell, then the worst of the cell optima. Select the best menu. The proof in METHOD.md applies to a cover because the adversary chooses any allowed state-signal pair and the decision is conditional on the observed signal. No state-specific decision is permitted unless the signal reveals that state.

The separate reference recursively enumerates the joint vector of selected action triples across signal cells, checking the growing union of actions and all compatible outages. It does not use the fixed-menu cell-optimum factorization. It prunes infeasible branches and reports completed assignments, not all potential combinations. It shares the cost helper and synthetic fixtures with the main optimizer; every selected witness is also separately replayed using recomputed loads and losses.

## Information and common-mode failure

Free exact information is no worse than any other cover because it can choose, for each true state, an action triple used by one compatible signal of a feasible coarser policy. All such triples are feasible for that state and use the same prepared menu. It is also no worse than the paid exact channel, which has stricter resource and budget constraints. Coarse free information is no worse than blind free information by policy replication. We do not impose an ordering between different non-nested ambiguous covers.

The combined outage has lower capacity in both resource dimensions and no compensating action advantage. Under common-mode support, the dominance theorem applies and exact outage information has no aggregate robust value in this construction. Under exclusive support no single-resource outage dominates the other. Different prepared alternatives may be useful for different observed outages. This makes information potentially valuable, not necessarily valuable for every capacity or preparation budget.

## Concrete witness

The first stored positive example has seed 0, homogeneous service parameters, no added background shock, exclusive support, capacity 4, reserve 0, preparation budget 5 and menu cap 3. Blind and coarse regret are 15; free exact and adjacent-ambiguity regret are 10; swapped-fault ambiguity regret is 15. The paid exact channel also returns 15. All are fictional loss units.

The exact witness prepares all three actions and uses different triples across the three singleton outage cells. The blind witness uses the baseline for all three sites. Adjacent ambiguity permits a different signal cover retaining the gain in this example. The two ambiguous signals covering both mutually exclusive faults destroy it. This is a finite counterexample to assuming that any signal distinguishing nominal from abnormal is enough to select resource-specific recourse.

## Caution

The free exact channel is an idealized comparator. Actual monitoring may be delayed, stale, unavailable, correlated across sites or costly. Simultaneous inconsistent public signals at different sites are not represented. A clinical or operational implementation would need independent validation of compatibility, actual preparation, receiving-service capacity and recovery. No field effectiveness or economic return is inferred.

Robust uncertainty and finite recourse are methodological antecedents, not a clinical basis for any numeric parameter in this experiment.[^hc-e578][^hc-e630][^hc-e631]

## References

[^hc-e578]: Bertsimas D, Sim M. The Price of Robustness. Operations Research. 2004;52(1):35–53. https://doi.org/10.1287/opre.1030.0065. [Canonical E578](../../../evidence/SOURCES.md#e578). Primary publisher indexed bibliographic record checked 2026-12-05; methodology only, not a clinical effect.

[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [Canonical E630](../../../evidence/SOURCES.md#e630). Primary publisher indexed bibliographic record checked 2026-12-05; methodology only.

[^hc-e631]: Aissi H, Bazgan C, Vanderpooten D. Min–max and min–max regret versions of combinatorial optimization problems: A survey. European Journal of Operational Research. 2009;197(2):427–438. https://doi.org/10.1016/j.ejor.2008.09.012. [Canonical E631](../../../evidence/SOURCES.md#e631). Publisher indexed bibliographic record and abstract checked 2026-12-05; methodology only.

These are existing registered methodological references, not clinical evaluations, estimates of project inputs, or independent appraisal of the new algorithms.
