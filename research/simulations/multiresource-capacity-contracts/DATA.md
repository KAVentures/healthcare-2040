# Data dictionary — multi-resource capacity contracts

All quantities describe invented obligations, ticks or abstract units. The site order is source, receiver 1, receiver 2. The resource order is clinical, procedure, coordination. Resources are complementary, not fungible; no resource unit is a real person's time or a monetary unit.

## Context axes

| Field | Enumerated values | Meaning |
|---|---|---|
| horizon | 48 | Ticks in each run |
| incident | 6 | Inherited cohort creation and source interruption start |
| cohort | 18, 36, 54 | Fixed inherited obligation count |
| duration | 10, 18 | Source interruption duration |
| lag | 1, 3 | Positive outbound and return transit latency |
| load | 2, 3 | Baseline ordinary arrivals at each site each tick |
| shock | none, surge, loss, correlated | No shock, first-receiver demand surge, first-receiver capacity loss, or combined losses and surges at both receivers |
| permission | steady, revoked | First-receiver permission always valid or temporarily withdrawn |
| support | 0, 1 | No extra support or stipulated non-deferrable coordination of previously accepted unresolved remote work |
| dependency | independent, shared | Extra contracted capacity survives host-site interruption or fails with it |
| policy | eight named comparators | Allocation, transfer timing and investment design |

A context key serializes cohort/duration/lag/load/shock/permission/support/dependency. Horizon and incident are fixed in the grid.

## Resource vectors

Nominal base: source (8,7,6), receiver 1 (7,7,6), receiver 2 (7,6,5). During source interruption base becomes (2,2,2). A receiver losing capacity has base (2,2,1). A package is (1,1,1). Ordinary obligation types cost (2,1,1) and (1,2,1) respectively; strict FIFO applies. An inherited review costs (2,1,1); later action (1,2,1). Dispatch and admission each cost (0,0,1) at their respective sites. In the coupled fixture, support demand is ceil(previously accepted unresolved remote obligations / 4) coordination units per tick at the receiver after permission and return processing. New admissions contribute to this support function only from a later tick. These are stipulated parameters, not measured clinical production functions.

## Run outputs

- ordinaryDone: site completion totals across both types.
- ordinaryBacklog: end-of-horizon queue sizes.
- ordinaryArea: sum of each site's end-of-tick unresolved ordinary queue counts.
- ordinaryByType: cumulative site-by-type ordinary completions.
- inheritedDone, inheritedUnresolved: unique cohort totals, regardless of site.
- inheritedArea: sum of end-of-tick unresolved inherited counts, including transfers and returns.
- completedBySite: inherited completions at actual completing site.
- dispatches, accepted, refused, recalls, returned: transfer event counts, potentially multiple per obligation.
- end: mutually exclusive custody stocks; source review/action, outbound, waiting, remote review/action, returning, done.
- planIssued, planCompleted, planCanceled, livePlans: reservation event totals and outstanding plans.
- planReviewOnTime, planReviewLate, planActionOnTime, planActionLate: actual stage timings relative to an active plan.
- purchased, realized: site-by-resource cumulative contracted units purchased and available under the modeled dependency.
- resourceSpent, resourceAvailable: cumulative actual resource quantities; realized contract units are included in available resources but actual spending is not attributed to an individual package.
- supportRequired, supportPaid, supportUnmet: site-level support-unit ledger.
- checks: explicit consistency assertions executed inside the model.
- periods: optional detailed tick trace with budgets, spending by work kind, custody stocks and actual completions.

## CSV

Each row is a nonlocal-only policy compared with the identical local-only context. Seven alternatives per context, four shock files of 1,344 rows each, 5,376 data rows total.

| Column family | Meaning |
|---|---|
| context, policy | Matched context and policy identifier |
| ordinary_count_delta_0..2 | Alternative minus baseline completed ordinary work at each site |
| ordinary_area_delta_0..2 | Alternative minus baseline ordinary backlog area at each site |
| inherited_count_delta, inherited_area_delta | Alternative minus baseline whole-cohort endpoints |
| all_preserved | 1 if every ordinary/inherited count is no lower and every ordinary/inherited area no higher |
| inherited_done, inherited_area | Alternative absolute cohort endpoints |
| purchased_units, realized_units | Sum across sites and resource types; not financial costs |
| support_unmet | Aggregate unmet modeled support units |
| dispatches, accepted | Transfer event counts |
| plans_issued, plans_action_on_time, plans_completed, plans_canceled, live_plans | Reservation event ledger |
| equal_budget_inherited_delta, equal_budget_inherited_area_delta | Remote incremental policy minus identical local-incremental comparator |
| equal_budget_all_preserved | Same joint nonworsening rule relative to local-incremental |

Equal-budget columns are empty for policies without the corresponding remote incremental investment comparison. No missing-value code is intended for the other columns.

## Interpretation

Positive count differences and negative backlog-area differences favor an alternative on those separate endpoints. Neither establishes clinical appropriateness, meaningful patient benefit, individual waiting time or safety. No aggregate score is supplied; site-specific trade-offs remain visible. Different resource dimensions are summed only to describe booked/available units under the stipulated equal package, not to infer resource interchangeability.

## References

Data originate from [model.mjs](model.mjs) and the committed [summary](summary.json). No external clinical dataset or standardized data dictionary is asserted.
