# Workload reform and investment frontier

Continuation of the [shared-care overload laboratory](../shared-care-overload/README.md), for issues #18, #19, #20 and #25, with relevance to #5 and #6. Tests mathematical mechanisms of workload reform, reviewed assistance, additional staff, and their combination under sustained demand. This is a fictional research model, not clinical advice, a validated AI system, a financial forecast, a staffing calculator, or authorization. No actual medical data, patients, model performance or clinical outcomes are represented.

## Experiment

The complete grid contains 3888 configurations, each of 100 ticks, giving 388800 period records. Cross four ordinary demand patterns, three correction loads, three outage patterns, two fixed external scopes, three scheduling policies, three effectiveness assumptions, and six portfolios. All obligations remain in the denominator. The model extends the earlier one-unit stages to integer heterogeneous work costs. Ordinary work normally costs 3 abstract units; a predefined subset has a stipulated lower administrative work requirement under reform. Correction review normally costs 3 units and action costs 2. Reviewed assistance for a predefined subset always retains a separate verification stage and action, with an additional rework stage in some mixed/adverse cases. No task is removed because it is difficult or because a model declares it unnecessary. Savings, overhead and rework are assumed, not estimated. Each job advances at most one stage per tick, with no partial stage, abandonment or parallel work. Ordinary jobs may only use their home service; a correction may use an alternative only under a stipulated reciprocal scope. Two services each have a base 10 work units per tick; staffing adds four per available service from tick 15. Outage removes all capacity at service 0 during the prescribed interval. Reform/assistance consume explicit startup overhead during the first 12 ticks.

The scheduler is greedy, tries home before alternative, and compares oldest-first, ordinary-first, and alternating class-first policies. The policies and synthetic due ticks are arithmetic comparators, not medical triage. No outcome is clinical appropriateness, benefit, safety or actual resolution. No superiority or optimality of the scheduler is asserted. See [data dictionary](DATA.md) and [results](RESULTS.md).

## Reproduction

    node research/simulations/workload-reform-frontier/cli.mjs verify
    node research/simulations/workload-reform-frontier/test_model.mjs
    node research/simulations/workload-reform-frontier/cli.mjs summary steady
    node research/simulations/workload-reform-frontier/cli.mjs trace steady
    node research/simulations/workload-reform-frontier/cli.mjs screen
    node research/simulations/workload-reform-frontier/cli.mjs case steady/medium/none/local/oldest/adverse/assist

35200974 explicit consistency assertions executed against the exported functions in a JavaScript runtime. All 388800 period records were computed and checked, with 3888 summaries, 7,200 selected period records and 1080 robust screening records committed. The full trace is generated on demand rather than storing hundreds of thousands of redundant rows in Git; the selected traces cover all six portfolios and all three effectiveness assumptions for high correction load, prolonged outage, reciprocal scope and oldest-first across four demand patterns. Node filesystem reproduction and independent review remain outstanding. No empirical rates or clinical authorization.
