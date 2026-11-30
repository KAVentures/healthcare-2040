# Rural service continuity laboratory

Entirely fictional aggregate service obligations, not clinical triage, a staffing plan, a country forecast or a recommendation about an actual patient. Three abstract service settings and two invented access groups are not empirical populations. A unit is an interchangeable accounting obligation; real eligibility, urgency, quality, preferences, workload and outcome require separate measurement.

Each period begins with five stocks: contact, review, local service, referral transport and receiving service. Process existing stocks, then transfer outputs and add new demand; there is a one-period minimum handoff lag. Contact sends a stipulated fraction to review, then reviewed and direct work split into local and referral paths. The local service is bounded by staffing and supplies. Transport capacity and accessibility bound referral transfer; actual receiving capacity bounds completion. Proportional division of aggregate stocks is arithmetic only, not a clinical allocation policy. A lower accessibility multiplier represents a stipulated fraction available for transport in each period; remaining stock persists, rather than being silently lost. This is not a calibrated model of individual waiting or transport preferences.

Four configurations differ in assumed contact/review capacity and complementary services. Conventional assumes its communication route is unaffected by the modeled digital interruption; cloud loses capacity while disconnected; offline retains a stipulated limited local workflow; combined also adds local resources and backup review. None implies safe offline clinical advice or independent prescribing. The combined design intentionally changes multiple inputs; it is not an isolated AI causal comparison. Actual offline data freshness, clinical authority, safety, supply availability and trained fallback must be established locally.

The 432 cases cross three settings, four configurations, three connectivity patterns, three receiving-capacity multipliers, two staffing and two transport levels. Each case spans 26 weeks with two groups. Connectivity scenarios are deterministic, not probabilities. CSV records are rounded to six decimal places; full-precision conservation is checked internally.

Reproduce from repository root with Node.js:

    node research/simulations/rural-service-continuity/cli.mjs summary
    node research/simulations/rural-service-continuity/cli.mjs weekly remote_catchment
    node research/simulations/rural-service-continuity/cli.mjs weekly district_network
    node research/simulations/rural-service-continuity/cli.mjs weekly mobile_service
    node research/simulations/rural-service-continuity/cli.mjs verify

Exact function bodies executed in JavaScript during preparation: 877 explicit assertions and 213408 internal assertions across principal grid runs. The Node filesystem CLI and independent reproduction have not been executed. See [inputs](inputs.json), [summary](summary.csv), [results](RESULTS.md), and weekly files for [remote catchment](remote_catchment-weekly.csv), [district network](district_network-weekly.csv), [mobile service](mobile_service-weekly.csv).
