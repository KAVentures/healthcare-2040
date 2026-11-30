# Financing under unresolved future cash flows

Research-only two-account scenario-tree model. All amounts are invented integers. No real budget, forecast, legal authority, clinical outcome or financial advice.

A node represents an observed cash-flow history. Its children are mutually exclusive possible next observed states. The decision at a node may depend only on the history represented by that node, not on which child will occur. The exact future scenario set is assumed given; no probabilities are assigned. Cash flows are simultaneous within each node, and transfers are bounded in each direction. No borrowing or intra-period liquidity. A decision after observation of a child is allowed, so delayed observation or decision timing would require a different tree.

For each node the feasible interval of cumulative transfers after its decision is the intersection of its local reserve interval and the intervals from which each child can be reached within that child's transfer caps. An empty child interval makes the parent infeasible. At the root, feasibility also requires reaching its interval from zero cumulative transfer within root caps. Backtracking constructs an explicit contingent witness, not a financial optimization or a clinical policy. This is a necessary and sufficient test for the stipulated finite tree.

The separate clairvoyant comparison checks each root-to-leaf path with decisions allowed to depend on the complete future path. It is an optimistic information relaxation, not an implementable policy. The examples demonstrate that every path can be separately feasible while no common early decision works for all branches.

7776 factorial sensitivity cases and 9898 explicit assertions executed directly in JavaScript, including independent exhaustive small-tree enumeration. Sensitivity rows are deterministic combinations, not independent observations. Node filesystem reproduction supplied but not independently executed.

    node research/simulations/transition-finance-uncertainty/cli.mjs summary
    node research/simulations/transition-finance-uncertainty/cli.mjs certificates
    node research/simulations/transition-finance-uncertainty/cli.mjs sensitivity
    node research/simulations/transition-finance-uncertainty/test_model.mjs

[Examples](examples.json) · [Summary](summary.csv) · [Certificates](example-certificates.json) · [Sensitivity 1](sensitivity-1.csv) · [Sensitivity 2](sensitivity-2.csv). No empirical calibration.
