# Protocol concept: conditional 2040 transition scenarios

Draft for #5–7 and #20. Synthetic scenario analysis is not a forecast or empirical causal study.

## Question

How sensitive are possible healthcare capacity, backlog and spending trajectories to assumptions about task-level time reduction, adoption, verification burden, workforce supply, demand growth, downstream capacity, allocation of released time and AI operating cost?

## Comparators

Use a reference pathway with conventional changes and a common baseline, an accelerated AI-capability/assurance scenario, an uneven scenario and a constrained scenario. Document that scenario names describe assumptions, not probabilities. Include a conventional improvement-only alternative and cases where additional demand or physical constraints offset productivity gains.

## Model design

Define productive workforce hours per resource and task, demand arrivals, existing backlog, work per appropriate episode, downstream capacity, time-allocation fractions, unit costs, and adoption/assurance overhead. Use consistent units and a fixed period. Constrain output by all binding resources; track unmet demand and unfinished work. A stock-flow backlog model cannot infer patient waiting distributions without additional queue assumptions. Include unmet demand that never enters the queue only if measured or explicitly hypothesized.

Separate released hours, actual payroll changes, noncash quality/wellbeing allocation, cost of extra care, technology spending and other expenditure. Use real price levels and a clearly specified GDP denominator when modeling a share of GDP. Do not calibrate a synthetic provider to national spending projections simply by choosing a convenient number.

## Validation

Test conservation, monotonicity only under assumptions that justify it, edge cases, no-adoption equivalence, capacity and demand bounds, allocation conservation, zero and negative net time, and deterministic reproducibility. Compare independent calculations and document execution. Obtain authorized aggregate data and test calibration/holdout periods before empirical use. Use discrete-event or other validated models for detailed waiting predictions. Include uncertainty and model structure alternatives.

## Forecasting discipline

Register scenario assumptions before examining outcomes. Distinguish empirically observed inputs, externally projected inputs, policy choices, synthetic assumptions and missing values. If forecasting is attempted later, estimate trends only from comparable data, validate on held-out periods and provide predictive intervals. Do not infer a clinical autonomy timeline from general AI benchmark trends.

## Interpretation and falsification

A scenario can show less backlog and higher expenditure, or lower cost and little change in access. These are distinct outcomes. If benefits depend on infeasible receiving capacity or unrealistic time allocation, the scenario is not an actionable plan. Clinical quality, severe harm, accessibility and lawful authority are separate gates, not represented by the capacity model. Preserve unfavorable cases and report sensitivity to key assumptions. No scenario authorizes a clinical task.
