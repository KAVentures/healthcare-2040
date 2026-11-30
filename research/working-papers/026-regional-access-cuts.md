# WP026 — Accessible regional capacity, cut certificates and service floors

Preliminary mathematical note; no novelty claim. Prior art: max-flow/min-cut, bipartite capacitated matching and network flow with lower bounds. The contribution is an explicit application to an interpretable regional service decision, not a new theorem or validated clinical allocation method.

## Model and assumptions

Finite groups g have integer service demand d_g and stipulated lower service counts l_g, with 0 ≤ l_g ≤ d_g. Sites j have capacity c_j and each eligible group-site route has capacity b_gj. A route capacity encodes a fictional effective upper bound including clinical suitability and actual accessibility. The unit is a single interchangeable service obligation; real pathways require additional models. An allocation x_gj is nonnegative, bounded by b_gj; group totals are bounded above by d_g and site totals by c_j. The total is the sum of all allocations. Costs, urgency, travel burden and outcomes are not represented in this objective.

## Proposition 1: the accessibility cut

In a network with source-to-group capacity d_g, group-to-site capacity b_gj and site-to-sink capacity c_j, feasible allocations correspond to flows. For any group subset U and site subset V on the source side, the cut capacity is the sum of d_g for g outside U, plus b_gj for g in U and j outside V, plus c_j for j in V. Proof: these are precisely the forward arcs crossing the partition. Every feasible flow is bounded by the cut. The max-flow/min-cut theorem establishes equality with the smallest cut, and integrality follows from integral capacities. A large aggregate sum of site capacities cannot overcome a restrictive cut.

If routes are unbounded between eligible group-site pairs, a full-demand assignment is possible exactly when for each group subset U its demand is no larger than the total capacity of neighboring sites. This is the capacitated Hall condition. Necessity follows by summing allocations; sufficiency follows by considering cuts with no eligible arc crossing, since every other cut can be taken to have capacity at least total demand. This is not a claim about actual clinical suitability.

## Proposition 2: feasibility of floors

Replace d_g by l_g on the source arcs. A maximum flow saturating all source arcs proves simultaneous feasibility of the floors. If its value is smaller than the sum of l_g, a minimum cut proves that no allocation can meet all floors under the stated assumptions. This is a joint feasibility test; assessing each group alone can miss competition for a shared site. The certificate identifies a capacity/route restriction, not a unique corrective intervention.

## Proposition 3: retaining feasible floors while maximizing total service

Starting with a floor-saturating flow, increase each source arc's capacity from l_g to d_g. Use simple residual augmenting paths from source to sink. Such paths never return to source, so no reverse source arc is traversed and each group total is nondecreasing. Internal reverse arcs can reroute group assignments between sites. The algorithm reaches a maximum flow by the usual augmenting-path theorem. It therefore obtains a globally maximum total while preserving all feasible floors in this specific network, not merely a maximum among constrained allocations.

This does not extend automatically to multi-resource routes, clinical priority constraints, multi-period queues, costs or non-interchangeable treatments. It also does not establish a unique assignment or that every group achieves the same coverage. For example, two groups of demand 5 sharing a site of capacity 7 can receive (5,2) or (2,5). A floor of 3 for both rules out those two solutions but still permits distinct allocations such as (4,3) and (3,4).

## Proposition 4: optional pooling and inaccessible capacity

Adding an eligible route or increasing capacity enlarges the feasible set, so the unconstrained maximum cannot decrease and a feasible set of floors cannot become infeasible, holding every other input fixed. The same monotonic statement fails for centralization that simultaneously removes local routes, changes patient eligibility or reduces staffed resources. A counterexample: two groups each need 5; a local site for each has capacity 5. Removing both and creating a 10-capacity hub accessible only to the first group yields maximum service 5 despite identical aggregate capacity.

A route is not made feasible by a software directory listing it. Real acceptance, patient choice, clinical appropriateness, transport and actual service resources must be established. The monotonic result applies only to optional additions within the stated mathematical model.

## Reproducibility and empirical research

The accompanying laboratory uses Edmonds–Karp-style residual search and explicit cut certificates. It checks every run for integer conservation and capacity constraints; tiny networks are compared with brute-force enumeration. The results are mathematical mechanism demonstrations, not empirical effects. Independently validate the service definitions and model with real authorized aggregate data, compare ordinary queue improvement and actual outcomes, and revise or abandon the model if assumptions fail. Study the impact on appropriate care, patient travel and household burden, clinical outcomes, staffing, resilience and access among nonusers. No clinical priority or allocation guidance follows.
