# Field record and implementation decision

All fields are proposed; no personal records are requested or stored here.

| Field | Definition | Failure handling |
|---|---|---|
| cluster_key | stable pseudonymous dependence unit | investigate shared dependencies |
| allocation_unit | unit assigned to arm | reject ambiguous assignment |
| pair_key | fixed matching unit if used | preserve pair membership |
| frozen_n | eligible roster size before assignment | record corrections and changes |
| observed_o | recorded mature outcome labels | unknown stays unknown |
| positive_h | observed event labels | independent verification |
| fp_upper | supported false-positive count ceiling | no unsupported budget |
| fn_upper | supported false-negative count ceiling | no unsupported budget |
| sample_positive | independently verified positive labels | preserve audit denominator |
| sample_negative | independently verified negative labels | preserve audit denominator |
| errors_found | actual detected audit errors by stratum | zero-error method blocked if positive |
| audit_alpha | allocated family component | separate audit from inference |
| exposure_version | model, policy, context and integration | review changes |
| reference_rubric | independent clinical outcome definition | version and disagreement log |
| outcome_cutoff | fixed endpoint maturity date | unresolved if not mature |
| restoration_owner | accountable service | escalate unresolved |
| receiving_acceptance | accepted transfer | not completion |
| completed_care | independently verified actual care | reopen contradictions |
| ordinary_displaced | resource and service shortfall | separate from savings |
| group_key | approved access subgroup | protect privacy |

## Independent gates

1. Clinical endpoint and indication rule valid.
2. Frozen roster, allocation and weighting defined.
3. Independent outcome ascertainment and supported error budgets.
4. Dependence and design assumptions defensible.
5. Predeclared statistical decision rule and uncertainty acceptable.
6. Accessible patient reconsideration and equity assessment.
7. Staffed restoration and ordinary-care preservation.
8. Local governance and independent review.

Failure of any required gate prevents expansion. No weighted economic score can compensate for inadequate clinical safety evidence. The research model only addresses parts of gates 2–5.

## Reopening

If a correction changes the outcome roster, label error estimates or package version, preserve the original analysis, recompute affected results, and record decision-owner notification. If the corrected result is inconclusive, do not retain the earlier favorable decision by default.
