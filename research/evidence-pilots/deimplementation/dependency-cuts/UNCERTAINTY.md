# Joint uncertainty over dependency graphs

A list of plausible graphs represents alternatives for the same fixed targets and root inventory. An alternative can include a common upstream measurement, a different necessary reviewer, or an explicitly unknown evidence route. It is not a posterior distribution, and graph frequency is not likelihood.

For each graph and failure set with total fictional root cost at most the stress budget, compute which targets lack a surviving route. The worst-case loss is the largest weighted unavailable count over the joint graph/failure set. The same failure mask applies simultaneously to all targets within a graph. Do not independently maximize each target and add maxima as if they were jointly realizable.

The robust comparison is conditional on the enumerated graph set containing the actual dependency structure and on all modeled roots covering relevant failure modes. Missing graphs, incorrect route semantics, omitted roots or erroneous target identity can invalidate the assurance claim. A technically plausible unknown route may be represented as unavailable; if a real unknown could conceal another common dependency, explicitly include that scenario or withhold the bound.

Increasing the set of scenarios, expanding the failure budget, or removing independently justified checked-root constraints cannot improve the minimax value. This is set inclusion, not an empirical claim about risk. The scenario grid compares invented alternatives with shared roots; no probability or real frequency is inferred.