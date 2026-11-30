# Mental healthcare continuity with voluntary access and return pathways

Preliminary mathematical note for issue #11. Established prior art: fluid networks, service operations, stepped and collaborative care, treatment engagement and intention-to-treat measurement. No mathematical novelty or empirical claim. Numbered paper registration is performed separately after checking concurrent work.

## Model

Let eligible nonurgent arrivals enter an intake stock. After assessed service, a fraction p_g selects an independently appropriate digital option and the remainder goes to ordinary service. The digital path consists of initiation, active participation and reassessment. For each processed active slot, fraction d withdraws and returns to ordinary care; fraction (1-d)h completes a stipulated participation stage; the remaining fraction returns to active stock. After ordinary service or reassessment, fraction e_o or e_d respectively requires specialist service. All exits represent accounting closures, not health outcomes. The model cannot determine the clinically appropriate route, acute risk, actual treatment or consent. No emergencies are simulated.

## Proposition 1: repeated participation and return

For constant transition fractions, a newly started obligation requires an expected 1/[d+(1-d)h] processed slots to leave the active stage, provided the denominator is positive. Eventual withdrawal is d/[d+(1-d)h] and participation completion is (1-d)h/[d+(1-d)h]. Proof: the continuing proportion is (1-d)(1-h); sum the geometric series. These are mathematical parameters, not clinical persistence or response probabilities. If both exit proportions vanish, active stock cannot clear.

## Proposition 2: necessary stationary resource bounds

For fixed arrival rate λ and selected proportion p, digital initiation needs capacity at least λp. Active processing needs at least λp/[d+(1-d)h]. Reassessment needs at least λp(1-d)h/[d+(1-d)h]. Ordinary service needs at least λ(1-p)+λpd/[d+(1-d)h]. Specialist capacity must cover e_o times ordinary throughput plus e_d times reassessment throughput. Sum stock balances over a horizon and divide by horizon; bounded stocks imply that average incoming and outgoing flows agree. With group heterogeneity, sum the visit requirements separately. Necessary conditions are not sufficient under varying eligibility, capacity, priority or demand.

If each guided slot consumes k support contacts, throughput is bounded by both participation capacity and available support contacts divided by k. A scalable interface does not remove this human-resource constraint. Omitting returning work underestimates ordinary service demand.

## Proposition 3: denominator accounting

For any horizon, total arrivals plus initial stock equal accounting exits plus closing stock. A digital-route-only closure rate conditions on route selection and ignores ordinary demand and returning obligations. Distinct choice or access distributions may change apparent route outcomes without changing actual causal benefit. Report actual patient outcomes for the eligible cohort with missingness and nonuse explicitly accounted for.

## Falsification

Compare against strengthened ordinary care and established guided digital options. Estimate routing and contact requirements with authorized local data and independently reconcile stage flows. Validate on a different time window and assess whether conclusions survive alternative assumptions. If the flow model fails to reproduce measured service burden or clinically meaningful outcomes, revise or abandon the design.
