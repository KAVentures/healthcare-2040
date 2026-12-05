# Synthetic capacity histories and assumptions

All numerical parameters are invented. The predecessor contributes five intervention bits, implementation costs 2,2,3,3,2, 32 fictional scenarios, 243 nested early/final schedules, 28-day trajectory horizon, four later activation delays, baseline-relative group gates and stock-based objective. It also supplies six-slot calendars for each of three disjoint phases, with clinical and technical role budgets at four levels and four arrangements. The task chain role order is technical then clinical for early and activation work, and clinical then technical for preparation. Actual healthcare workflow dependencies are not inferred from these directions.

For each phase, register a nominal calendar and the following two alternative disruptions, deduplicating identical calendars. Slot indices start at zero.

| Family | First alternative | Second alternative |
|---|---|---|
| 0 | Remove one clinical unit in slot 3 | Remove one technical unit in slot 3 |
| 1 | Remove one clinical unit in slots 2 and 4 | Remove one technical unit in slots 2 and 4 |
| 2 | Remove all clinical capacity in slots 4 and 5 | Remove all technical capacity in slots 4 and 5 |
| 3 | Remove both roles' capacity in slots 2 and 3 | Remove both roles' capacity in slots 4 and 5 |

A removal cannot create negative capacity. Disruptions only reduce the nominal capacity and reveal themselves through the observed slot vector, not through an independently disclosed scenario identity. The family contains at most three calendars. In family 3, a fixed plan must fit the union of the two outage blocks, even though neither realized calendar contains both blocks. Adaptive scheduling can react after an outage is observed and use surviving slots. This is a deliberately structured stress case and not an estimate of actual disruptions.

There are 4 capacity levels × 4 layouts × 4 disruption families × 3 phases × 3 measurement amounts × 32 capability masks = 18,432 table cases; early and activation work do not use measurement, so their entries repeat across measurement amounts. The underlying portfolio grid has 36,864 combinations of delay, budget, outcome weights, group tolerance, prefix gate, measurement amount, indicator, threshold and ambiguity. Cross with four fees, four levels, four layouts and four families to obtain 9,437,184 disruption-specific settings, each with four menu caps. Nominal comparators repeat across disruption families by construction; other calendars can also yield identical banks. All four models use the same fixed clinical trajectory and objective.

Known scenario support, perfectly observed current capacity, single-role unit work, independent measurement units, no cross-phase carry-over, deterministic task requirements and one realized investment branch are strong modeling assumptions. No actual residual staffing, response time, task duration, credential requirement, likelihood of an outage, care effect or economic value is estimated. A real study must include qualified role-specific calendars, ordinary-service obligations, uncertainty about duration and current capacity, delayed recognition, shared multi-site disruption, simultaneous role needs, patient-facing risk, alternative dependencies, and safe cancellation.
