# WP009 — Inverse capacity planning and a workforce ceiling

AI-assisted working note, 30 November 2026. Elementary deterministic resource accounting; no novelty claim or empirical healthcare result. It extends WP007 and established demand-and-capacity methods (E227). Unreviewed.

## 1. Model and question

For a fixed finite horizon t=0,...,T let A_t be nonnegative arrivals, B_0 opening backlog, W_t a nonnegative role-limited completion bound, and K_t(g)=K_0(1+g)^t a physical completion bound with fixed initial K_0>0 and growth g>=0. Suppose the workforce bound is independent of g. Define C_t(g)=min(W_t,K_t(g)) and

    B_(t+1)(g)=max(0,B_t(g)+A_t-C_t(g)).

Assume common demand and case mix, no abandonment, perfect fluid resource pooling, no clinical outcomes and no capacity-induced change in arrivals or workforce. The model question is whether closing backlog can fall within a specified nonnegative tolerance at the end of the horizon.

## 2. Monotonicity

For g_2>=g_1>=0, K_t(g_2)>=K_t(g_1) for every nonnegative integer t, hence C_t(g_2)>=C_t(g_1). We prove B_t(g_2)<=B_t(g_1) by induction. At t=0 backlogs are equal. If the inequality holds at t, subtract the larger capacity and add the common arrivals; the argument to max(0,.) under g_2 is no larger. The maximum is monotone, proving the next inequality. QED.

The result permits threshold search within an explicitly bounded growth interval. It does not show that growth is inexpensive or clinically feasible. If physical investment changes referrals, workforce, case mix or other capacity, the independence assumption is invalid and monotonicity need not follow.

## 3. Role-limited impossibility bound

Define relaxed capacity C*_0=min(W_0,K_0) and C*_t=W_t for t>0. For every g, C_t(g)<=C*_t. By the same induction argument, the relaxed terminal backlog is no greater than any modeled terminal backlog at finite g. If the relaxed backlog is larger than target epsilon, the target cannot be reached by increasing physical growth alone, no matter how large g.

This bound keeps the starting-year constraint, rather than assuming a future investment retroactively clears initial demand. If the relaxed bound meets the target, it does not by itself prove a finite growth rate inside a realistic investment range is feasible.

## 4. Existence of a finite threshold in this stylized setting

Because the horizon is finite and each W_t is finite, choose

    G = max(0, max over t=1,...,T of ((W_t/K_0)^(1/t)-1)).

For all t>0, K_t(G)>=W_t. At t=0, K_0 is unchanged. Therefore C_t(G)=C*_t in all periods, so the relaxed backlog is attained at a finite growth value under these assumptions. If the relaxed backlog meets epsilon, some finite g is feasible. A particular upper search range may still be too small.

The formula gives an upper bound sufficient to remove future physical constraints entirely, not the minimum growth required to meet a backlog target. It may imply unrealistic capacity. No budget or construction feasibility is represented.

## 5. Conditional threshold

On a compact interval [0,Gmax], B_(T+1)(g) is continuous because the finite recursion composes continuous operations. If B_(T+1)(0)<=epsilon, the smallest nonnegative growth in the range is zero. If the upper endpoint exceeds epsilon, none in the range is feasible. Otherwise, monotonicity and continuity establish that the feasible set is a closed upper interval with a minimum. Bisection approximates its lower endpoint.

Numerical tolerance and finite iteration error are distinct from statistical or structural uncertainty. Do not describe the output as a precise empirical target.

## 6. Empirical interpretation

A planning team could use the inverse question to identify which assumptions and constraints require further investigation before committing resources. Measure actual workload, demand, workforce stock and transition, physical slots, clinical outcomes and costs; estimate plausible dependencies and uncertainty. Compare ordinary changes and AI-assisted pathway designs.

Do not infer individual waits from aggregate backlog, or use a modeled target to change clinical eligibility. Real constraints include staffing schedules, clinical urgency, multiple episode types, physical geography and time-varying queues. Independent prospective evidence is required for a proposed intervention.

See [sensitivity and inverse analysis](../simulations/multiresource-2040/SENSITIVITY.md).
