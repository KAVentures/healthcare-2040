# Data dictionary

## Inputs

All quantities are fictional counts of obligations, work units or ticks.

- horizon: number of ticks (64 in grid).
- incident: first interruption tick (8).
- duration: number of source interruption ticks.
- cohort: inherited review-required obligations at incident.
- lag: positive transfer/return latency.
- forecast: ordinary resource units per recipient per tick subtracted from nominal budget for reservations.
- shock: none, first recipient demand surge, first recipient outage, or correlated disruption at both recipients.
- ordinary: baseline arrival count at each site.
- permission: steady or temporary revocation at first recipient.
- policy: one of six deterministic comparator policies.

## Output

- ordinaryDone, ordinaryBacklog, ordinaryBacklogArea: three-element vectors in source/recipient 1/recipient 2 order. Area sums end-of-period unresolved ordinary counts.
- inheritedDone, inheritedUnresolved: unique whole-cohort terminal counts.
- inheritedArea: sum of end-of-period unresolved inherited counts, including transit.
- maxCompletedAge: maximum elapsed ticks among completed inherited obligations; does not describe censored cases.
- dispatches, accepted, refused, recalls, returns: transfer events, which may recur for the same obligation.
- reservations: plan events; reviewOnTime/reviewLate and actionOnTime/actionLate count actual stage executions relative to their current plan.
- canceledPlans: released due to refusal/recall. livePlans: plans still associated with unfinished obligations at horizon.
- assertions: count of explicit consistency checks executed within a run.
- periods: optional detailed end-of-tick trace with ordinary and inherited increments, resource budget and spend, and conserved custody counts.
- preservedCounts: all ordinary completion differences and whole-cohort final completion difference nonnegative.
- preservedAreas: all ordinary area differences and inherited area difference nonpositive.

## Invariants

At every tick, cohort stock is the sum of source review/action, recipient review/action, outbound, returning and done stocks. Dispatch events equal accepted plus refused plus still outbound. Accepted events equal current recipient stocks plus recipient completions plus recalls. Refusal and recall events equal returned arrivals plus returning stock. Each ordinary queue equals cumulative arrivals minus ordinary completions. Actual work cannot exceed actual capacity. Calendar commitments cannot exceed nominal planned free capacity; they are not actual budget guarantees. No review/action of reserved work occurs ahead of its planned period in this implementation.

## References

All definitions are local to the [model](model.mjs) and its [results](RESULTS.md); no clinical data dictionary or external standard is asserted.
