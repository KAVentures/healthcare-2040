# Illustrative investment results

No empirical inputs. Monetary units and additional completed service opportunities are invented. The portfolio names are shorthand for fictional projects. No scenario probabilities or clinical priorities are supplied.

| Budget | Feasible portfolios | Maximin portfolio | Worst modeled value | Minimax-regret portfolio | Maximum regret |
|---:|---:|---|---:|---|---:|
| 60 | 12 | ordinary+response | 340 | ordinary+response | 0 |
| 80 | 19 | documentation+ordinary+response | 380 | documentation+ordinary+response | 0 |
| 100 | 24 | documentation+ordinary+response | 380 | agent+interface+ordinary | 180 |
| 120 | 28 | documentation+ordinary+response | 380 | agent+interface+ordinary+response | 20 |
| 140 | 30 | documentation+ordinary+response | 380 | agent+interface+ordinary+response | 20 |

## Budget 100: compare the selected portfolios

| Criterion | Portfolio | Cost: rapid / uneven / constrained | Value: rapid / uneven / constrained | Worst value | Max regret |
|---|---|---|---|---:|---:|
| Maximin | documentation+ordinary+response | 63 / 70 / 77 | 460 / 425 / 380 | 380 | 320 |
| Minimax regret | agent+interface+ordinary | 65 / 75 / 85 | 600 / 340 / 200 | 200 | 180 |

The scenario-specific best values among robust-feasible portfolios are 780, 425, 380. The criteria differ in what they protect. A favorable rapid scenario does not justify violating the constrained-scenario budget. An apparently valuable research-only candidate is excluded irrespective of score. The interaction between agent and receiving capacity is an assumed effect rather than an observed relationship.

All 113 feasible budget–portfolio combinations in the five budget cases are retained in results.json, including repeated portfolios across budgets. These are enumerated possibilities, not independent observations or probabilities. Do not infer a recommended real investment from their counts or selected names.

Python code and tests were authored but not executed; scenario arithmetic was executed separately in JavaScript. Independent verification and empirical calibration remain outstanding.
