# Synthetic 2026–2040 transition scenarios

Research prototype for #5–7 and #20. **Not a forecast, calibrated healthcare model, estimate of national expenditure, staffing recommendation or clinical authorization.** No real patient or institution data. Standard-library Python; execution tests are supplied but not run in this session.

```sh
python research/simulations/transition/model.py
python -m unittest discover -s research/simulations/transition -p 'test_*.py'
```

## Model boundary

One hypothetical service and one composite appropriate episode. Year-end backlog is an accounting stock, not an estimate of individual waiting times. No abandonment, reprioritization, new access routes, variation within a year, clinical case mix or patient outcomes. Demand already includes defined arrivals to the service; induced demand can be added as a scenario assumption but is not estimated.

The baseline has synthetic annual demand of 100,000 episodes, 5,000 initial backlog, 100,000 productive staff-hours, one baseline staff-hour per episode and 100,000 downstream slots. Cash costs use abstract constant-price units. Growth and AI parameters are invented to demonstrate mechanisms. No OECD or WHO statistic is used as a model calibration.

## Task-level accounting

Baseline hours/episode are divided into eligible and other work. Adoption is the fraction of episodes using a tool, success the fraction of uses delivering the assumed saving, and time reduction the fraction of eligible work removed on successful uses. Review and rework are additional hours per use. Their difference gives net release per episode. If net release is negative, extra work increases the required hours.

For positive release, only the specified fraction allocated to extra service reduces hours required for capacity. The remaining release is retained for other noncash benefits. No assumed payroll cuts. The same hour cannot be counted as both additional care and cash savings. This approximation represents an average work requirement and assumes freed time is usable within the same resource pool.

## Capacity and backlog

For year t, staff capacity = productive hours / effective staff-hours per episode. Completions are bounded by available demand (arrivals plus prior backlog), staff capacity and downstream capacity. Backlog = available demand minus completions. All quantities are expected counts, not integer simulation events.

A reporting-only accounting proxy for staff time does not establish actual productivity or quality. Holding clinical outcomes fixed is an assumption, not evidence.

## Cost

The model includes annual staff-hour expenditure (based on available staffed hours), variable downstream cost per completion, incremental AI cost per use, and fixed programme costs. It reports real spending and an illustrative cost per completion. More appropriate completed care may raise total cost. No QALYs, patient financial protection, payer-provider transfers, capital depreciation or national GDP are modeled. See the separate financing model for budget-impact concepts.

## Scenarios

- Reference: no AI, conventional workforce and downstream growth.
- Constrained: slower adoption and small net time gains.
- Uneven: substantial task capability, but downstream capacity unchanged relative to reference.
- Accelerated: stronger task gains and complementary receiving capacity.
- Demand pressure: accelerated assumptions plus higher growth in demand.
- High oversight: accelerated assumptions plus larger review/rework burden.

Adoption and fixed programme cost linearly ramp from 2026 to 2040; conditional per-use performance, overhead and unit cost are held constant within each scenario. This is a transparent interpolation, not a learning curve or estimated future model progress. The reference comparator has the same underlying demand and workforce growth except where a scenario explicitly changes them. A scenario difference is a conditional model contrast, not an observed causal effect.

## Next steps

Run and independently verify the code; replace synthetic inputs with locally sourced ranges; model multiple workforce roles and physical constraints; include stage-specific adoption, costs and quality; use validated queue models for wait distributions; study subgroup effects and patient outcomes; perform uncertainty and alternative-model sensitivity analysis. Publish negative findings and avoid presenting projections as fact.


See the [worked illustrative results](ILLUSTRATIVE_RESULTS.md) and [CSV](illustrative-results.csv), independently reproduced arithmetically during editorial preparation. Python execution remains pending.
