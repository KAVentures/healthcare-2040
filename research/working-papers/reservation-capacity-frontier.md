# Working note — planned capacity, nonanticipation and the receiving-service preservation frontier

AI-assisted methodological note, 1 December 2026. Elementary deterministic resource accounting, extending the project's [mutual-aid note](mutual-aid-accountability.md). No claim of mathematical novelty or clinical validity.

## 1. Reservation is not delivered capacity

Let a receiving service have nominal work budget B_t, forecast ordinary use F_t, actual budget C_t and realized ordinary demand including carryover Q_t. A nominal reservation calendar may satisfy R_t <= max(0, B_t-F_t) for every t. That inequality alone gives no lower bound on actual available inherited-service capacity, max(0,C_t-Q_t). For example, take nominal budget 8, forecast ordinary use 4 and booked inherited work 4. A later actual budget of 1 and ordinary demand of 4 gives zero capacity after ordinary service. The calendar remains nominally feasible. The conclusion follows from the construction, not an empirical claim about disruption frequencies.

If a review requires two work units in one tick and final action requires one unit in a later tick, an advance reservation may book those units separately. The second reservation is useful only when the first stage has actually completed and any required authority remains valid. A plan that books both is not evidence that stage precedence or local service requirements will be met. Delay, cancellation, rebooking and return remain distinct states.

## 2. Ordinary queue invariance in the stylized ordinary-first policy

For a fixed receiving site with nonnegative integer ordinary arrivals A_t, ordinary stock Q_{t-1} and realized capacity C_t, assume ordinary work receives full priority, has unit cost, and its capacity and arrivals are unaffected by transferred obligations. Then O_t=min(Q_{t-1}+A_t,C_t) and Q_t=Q_{t-1}+A_t-O_t. Two policies with identical initial stock, arrivals and realized capacity have identical ordinary completions and stocks at every tick, regardless of inherited work performed using the remainder. Induction on t proves the claim. This conclusion requires the assumptions; if transferred work consumes non-modeled resources, changes staff availability, or affects ordinary arrivals and quality, the invariance need not hold. It says nothing about appropriateness or individual waiting.

This property does not imply the reserved policy improves inherited completion. Transfer delay and return may increase inherited backlog exposure or final unresolved stock even while ordinary queues are invariant. The synthetic grid contains contexts of both kinds.

## 3. Count and area preservation are different

For a fixed observation horizon define ordinary final completions O_s at each site s, inherited whole-cohort final completions H, ordinary backlog areas A_s and inherited unresolved area A_H, inclusive of transit. Compare any alternative to the identical local-only context. Count preservation requires each O_s and H not to decrease. Area preservation requires each A_s and A_H not to increase. Neither is clinical safety or patient-level waiting. For fixed arrivals and zero initial ordinary stock, identical final completion totals imply identical final ordinary backlog, but do not determine the intermediate stocks or their area.

A simple example uses two ticks, one ordinary job arriving at tick one, and completion in tick one versus tick two. Both have one final completion; end-of-tick backlog area is respectively zero and one. A fixed endpoint can conceal an extra tick of unresolved responsibility.

## 4. Numerical experiment

The [laboratory](../simulations/reservation-capacity/README.md) enumerates 576 fictional contexts and 2,880 matched comparisons of five alternatives against local-only. Past-spare-protected preserves counts in all enumerated contexts, but ordinary backlog areas increase in 306. Reservation-ordinary-first preserves ordinary counts and areas by the recurrence above; inherited counts are lower in nine contexts and inherited areas are higher in 27. In the named correlated stress example, it improves inherited final completions from 35 to 53 while preserving the three ordinary queues, but no planned final action occurs on its target tick. These are deterministic results from a stipulated grid, not probabilities, effect estimates or advice.

A useful next model would represent actual guaranteed and interruptible resource contracts, multiple resource types, forecast updates, heterogeneous clinical needs and costs, and empirically calibrated disruptions. Local authorization, appropriate clinical care and clinical outcomes must be evaluated independently. A real network must test whether the stylized ordinary-priority invariance fails because of hidden resource coupling.

## References

Project-derived premises and model: [mutual-aid working note](mutual-aid-accountability.md), [reservation model](../simulations/reservation-capacity/model.mjs), [results](../simulations/reservation-capacity/RESULTS.md), [protocol](../protocols/reservation-capacity-frontier.md). The recurrence and counterexamples above are elementary derivations from explicitly stated assumptions, not external clinical findings.
