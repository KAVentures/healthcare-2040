# WP008 — Coverage expansion and population outcomes

AI-assisted mathematical note, 30 November 2026. Unreviewed, no novelty claim or empirical clinical estimate. The note uses elementary probability accounting, not an actual health-economic decision model.

## 1. The endpoint must have a population denominator

Take a defined eligible cohort of N people and a fixed follow-up window. Let c be the proportion completing a specified service, p the conditional probability of a defined favorable endpoint among completers, and u the conditional probability among noncompleters. Then

    P = c p + (1-c) u.

This is the law of total probability, not an independence or causal assumption. A noncompleter may receive appropriate care elsewhere, recover without the indexed service, or remain in need. The endpoint must be measured for the whole cohort; do not treat absent data as unfavorable or favorable outcomes.

If the endpoint is an adverse event, use the same accounting with a different probability and direction of benefit. Outcome probabilities refer to actual follow-up, not model accuracy.

## 2. A threshold identity

For designs A and B, write coverage c_A and c_B, conditional probabilities p_A and p_B, and noncompletion probabilities u_A and u_B. Their difference is

    P_B - P_A =
      (c_B-c_A)(p_A-u_A)
      + c_B(p_B-p_A)
      + (1-c_B)(u_B-u_A).

Proof: expand the right side and cancel terms. QED.

The first term is an arithmetic contrast evaluated at A's conditional rates, the second is a changed completion-branch rate, and the third is a changed noncompletion-branch rate. This decomposition is not a causal mediation analysis because selection into completion can change.

If u_B=u_A=u and c_B>0, a nonnegative difference requires

    p_B >= u + (c_A/c_B)(p_A-u).

When p_A>u and c_B>c_A, the threshold is below p_A. That mathematical fact does not authorize a lower standard of care or a clinically inferior service. It merely shows why whole-cohort outcomes and access can matter simultaneously. Subgroup harms, consent, meaningful margins, ethical requirements and clinical authorization are separate constraints.

## 3. Synthetic counterexamples

In an invented cohort, c_A=.60, p_A=.80, u_A=.40 yields P_A=.64. If c_B=.80, p_B=.78, u_B=.40, P_B=.704. Greater completion and changed conditional outcomes accompany a higher cohort-level endpoint.

However, if c_B=.80, p_B=.65, u_B=.30, P_B=.58, lower than A despite higher completion. A receiving branch or alternative route can deteriorate. Neither example represents a particular disease, real treatment effect or acceptable harm threshold.

## 4. Missing outcomes

If a fraction m of the cohort has measured outcomes, with observed favorable rate r, then P lies in [mr,mr+1-m] absent further assumptions. This is the partial-identification result in WP004. Conditional branch rates may also be missing or measured differently. Use appropriate causal and statistical methods for the actual study; do not assume unobserved patients resemble respondents.

## 5. Beyond one endpoint

A real health-economic model may include time-dependent health states, multiple competing outcomes, recurrence, treatment harms, quality of life and costs. ISPOR-SMDM guidance E231 is established prior art. A valid population-health projection needs disease-specific causal effects, meaningful follow-up, alternative care, mortality, patient preferences, distribution and uncertainty. No QALY, life expectancy, population mortality or disease-specific treatment outcome is estimated here.

The value of this simple model is to expose the denominator and avoid turning process metrics into patient benefit. The companion code checks arithmetic and permits sensitivity analysis over explicitly invented probabilities. The financial or clinical eligibility of a service must be established independently.

## 6. Research hypothesis

An access-oriented service redesign may improve whole-cohort outcomes even when user-only metrics do not improve, or fail despite impressive user-only metrics. Test with prespecified population endpoints, actual comparator, independent review and sufficient follow-up. Include both nonusers and alternative routes, and distinguish effects from changes in who completes care. A negative finding is a valid result.
