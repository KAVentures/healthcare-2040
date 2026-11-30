# WP007 — The multi-resource capacity frontier and the workforce transition

AI-assisted mathematical note, 30 November 2026. Unreviewed; elementary accounting and operations research, not a claim of novelty or a healthcare staffing rule. See review 16 and earlier WP001–WP002.

## 1. Define the service

Consider a fixed-mix appropriate service episode requiring positive human work in roles i=1,...,m and positive physical resource quantities j=1,...,k. Let staffed productive hours H_i and physical capacities K_j be measured for a common period. Let h_i and k_j be resource requirements per episode. If all resources can be perfectly pooled over the period, a fluid upper bound for complete episodes is

    Q = min(D, min_i H_i/h_i, min_j K_j/k_j)

where D is eligible demand including the opening backlog. Real services have variation, sequencing, incompatibilities, urgency and availability constraints; the bound need not be attainable. Quality and appropriate eligibility are not derived from this formula.

## 2. Task change and review

Let f_i be the share of baseline work within a candidate task envelope, a_i uptake among episodes, s_i successful-use fraction, r_i time reduction on a successful use and v_i extra review/rework hours per attempted use. Define

    delta_i = a_i(s_i f_i r_i h_i - v_i).

Use theta_i in [0,1] as the share of positive net release available for additional care. Then

    h'_i = h_i - theta_i max(delta_i,0) + max(-delta_i,0).

Require h'_i>0. Remaining positive release can support other noncash benefits. A negative release consumes additional work. These are homogeneous expected requirements; heterogeneous care requires additional strata and resource constraints.

## 3. Necessary resource condition for a target

For q>0, the fluid target Q>=q is equivalent to D>=q, H_i>=q h'_i for every role and K_j>=q k_j for every physical resource. This follows directly by taking each term in the minimum. It is not sufficient for real scheduling or clinical outcomes.

If a role's baseline H_i/h_i is below q and the other resources can support q, its effective hours must fall to at most H_i/q. For positive net release and theta_i>0, this requires

    delta_i >= (h_i - H_i/q)/theta_i.

Substitute the task equation to expose the needed eligible share, adoption, success, time reduction and review burden. If the right side exceeds the maximum feasible release, technology alone cannot meet this target under the model. Increase staffed hours, change the pathway appropriately, revise demand assumptions or choose another target. Do not change clinical criteria to force mathematical feasibility.

## 4. Workforce stock and productive hours

Let N_it be full-time-equivalent workforce, e_it an externally assumed annual exit fraction, and b_it entrants or net new FTE additions excluding exits already counted. A stock model is

    N_i,t+1 = (1-e_it)N_it + b_it.

Available service hours are N_it times productive hours per FTE times a retained service fraction after a defined reserve. A reserve is not unused or wasted capacity; it may support peaks, training, other obligations or resilience. Do not count the same deduction twice.

The steady FTE stock for constant e>0 and b is b/e. Proof: set N_next=N and solve eN=b. This equilibrium is not a forecast of training, migration or retention. If e=0 and b>0, the stock grows linearly instead. A change in retention has a cumulative effect on stock independent of task efficiency. Workforce exits and entry are empirical inputs, not functions inferred from AI use.

## 5. Backlog conservation and clearance

For period arrivals A_t, opening backlog B_t and completed episodes Q_t, assuming no abandonment, transfers, removals or other exits,

    B_(t+1) = B_t + A_t - Q_t,
    Q_t = min(B_t + A_t, C_t),

where C_t is the modeled resource bound without demand. Unroll the recursion:

    B_(t+1) = max(0, B_t + A_t - C_t).

If annual arrivals and capacity are constant with C>A, then B_t=max(0,B_0 - t(C-A)). The fluid clearing period is the ceiling of B_0/(C-A). If C<=A, a positive backlog cannot shrink in this simplified setting. With changing demand and capacity, cumulative slack matters, and early unused capacity cannot be stored for later years. Thus a large capacity improvement in 2040 does not imply a small backlog in 2040.

A real waiting list has patient-level urgency, time origin, attrition, re-entry and competing pathways. Backlog conservation does not yield individual waiting-time percentiles. Use appropriately validated queue models and actual cohort follow-up.

## 6. Cost and health

The service model charges workforce FTE, physical capacity, variable nonstaff costs, per-use technology and programme costs. These amounts are abstract real units, not national accounts or measured local prices. It does not infer a reduction in employment, clinical benefit or savings from an improved staff capacity ratio.

A favorable budget outcome is neither necessary nor sufficient for healthcare improvement. The next paper separates completion coverage from outcome rates. Evaluate real health outcomes, patient costs, unmet need, and safety independently.

## 7. Research plan

Measure activity time by role, available FTE and actual productive hours, case mix, adoption, review, work transferred, physical capacity and patient outcomes. Estimate demand and unmet need from independent sources, not solely tool use. Validate historical trajectories and prospectively evaluate candidate changes. Examine whether the model's binding resource is actually binding, and publish failures.

See [multi-resource scenario prototype](../simulations/multiresource-2040/README.md). No model-based authorization or staffing reduction follows from the mathematics.
