# WP019 — Dynamic affordability and the distinction between workforce need and employment

30 November 2026. AI-assisted methodological note. Established stock-flow and capacity accounting, not a novel theorem, national forecast or clinical staffing rule. Extends WP002, WP007, WP009 and WP013.

## 1. Annual stocks and flows

For a fixed homogeneous service let N_it be paid FTE in role i at the start of year t, e_it an assumed exit proportion and b_it entrants. Then N_i,t+1=(1-e_it)N_it+b_it. Let h_it>0 be effective work hours per episode, H_it>0 productive hours per paid FTE, and K_t physical service capacity. Arrivals A_t and opening backlog B_t are nonnegative. The fluid output is

    Q_t = min(B_t+A_t, K_t, min_i N_it H_it/h_it)
    B_(t+1) = B_t+A_t-Q_t.

With no abandonment and exact fluid arithmetic, summing over years gives

    sum_t Q_t = B_0 + sum_t A_t - B_(T+1).

The identity makes it impossible to count a cleared backlog as new demand in the same perimeter. A real service needs to model attrition, re-referrals, changes in eligibility, waiting outside the list, repeated episodes and patient outcomes. A queue of homogeneous annual opportunities is not a clinical triage policy.

## 2. Workforce need is not workforce employment

The resource requirement for current-year arrivals alone is R_it=A_t h_it/H_it. A reduction in h_it reduces R_it at fixed arrivals. It does not change paid FTE N_it under the stock equation, unless actual entrants or exits change. If A_t grows faster than h_it falls, R_it may increase even with improved productivity. Neither R_it nor N_it alone determines timely care: backlog and other resources matter.

For a fixed target Q, reducing one role's work does not relax an independently binding physical capacity or another role's capacity. Conversely, funding additional physical slots without enough staff can increase costs without output. This is the familiar bottleneck mechanism, not proof of any country's staffing need.

## 3. Expenditure and conditional break-even

Let W_t paid availability cost, F_t other fixed and physical availability expenditure, v_t variable cost per completion, and I_t AI and transition expenditure. Then

    E_t=W_t+F_t+v_t Q_t+I_t.

For two scenarios with positive Q, write average cost c=E/Q. E_new<E_old exactly when c_new/c_old < Q_old/Q_new (assuming positive old cost). Thus if output rises 25%, average cost must fall by more than 20% for total spending to decline. Equality leaves expenditure unchanged. This is a unit-cost identity, not a forecast of the price elasticity of care.

A shift in actual staff costs is distinct from released time. Any assumed exit or entry path should be justified independently; do not make a workforce cut an automatic result of a task model. Real cost-effectiveness requires meaningful outcomes, price year, perspective and opportunity cost.

## 4. Cohort outcomes without counting the same person-year twice

For the incident cohort of A_t service opportunities, let T_t be completed within the arrival year. Suppose externally supplied outcome probabilities p_t and u_t apply to timely and not-timely groups, respectively, for a defined endpoint. The expected number is T_t p_t+(A_t-T_t)u_t. Under fixed A,p,u and a stipulated change in T, the modeled difference is (u-p) times the increase in T, with orientation determined by the endpoint. This is conditional accounting, not causal identification: selection, delay severity, case mix and clinical effects may vary with the service. In particular, completion within a calendar year is not necessarily timely in a clinical sense.

Do not apply the formula repeatedly to the entire backlog and sum the outcomes as if they were new independent patients. If one person can have multiple episodes or subsequent outcomes, use an appropriate longitudinal health model and avoid double counting.

## 5. Application and empirical validation

The companion annual model compares five technology/resource scenarios and 81 parameter combinations. All inputs are fictional. Real calibration requires longitudinal eligible arrivals, actual work per role, paid stock, productivity, physical capacity, full costs and clinical follow-up. Validate baseline out of sample before using alternative trajectories. Study policy response and demand separately from technical capability. Present uncertainty rather than a single 2040 number.
