# Estimands and design boundaries

A frame is a frozen list of independently defined, deduplicated eligible obligations. Partition into H disjoint groups, with sizes N_i. Let K_i count a prespecified binary adverse audit outcome in group i. Define total T=sum K_i, marginal K_i, and weighted W=sum w_i K_i, where weights are registered nonnegative integers. The weights may express a stipulated evaluation objective, not measured clinical severity or clinical priority. A weighted count can be meaningful only if the unit, weights and decision threshold have a clinical or operational justification. The unweighted total is never replaced by a weighted score without explanation.

At any audit point, group i has an inspected prefix of length n_i. Its true adverse count is z_i. Observed reference evidence yields a central count x_i, a plausible local radius r_i, and a justified shared cap B on sum |z_i-x_i|. This model uses a symmetric envelope; real reference uncertainty may be asymmetric, identity-dependent, temporally coupled or impossible to quantify. An independently derived outer envelope must include every plausible true prefix vector simultaneously. Reference disagreement is not a validated cap.

Register independent uniform random permutations of the rosters before labels are viewed. Distinguish predictable selection of the next ideal observation from selection using additional information of unknown distribution. The coverage mode depends on this distinction. Neither mode repairs convenience sampling, an invalid roster, substituted inaccessible cases, or outcome-dependent membership.

A group gate is an inequality on K_i; an overall gate is an inequality on T or W. A joint claim requires every registered inequality. This module returns upper projections, not deployment decisions. Gates are determined independently by qualified governance, not selected from the most favorable simulated result.

For overlapping groups, membership totals cannot be summed. One option is an independently justified disjoint cross-classification whose marginal projections correspond to overlapping groups; the corresponding weight vector is a group indicator. The cross-classification can introduce sparse cells, privacy concerns and reference uncertainty. This model does not resolve identity ambiguity or propose publishing small cells.

No numerical output is a patient-level outcome, a rate without a defensible denominator, or evidence that AI improves care.
