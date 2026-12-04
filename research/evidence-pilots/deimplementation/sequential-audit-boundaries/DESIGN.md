# Design comparison and decision scope

The experiment crosses eight roster sizes, three null-count thresholds defined by ceiling of 10%, 25%, and 40% of N, two horizons (half or all of N), three look schedules, two nominal risk limits (1/20 and 1/100), three statistical methods, every possible true K, and three deterministic conservative-label inflation settings. These percentages are synthetic test inputs, not recommended clinical tolerances.

The every-prefix schedule looks at every review; the four-review schedule looks after every fourth review and at the horizon; the three-look schedule uses ceilings of one-third and two-thirds of H and H. At small horizons, some schedules may coincide. They are distinct declared design policies, not independent samples. This is not a randomized comparison of clinical workflows.

## Selection before data

A service must register the count threshold, frame, time horizon, look schedule, reference definition and risk budget before accessing sample results. Selecting the most favorable design after outcomes are visible invalidates the advertised risk limit. A pilot may compare designs prospectively using synthetic or properly separated development data; validation must use untouched cases or a new registered design with explicitly accounted error.

A change to the frame, outcome, threshold, model version, cohort membership, or adjudication method can invalidate the original guarantee. A changed design is not a free statistical restart. Prior safety events and unsatisfied care obligations remain actionable.

## Objective choice

A high certification probability when K is below the gate is desirable only conditional on the gate being clinically legitimate. A low mean review workload can coexist with poor power, especially if a short horizon ends without certification. Compare certification probability, expected workload, horizon non-certification probability, review cost and equity jointly. The exact spending algorithm uses a greedy boundary and does not optimize expected work globally; it may spend early in a way that sacrifices future power.

A census with definitive labels can resolve the frame count; a census with uncertain labels need not. No statistical design compensates for incomplete clinical records or lack of a suitable endpoint.

## Limits

The grid does not model variable review duration, sampling clustered by clinician, unavailable records changing over time, workload interference, repeated assessment of overlapping groups, multi-outcome severity, or causal differences between AI and non-AI workflows. It does not estimate a frequency of clinical failures. The numerical study supports implementation research questions, not real-world staffing or procurement decisions.
