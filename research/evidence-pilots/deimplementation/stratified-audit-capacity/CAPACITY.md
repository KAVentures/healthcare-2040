# Planning audit capacity under unequal costs

This experiment compares two objectives under an invented two-stratum allocation problem. The small and large stratum have N1 and N2 obligations. A complete review costs c1 or c2 integer work units. An available budget B imposes c1*n1+c2*n2 <= B. Each group has a prespecified error allowance e1,e2 and the same per-stratum alpha. For planning only, assume zero observed adverse labels and no unresolved labels, a favorable scenario rather than a prediction.

For every feasible allocation, compute group upper counts U1,U2. The protected-group objective minimizes max(U1/N1,U2/N2), then U1+U2, then cost and deterministic ties. The aggregate objective minimizes U1+U2, then the worst group rate. This comparison illustrates that an efficient pooled count can differ from a protected-group assurance objective. Neither objective is a clinical priority algorithm. The worst-rate objective may favor an allocation with less total assurance; policymakers must choose tolerable thresholds prospectively with patient representatives and local clinical governance.

## Operational capacity

A work unit is not a real minute, price or staffing estimate. Real sites should measure review time by reviewer and complexity, protected ordinary-care capacity, interpretation and accessibility support, scheduling delays, escalation and second-review overhead. Use a robust budget that covers these costs and maintain an explicit backlog. If review is too expensive to establish a bound, the answer is limited assurance, not permission to reduce review quality.

Alternative strategies: census in a small group; deliberate oversampling with valid stratified estimates; sequential sampling with prespecified spending; improving the reference method; adding independent capacity; narrowing a proposed rollout; or retaining manual pathways. A targeted incident review is supplementary and must never be delayed for random sampling. Sampling cannot replace necessary individual clinical review.

## Scenario grid

The CSV crosses 4 small roster sizes, 4 large roster sizes, 12 review budgets, 3 cost ratios, 4 error-cap combinations and 2 per-group alpha values. Each row represents one complete allocation comparison. Scenarios are not weighted by real-world prevalence and the zero-label assumption is optimistic. The exact model is designed for small synthetic examples; enumerate feasible allocations only for tractable rosters. Real planning should incorporate observed distributions or a robust range and benchmark any scalable optimization against exact small instances.

