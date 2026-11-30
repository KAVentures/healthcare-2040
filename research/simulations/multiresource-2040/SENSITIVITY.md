# Inverse planning and stress tests for the 2040 transition

**Synthetic model, not a forecast or policy target.** The calculations in these tables were produced in JavaScript using the published model equations. The corresponding Python code and test definitions have not been executed. All scenarios retain the same invented starting service and episode mix.

## 1. Factorial comparison

The original scenario set compares cognition-only and physical-only improvements, and their combination. At terminal year the arithmetic interaction contrast, joint minus cognition-only minus physical-only plus reference, is 20,383 completed episodes. Across the 15 annual periods it is 128,619 completed episodes. These are model interactions, not causal estimates. The four configurations share the workforce and demand assumptions and differ in technology and physical growth, with corresponding programme costs.

## 2. Sensitivity grid

Vary terminal additional demand (0% or 12%), review burden (1, 3 or 6 times the assumed low-review configuration), annual exit-rate improvement at the end of the ramp (0, 0.6 or 1.2 percentage points in each role), and annual physical growth (0.7%, 2%, 2.8%, 4%). The 72 combinations are not equally likely states of the world. Counting them is not probability estimation.

| Additional demand | Review multiplier | Cases clearing to ≤1 episode | Minimum closing backlog | Maximum closing backlog |
|---:|---:|---:|---:|---:|
| 0.00% | 1× | 3/12 | 0 | 307,253 |
| 0.00% | 3× | 0/12 | 235 | 307,253 |
| 0.00% | 6× | 0/12 | 58,878 | 307,253 |
| 12.00% | 1× | 0/12 | 87,364 | 446,467 |
| 12.00% | 3× | 0/12 | 132,246 | 446,467 |
| 12.00% | 6× | 0/12 | 198,092 | 446,467 |

3 of the chosen 72 scenarios clear the backlog to within one synthetic episode. The counts depend entirely on the grid, chosen outcome and modeling assumptions. Full results include annual and cumulative completions, costs and terminal binding resource in [sensitivity.csv](sensitivity.csv).

## 3. Inverse analysis

Rather than ask what happens under one selected growth rate, ask which constant annual physical growth would be required to clear the synthetic backlog by 2040, keeping role work, recruitment, retention and demand fixed in each row. This is a feasibility question, not economic optimization.

Relax the physical resource after the fixed initial year, yielding a lower bound on closing backlog based on workforce capacity alone. If that lower bound exceeds one episode, no later physical expansion alone can clear the backlog within this model. Otherwise use monotone bisection over 0–10% constant annual physical growth, if the upper limit supports the target.

| Added demand | Review | Exit improvement | Role-only lower bound on backlog | Minimum physical growth | Status |
|---:|---:|---:|---:|---:|---|
| 0.00% | 1× | 0.00% | 7,195 | — | role ceiling prevents clearance |
| 0.00% | 1× | 0.60% | 0 | 2.98% | conditional threshold |
| 0.00% | 1× | 1.20% | 0 | 2.79% | conditional threshold |
| 0.00% | 3× | 0.00% | 38,009 | — | role ceiling prevents clearance |
| 0.00% | 3× | 0.60% | 16,578 | — | role ceiling prevents clearance |
| 0.00% | 3× | 1.20% | 235 | — | role ceiling prevents clearance |
| 0.00% | 6× | 0.00% | 101,780 | — | role ceiling prevents clearance |
| 0.00% | 6× | 0.60% | 77,799 | — | role ceiling prevents clearance |
| 0.00% | 6× | 1.20% | 53,320 | — | role ceiling prevents clearance |
| 12.00% | 1× | 0.00% | 124,112 | — | role ceiling prevents clearance |
| 12.00% | 1× | 0.60% | 98,154 | — | role ceiling prevents clearance |
| 12.00% | 1× | 1.20% | 71,653 | — | role ceiling prevents clearance |
| 12.00% | 3× | 0.00% | 172,125 | — | role ceiling prevents clearance |
| 12.00% | 3× | 0.60% | 146,997 | — | role ceiling prevents clearance |
| 12.00% | 3× | 1.20% | 121,345 | — | role ceiling prevents clearance |
| 12.00% | 6× | 0.00% | 240,994 | — | role ceiling prevents clearance |
| 12.00% | 6× | 0.60% | 217,013 | — | role ceiling prevents clearance |
| 12.00% | 6× | 1.20% | 192,534 | — | role ceiling prevents clearance |

Values are rounded. A displayed threshold is not an empirically required healthcare investment rate. The exact computed values and status are in [inverse-results.csv](inverse-results.csv). If a threshold is absent because the workforce ceiling binds, additional physical investment alone cannot achieve the selected target under that row's assumptions; change work, workforce or demand assumptions only when justified.

## 4. Interpretation

A national plan should not fix a physical investment target before determining whether professional capacity can use it. Conversely, technical productivity cannot help an episode when the required treatment capacity is absent. The frontier can move repeatedly as capabilities, demand and staffing change. Build an adaptable portfolio.

A one-episode tolerance avoids floating point boundary issues and has no clinical meaning. Backlog clearance is not equivalent to timely appropriate care, and no safety, quality or patient-level waiting outcomes are modeled. The search omits capital financing, implementation lead times, resource incompatibility, and a realistic workforce training pipeline. The physical growth rate is an abstract capacity parameter, not spending growth.

## Reproduction

    python research/simulations/multiresource-2040/sensitivity.py
    python research/simulations/multiresource-2040/sensitivity.py --inverse

Compare outputs with the supplied CSVs. The mathematical monotonicity argument is in [WP009](../../working-papers/009-inverse-capacity-planning.md). Empirical calibration and independent verification remain outstanding.
