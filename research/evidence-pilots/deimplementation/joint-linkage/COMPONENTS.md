# Exact component-wise linkage bounds

The primary subset solver limits each side to 16 records. Larger disconnected graphs can be represented as independent connected components of the allowed bipartite graph, including isolated vertices. Each required link belongs to its component. We deliberately use the entire allowed edge graph, including edges whose labels are incompatible, to avoid accidentally separating a required contradictory edge from its endpoints.

## Algorithm

Partition vertices by connected component using union-find. Reindex each component locally and enumerate its exact feasible count tuples without imposing the global frame cap. Starting with the zero tuple, convolve the component tuple sets by vector addition. Deduplicate identical sums after each component and prune any partial sum whose total number of represented entities exceeds global M. All later counts are nonnegative, so that pruning is exact. Apply the outside-scope and recovery ratio bounds only to the final joint tuples.

The result is exact under the same graph and evidence premises. Different components have no allowable cross-links, so every global feasible matching is a union of component matchings, and any combination of component matchings is a global matching if its unique entity total fits M. This proves that convolution recovers exactly the feasible joint count set, not just marginal extrema.

## Explicit limits

A component with more than 16 records on either side is refused. The convolution has a configurable state-count limit, default 250,000; exceeding it raises an error rather than returning an incomplete bound. The local subset solver can still be computationally expensive on dense graphs. No production scalability claim follows.

## Executed verification

24,576 small graph/frame configurations compared the component convolution against a direct recursive matching enumerator. 14,736 contained multiple components. The same saved experiment can be run with the package's main subset solver. A larger invented graph with 128 records in 64 independent pairs yielded 65 feasible tuples; imposing global M=90 retained 27 tuples. A low explicit state limit was tested to raise an error.

These are synthetic computational results; independent code appraisal and real identity and clinical evidence remain necessary. Component separation is valid only when all true allowable links are represented. An omitted cross-component true link can invalidate the feasible set. No patient data or clinical deployment authorization.