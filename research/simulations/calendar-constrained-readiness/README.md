# Calendar-constrained readiness and staged hospital investment

5 December 2026. Research contribution to #5, #6, #8, #13, #18 and #20. Extends [role-constrained readiness](../role-constrained-readiness/README.md) with ordered implementation tasks, separate preparation and activation windows, and exact feasibility checks for nonfungible role calendars. A total quantity of available clinical and technical capacity does not necessarily admit a schedule that respects dependencies and deadlines. The analysis holds the total capacity fixed within each profile and changes its placement across the calendar. Finite contingent planning and implementation costing provide inherited methodological context.[^hc-e630][^hc-e632]

- [Formal model and correctness](METHOD.md)
- [Synthetic task and calendar assumptions](ASSUMPTIONS.md)
- [Executed results](RESULTS.md)
- [Prospective measurement and implementation protocol](PROTOCOL.md)
- [Independent validation and limits](VALIDATION.md)
- [Reproduction and data dictionary](REPRODUCE.md)
- [Executable model](model.mjs) and [aggregate results](summary.json)

The study evaluates 9,437,184 calendar-constrained cap-specific optima across 2,359,296 fee/calendar settings, with 2,359,296 matched aggregate-only cap-specific comparator evaluations. Equivalent eligible action sets share exact cached solutions. It reuses 31,104 fictional pathway rows, rather than producing new patient-flow trajectories. None of the modeled tasks, capacities, costs, gates or outcomes is an empirical hospital estimate, clinical standard, actual work schedule or authorization to deploy.

## References

[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [E630](../../../evidence/SOURCES.md#e630). Inherited methodological context; not a claim that the cited paper studies these calendars.

[^hc-e632]: Gold HT et al. Cost data in implementation science: categories and approaches to costing. Implementation Science. 2022;17:11. https://doi.org/10.1186/s13012-021-01172-6. [E632](../../../evidence/SOURCES.md#e632). Inherited costing context, not a source of numerical scheduling parameters.
