# Candidate graph and evidence compatibility

Let L and R be two deduplicated record sets. A permissible bipartite edge means that independent identity review has not ruled out the two records referring to the same original obligation. It is not a probability or confirmed match. A matching contains at most one edge incident to any record. A required edge represents independently established identity. Required edges must be disjoint and present in the allowed graph.

Record labels are fixed evidence categories, not predictions. For a matched pair, combine them as follows.

| Left / right | N | A | R | U |
|---|---|---|---|---|
| N | N | incompatible | incompatible | N |
| A | incompatible | A | R | A |
| R | incompatible | R | R | R |
| U | N | A | R | U |

N conflicts with independently verified affected status. A and R can match because A means lack of verified recovery in that record, not proof of ongoing unmet need. Two R records matched to the same obligation contribute exactly one verified recovery. Unknown cannot erase verified evidence. Contradictions require independent clinical review; the model refuses incompatible matches rather than selecting a winner.

Sadinle's paper provides methodological context for treating one-to-one matching as a joint uncertain object rather than independent pair classifications.[^hc-e606] The prototype does not implement its Bayesian model, similarity features, loss function or estimator.

## Evidence assumptions

If labels can be wrong, the deterministic linkage bounds may be invalid. The separate probability-audit module handles bounded errors in sampled reference labels only; it does not repair errors in these linkage labels. If a true edge is missing from the graph, or within-source duplicates remain, the feasible set can exclude reality. Require an explicit graph-coverage and deduplication review. Real record identity must not be changed automatically by this research.

## References

[^hc-e606]: Sadinle M. Bayesian Estimation of Bipartite Matchings for Record Linkage. J Am Stat Assoc. 2017;112(518):600–612. https://doi.org/10.1080/01621459.2016.1148612 [E606](../../../../evidence/SOURCES.md#e606).
