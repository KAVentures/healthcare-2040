# WP025 — Cross-setting transitions, feedback and the receiving-capacity frontier

Preliminary mathematical note; no novelty or clinical effectiveness claim. The established background is flow conservation, open queueing networks and process rework. Our contribution here is a transparent accounting formulation for evaluating the proposed Healthcare 2040 service boundary, not a new queueing theorem.

## Model

Let external demand be λ_g obligations per period for group g. An obligation visits preparation P and acceptance A. At A, probability r_g is rejected and sent to recovery X; otherwise it visits receiving service R. At R the probability u_g of returning plus conditional extra-work probability (1-u_g)e_g sends the obligation to X. Define s_g = (1-r_g)(1-u_g)(1-e_g), the probability of accounting exit in one pass. Every recovery restarts at P. Assume a stable regime, fixed rates independent across passes for the expected visit interpretation, complete conservation, no other exit, and s_g > 0.

### Proposition 1: feedback-amplified work

The number of passes until exit has geometric expectation 1/s_g. Proof: probability of more than k passes is (1-s_g)^k for k ≥ 0; summing the geometric series gives the expectation. Expected visits per external obligation are 1/s_g to P and A, (1-r_g)/s_g to R, and (1-s_g)/s_g to X. The recovery expectation is one less than expected passes because the final pass exits. Equivalently, derive these rates from stationary balance: preparation receives external arrivals plus recovery; acceptance equals preparation; receiving equals the accepted fraction; recovery equals failed passes.

If r_g=1, u_g=1 or e_g=1, then s_g=0: positive arrivals cannot reach accounting exit. The geometric expression is undefined, not zero work. With no feedback s_g=1, there is one visit to each of P,A,R and no X visit.

### Proposition 2: necessary capacity bounds

For fixed-mix arrivals λ_g and stage capacities c_P,c_A,c_R,c_X, bounded long-run stocks require:

- Σ_g λ_g/s_g ≤ c_P and ≤ c_A;
- Σ_g λ_g(1-r_g)/s_g ≤ c_R;
- Σ_g λ_g(1-s_g)/s_g ≤ c_X.

Proof: sum period flows and divide by horizon. If stocks remain bounded, changes in stock divided by horizon tend to zero. The resulting balances give the visit rates from Proposition 1, each of which is bounded by the service capacity. These inequalities are necessary, not a stability proof for arbitrary scheduling, stochastic arrivals or network blocking. Equality allows no headroom; practical resilience needs additional conditions. If λ_g=αw_g for fixed nonnegative weights summing to one, an upper bound on α is the minimum capacity divided by its respective weighted visit coefficient. A zero coefficient imposes no restriction from that stage. This is a fixed-mix bound, not an allocation recommendation.

### Proposition 3: local improvement is not enough

Holding rates and the other capacities fixed, increasing c_P cannot increase the upper bound when a different stage is binding. Proof: the minimum of the other unchanged bounds is already no larger than the preparation bound. This establishes only the ceiling; finite-horizon completion, delay distribution or resilience may still change. In particular, if receiving capacity is zero and arrivals are positive, no obligation exits even when preparation is arbitrarily fast.

Reducing rejection can move pressure to receiving service. The absolute receiving visits per completed obligation equal 1/[(1-u_g)(1-e_g)], independent of r_g under these exact assumptions. Thus reducing r_g reduces preparation, acceptance and recovery burden but does not reduce required receiving work per eventual exit. When more obligations reach receiving in a transient period, its stock may grow. This distinction prevents a common misreading of rejection reduction as a receiving-capacity substitute.

### Proposition 4: identification limits

In a finite interval, new obligations plus opening stock equal completed obligations plus closing stock, if the perimeter has no other exits. Comparing only a count of sent or accepted requests leaves completion and closing stocks unidentified. For example, 100 accepted obligations with 0 opening stock can yield 100 completions and 0 closing stock or 30 completions and 70 closing stock. Identical accepted counts do not identify actual receiving work, safety or patient benefit.

If an empirical system allows death, cancellation, lost contact, refusal or transfer outside the perimeter, add those categories with distinct meanings; do not code them as success. A reopened obligation must have a stable identity or an explicit link to the original event. Concurrent obligations require a different patient-level mapping; summing obligations is not summing patients.

## Numerical experiment and disconfirmation

The [laboratory](../simulations/transition-interface/README.md) implements finite weekly fluid stocks with delayed stage transfers and group-specific assumptions. It verifies conservation and explores one-factor, joint, outage and surge configurations. The numerical experiment is not a test of the propositions in all settings, nor an estimate of actual outcomes. To disconfirm the usefulness of the model, compare it with a simpler local model on independently reconciled data; examine error by stage and group, work measurement, alternative explanations and patient outcomes. Abandon or revise it if its assumptions fail. For actual transitions, clinical appropriateness and patient preference are constraints, not terms to optimize away.
