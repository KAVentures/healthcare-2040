# WP020 — Reach, persistence and waning in preventive services

30 November 2026. AI-assisted methodological note. Elementary state-transition and geometric-series accounting, not mathematical novelty, a medical intervention estimate or a staffing rule.

## 1. Simplified exposure arithmetic

Suppose N initially eligible people, reach a in [0,1], annual retention r in [0,1], and active relative effect e in [0,1] waning by fraction w in [0,1] each year. Under the deliberately restrictive approximation of no incident disease, death or reentry affecting the eligible stock, the active count in year t is N a r^t and the effect-weighted count is N a e [r(1-w)]^t.

Over T annual periods the sum is N a e (1-k^T)/(1-k), where k=r(1-w), for k<1; for k=1 it is N a e T. This is simply the finite geometric series. The sum is an exposure-effect index, not events prevented or QALYs. It assumes retained participants and the effect operate as specified; real persistence can be informative, and participant composition can change.

Two configurations with identical e can reverse their initial reach ranking over a sufficiently long horizon if their retention and waning differ. For example, a=.70,k=.40 yields a larger first-year index than a=.40,k=.90 but a smaller infinite-horizon index, respectively .70/.60 versus .40/.10, ignoring the common factor Ne. No empirical claim follows. For actual outcomes, use an appropriate causal model.

## 2. Closed-cohort state transitions

Let A_t active disease-free, U_t inactive disease-free, D_t living with incident disease, X_t dead. Let q be the conditional annual baseline incidence after survival, m0 and m1 annual death probabilities in the two living states. Define e_t=e(1-w)^t, i_A=A_t(1-m0)q(1-e_t), i_U=U_t(1-m0)q.

Then

    A_(t+1) = r[A_t(1-m0)-i_A]
    U_(t+1) = U_t(1-m0)-i_U + (1-r)[A_t(1-m0)-i_A]
    D_(t+1) = (1-m1)D_t + i_A+i_U
    X_(t+1) = X_t + m0(A_t+U_t) + m1 D_t.

Initial A_0=Na, U_0=N(1-a), D_0=X_0=0. All states remain nonnegative with probability inputs in [0,1]. Summing the four recurrences cancels incident transfers, dropout transfers and mortality transfers, preserving N. Cumulative incidence is sum(i_A+i_U), not the number currently living with disease. Death is a competing exit; a lower observed incidence alone is not necessarily desirable if mortality differs. Here death inputs are common but disease-state occupancy changes.

## 3. Expenditure ledger

Let c_A be annual active programme expenditure per person, c_D the incremental annual disease-state cost and F the setup cost. Starting-cycle expenditure is c_A A_t+c_D D_t+F 1(t=0). Discount by (1+d)^t for nonnegative d. Common omitted costs cancel only if genuinely equal. This is a limited modeled ledger, not total healthcare cost. Disease-free time is approximated by sum(A_t+U_t); no health utility weights are assigned. A true economic evaluation should justify perspective, comparator, time horizon, discounting, clinical outcomes, adverse effects, resource costs and uncertainty.

## 4. Falsification and empirical work

A more accessible programme may have lower retention, diminished effects, different baseline risk among participants, new burden or adverse consequences. A model that assumes equal effects cannot resolve these questions. Estimate effects through appropriate comparative evidence and follow-up; do not use a historical hazard ratio as a constant risk multiplier without justification. Model nonuse, residual effects, competing risks, heterogeneity, reentry and costs when data warrant. Evaluate prediction against held-out cohorts and independently review clinical assumptions.

The synthetic laboratory illustrates how high reach and durability differ and includes a no-effect scenario. It does not show that an AI programme prevents disease, saves money, or should be adopted.
