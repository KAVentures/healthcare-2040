# Working note — frozen denominators, delayed outcomes and the missingness frontier

AI-assisted methodological note, 1 December 2026. Extends the project's [panel denominator note](027-panel-denominators.md), [public-health representativeness note](039-public-health-representativeness.md) and deployment evaluation programme. Elementary finite binary accounting; no claim of mathematical novelty or empirical clinical validity.

## 1. Distinguish the question from the records available

For a fixed declared roster, let assignment arm a and observation-window end w_i be defined before interpreting outcomes. At cutoff t, the mature assigned cohort M_a(t) contains units in arm a with w_i <= t. Recorded exposure need not equal assignment. A descriptive contrast across assigned arms is distinct from a comparison of actual exposure groups. Neither is automatically causal: the assignment mechanism, interference, measurement, missingness and endpoint meaning must be addressed independently.

The cohort and windows are fixed in the prototype. This is not a general model of rolling accrual, time-to-event outcomes or censoring. The mature cohorts at successive cutoffs can differ. The evaluation must not interpret a premature lack of mature records as evidence of absence of harm.

## 2. Finite missing-outcome bounds

For a mature binary endpoint let n be the number of units, p the adjudicated positive count, q the adjudicated negative count and m=n-p-q the unresolved count. For n>0, the complete-case proportion is p/(p+q) when p+q>0. The whole mature-cohort proportion must lie in

    [p/n, (p+m)/n].

Proof: every unresolved value is either zero or one in this finite binary construction. Its total contribution lies between zero and m. Both endpoints are attainable when no additional restriction is imposed, by assigning all unresolved units zero or all one. The bound is a hull of feasible discrete proportions, not a confidence interval. If n=0 no proportion is defined.

For a candidate arm c and reference arm r, the candidate-minus-reference contrast is contained in

    [L_c-U_r, U_c-L_r].

The extremes are attainable under unrestricted binary completion in disjoint assigned cohorts: choose the candidate's minimizing completion and reference's maximizing completion for the lower bound, and reverse those choices for the upper bound. These are descriptive bounds on finite cohort proportions; causal identification and sampling uncertainty are different questions. A bound entirely positive does not itself justify clinical adoption.

## 3. Revisions and recording time

An event can describe an observation within a registered window but be recorded after its end. At historical cutoff t, the available information set includes only records recorded by t. A revision must identify the preceding record for the same unit/endpoint. If a valid adjudication is retracted, the current value returns to unknown rather than being replaced with an assumed opposite.

Consider two valid event histories that have identical prefixes through cutoff t and differ only in later records. A deterministic report using the frozen registration and that prefix is identical for both histories. This is a property of the specified recording model, not proof of actual event completeness or authenticity. Real systems need version retention, integrity protection, legitimate correction handling and independent reconciliation.

## 4. Example and interpretation

The [prototype](../../implementation/deployment/outcome-accountability/README.md) contains 24 invented units. At the final cutoff, ordinary has six positive outcomes among ten known of 12 mature units; candidate has five positive among six known of 12 mature. Complete-case proportions are 60% and 83.3%, respectively. The mature-cohort candidate-minus-reference interval is −25 to +41.7 percentage points. The known-case contrast is positive, while the possible complete-cohort contrast spans both signs.

For a longer binary harm window, the earlier cutoff has no mature units. At the final cutoff each arm has one positive and three unresolved among 12 mature units. Equal observed proportions do not identify equal complete-cohort harm. Difference bounds are −25 to +25 percentage points. This example demonstrates a mechanism; it is not evidence that an actual AI intervention helps or harms patients.

## 5. Extensions and independent review

Further work should distinguish enrollment eligibility from assignment and actual treatment, predeclare estimands for withdrawal and death, account for clustering, time-to-event outcomes and interference, and study differential observation using independently verified data. Prespecified sensitivity assumptions may narrow the bounds but require substantive justification. Report absolute harm and benefit endpoints independently. A finite accounting invariant is not a scientific approval criterion.

## References

Project-derived methodology: [panel denominators](027-panel-denominators.md), [representativeness](039-public-health-representativeness.md), [implementation model](../../implementation/deployment/outcome-accountability/model.mjs), [results](../../implementation/deployment/outcome-accountability/RESULTS.md). The proofs above are elementary derivations from the declared assumptions. No external empirical claim or novelty claim is made.
