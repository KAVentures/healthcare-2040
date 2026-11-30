# WP012 — The access-financing frontier

30 November 2026. AI-assisted working note. Elementary conditional accounting and probability-free resource bounds, not a novelty claim, clinical model or recommendation for charges.

## 1. Service accounting

Let N_g denote eligible people in group g, each with one defined service opportunity. Let a_g be an externally assumed proportion initiating an evaluated digital route, and d_g the conditional fraction that completes the defined service within that route without additional human slots. For simplicity all other cases require one human service slot, including nonusers and escalations. This assumes a mutually exclusive exhaustive pathway and equal human resource needs.

Digital starts S_g=N_g a_g. Digital completions D_g=S_g d_g. Human requests R_g=N_g-D_g. With H available human slots, total human completions M=min(H,sum R_g). The fluid upper bound for complete service is Q=sum D_g+M. No clinical outcomes or suitability decisions follow.

If a fixed human capacity is saturated, each additional independently completed digital service frees one human slot's worth of demand and increases the aggregate bound by one, until all demand is served. However, each start that does not complete digitally still requires human care and can add work. The assumption of equal slots is often unrealistic for escalated cases; a real model should distinguish visit types, urgency and review time.

## 2. Distribution

Aggregate completion does not determine group-specific completion. For a group g, human completions M_g satisfy

    max(0,M-sum_{j!=g} R_j) <= M_g <= min(R_g,M).

These bounds follow from nonnegative allocations summing to M with each M_j<=R_j. Each bound can be attained in a fluid allocation with freely assignable equal slots. Neither extreme is a proposed allocation rule.

A proportional illustration M_g=M R_g/sum R_j provides one possible accounting convention, not a clinical triage policy. The corresponding group completion rate is (D_g+M_g)/N_g. Even with equal proportional access to remaining human slots, groups with unequal digital completion can have unequal total completion. Define population outcomes and access independently; do not use these formulas to choose patients.

## 3. Financing

Let F be annual fixed programme cost, x variable cost per digital start (including specified review and operational work), y variable cost per completed human service, and W fixed human availability cost. Let P_g and Z_g be direct fees per digital start and human completion, respectively. All prices and utilization are supplied externally; no price response is inferred.

    C = F + W + x sum S_g + y M
    L = sum(P_g S_g + Z_g M_g)
    B = max(0,C-L)

C is the service cost in scope, L direct-charge receipts and B the minimum outside contribution needed to cover those costs if no other funding exists. If receipts exceed costs, excess is reported separately. This does not define a fair payment or legal reimbursement rate. Human availability is not free just because there are unused slots. Costs of incomplete human attempts and downstream treatment are omitted unless explicitly added.

At fixed utilization and costs, reducing a fee by delta increases the required net funding before the zero floor by delta times the corresponding chargeable volume. Once the outside funding floor is zero, the effect on B is piecewise linear. This fixed-utilization comparative static is not a causal estimate of a fee change: actual use and access may change with fees.

## 4. A lower bound on the cost of free access

With all direct charges zero, B=C. If the proposed service covers all eligible demand in the stylized model, Q=N=sum N_g. A fixed budget b cannot fund it at those assumed costs if C>b. A lower inference price cannot change this conclusion if F+W+yM alone exceeds b. More capable automation may change M and other costs, but these require independently measured values.

A low direct charge is not sufficient for access: if H<sum R_g, some eligible service opportunities remain uncompleted even when fees are zero. Conversely, expanding staffed availability may improve completion while increasing costs. These properties distinguish affordability of the provider, financial protection of the patient, and capacity of the service.

## 5. Research

Measure actual eligible cohorts, alternative routes, case mix, digital completion, human resource needs, costs and financial burden. Evaluate patient outcomes and appropriate clinical eligibility separately. Do not treat a digital completion as health improvement or absence of clinical risk. Compare conventional access improvements, free or subsidized entry, and combined capacity investment. Assess patient preference, nonuse and adverse selection. The companion model is synthetic and uses no empirical probabilities or data.
