# Regional network capacity laboratory

An exact integer bipartite flow mechanism for synthetic service obligations. This is not a clinical triage tool, facility location recommendation, population forecast, staffing standard or real patient allocation. A route is assumed clinically and practically interchangeable for the defined obligation; in real care this requires independent clinical assessment, actual accessibility and consent. The groups are invented service catchments, not actual populations.

A source connects to demand groups, groups connect to eligible service sites through bounded routes, and sites connect to a sink with staffed service capacity. Floors are integer counts, rounded up from an illustrative demand fraction. First solve a floor-only maximum flow. If the floor cannot be met, return a failure and the floor-only flow and cut; it is **not** a proposed allocation or total available service. If feasible, expand source edges to full demand and augment through the residual network. A final cut certifies optimal total throughput. Alternative optimal allocations are possible; group-specific assignments may depend on ordering, and are not an equity guarantee beyond the explicit floors.

The model includes isolated, pooled, constrained-access, outage, surge and joint scenarios. A synthetic virtual site represents a service already assumed appropriate for the obligation, not a claim that remote care substitutes for an examination. The model omits queueing, travel time distributions, changing patient preferences, urgency, quality, costs, uncertain demand, multi-step care, workforce constraints shared across sites and future service recovery. A one-period assignment is not a completed clinical episode.

## Reproduce

    node research/simulations/regional-access/cli.mjs summary
    node research/simulations/regional-access/cli.mjs groups
    node research/simulations/regional-access/cli.mjs sites
    node research/simulations/regional-access/cli.mjs verify

Exact exported function bodies executed in JavaScript during preparation. 487 explicit assertions include exhaustive tiny-network enumeration against the solver, floor infeasibility and residual rerouting. 30470 internal assertions across principal and grid runs verify flow and cut accounting. Node CLI and independent reproduction not executed. [Summary](summary.csv) · [Group records](groups.csv) · [Site records](sites.csv) · [Results](RESULTS.md) · [WP026](../../working-papers/026-regional-access-cuts.md).
