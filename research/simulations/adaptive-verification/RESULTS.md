# Executed adaptive-acquisition experiment

The corrected shared calculation was rerun in a strict JavaScript evaluation context. Its summary, observation trees and four complete CSVs matched the previously generated outputs byte for byte as text. No Node filesystem wrapper or repository CI was independently executed.

| Quantity | Count |
|---|---:|
| Pathway simulations across eight activation times | 62,208 |
| Simulated daily periods | 1,741,824 |
| Pathway accounting assertions | 22,643,712 |
| Prefix nonanticipation assertions | 54,016 |
| Matched design combinations | 1,920 |
| Regime-design rows | 11,520 |
| Optimizer calls | 36,800 |
| Candidate terminal options examined | 3,034,368 |
| Candidate scenario-edge visits, including early rejection | 26,473,088 |
| Gate-rejected candidate options | 621,240 |
| Cached list hits | 12,308,480 |
| Hierarchical threshold passes | 1,595,220 |
| Direct selected terminal-edge checks | 2,252,800 |
| Objective relation checks | 49,920 |
| Independent whole-tree enumeration comparisons | 12 |
| Complete reference policy vectors enumerated | 135,196 |
| Observation projection checks | 27 |

All executed assertions passed. The counts measure repeated synthetic computations, not independent samples. The design grid crosses four initial times, two verification lags, five budgets (3, 5, 7, 9, 12), two group tolerances (0, 2), two prefix settings, two loss weight pairs (1,1 and 5,3), two initial fees (0,1), and three query fees (0,1,2). Six regimes share each matched design and scenario oracle.

## Primary regret comparisons

Each regime has 1,920 rows. Better means strictly smaller primary worst-case regret; it does not mean improved clinical outcomes.

| Regime | Better than unpaid blind | Tied / worse than unpaid blind | Better than no-verify | Better than always-verify | Better than both fixed alternatives |
|---|---:|---:|---:|---:|---:|
| Universal independent | 272 | 1,104 / 544 | 352 | 852 | 0 |
| Universal shared | 0 | 1,344 / 576 | 0 | 928 | 0 |
| Selective independent | 272 | 1,104 / 544 | 352 | 860 | 8 |
| Selective shared | 0 | 1,344 / 576 | 0 | 928 | 0 |
| Coarse complement | 444 | 940 / 536 | 348 | 960 | 88 |
| Selective error independent | 272 | 1,104 / 544 | 352 | 856 | 4 |

Adaptive was never worse than either fixed alternative, as required by policy-space inclusion. It was strictly better than both in 100 rows and better than no-verify in 1,404 rows. No shared-failure row was strictly better than no-verify. The cost of the initial measurement remains consequential even when the backup is optional.

## Selected verification modes

| Regime | Never request | Request in some first labels | Request in every first label |
|---|---:|---:|---:|
| Universal independent | 1,568 | 352 | 0 |
| Universal shared | 1,920 | 0 | 0 |
| Selective independent | 1,568 | 352 | 0 |
| Selective shared | 1,920 | 0 | 0 |
| Coarse complement | 1,572 | 312 | 36 |
| Selective error independent | 1,568 | 232 | 120 |

These are label counts of selected deterministic policies, not frequencies of actual requests. Mode ties favor stop, then defer, then verify only after optimizing regret, absolute loss and maximum path cost. A different tie rule may produce different mode counts without changing the objective.

## Worked extreme and counterexamples

The strongest adaptive improvement over the better fixed alternative occurred in the coarse-complement regime: initial day 3, verification lag 3, budget 7, tolerance 0, prefix gate off, weights 5/3, initial fee 1 and query fee 0. Unpaid blind regret was 4,971; paid blind and no-verify 6,410; always-verify 5,715; adaptive 4,383. Its first-label plan was 0: stop with final mask 24; 1: verify and choose mask 20 for z=0 or 24 for z=1. The advantage over the better fixed alternative was 1,332 proxy units.

For selective independent measurement, initial day 3, lag 3, budget 3, zero fees and tolerance, prefix gate off, weights 5/3: no-verify 3,694, always-verify 2,551, adaptive 2,386. The improvement over both fixed alternatives was 165 units. A similar selected example exists for selective error independent.

Maximum modeled benefit versus no-verify was 4,337 proxy units in each of the four nonshared regimes. Maximum regret penalty versus unpaid blind was 3,039 in every regime. Do not select only favorable extremes; the full paired tables retain neutral and unfavorable results.

The universal shared result follows from the common possible missing path; the selective shared result is specific to this grid. The perfect backup models are intentionally optimistic. They do not model real reference availability or errors. No clinical safety or financial return is inferred.
