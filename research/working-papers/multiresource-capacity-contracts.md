# Working note — complementary resources, capacity contracts and the cost of cross-site coordination

AI-assisted methodological working note, 1 December 2026. Extends the project's [reservation capacity](reservation-capacity-frontier.md) and [mutual aid](mutual-aid-accountability.md) constructions. Elementary vector accounting and conditional recurrence arguments; no claim of mathematical novelty or empirical clinical validity.

## 1. Resource feasibility is componentwise

Let an institution have nonnegative vector capacity B(t) in d resource dimensions. A service configuration consumes vector a_j for each performed task j. Feasibility requires sum_j a_j <= B(t) componentwise. The inequality sum_i sum_j a_ji <= sum_i B_i(t) is necessary but not sufficient. For instance, budget (4,1) and demand (1,3) have total units five and four, but the second dimension fails. Substituting aggregate capacity for a vector can therefore declare a service feasible when it is not.

If a task has resource requirements a_i>0 in several dimensions and residual vector R after ordinary work, the number of copies that fit is bounded by the minimum of floor(R_i/a_i) over required dimensions. This is an upper bound for the specified task at a fixed instant, not an actual throughput estimate when stage precedence, queues, transport, uncertainty and other obligations intervene.

## 2. Conditional invariance of guarded ordinary work

Assume fixed initial ordinary queues, identical ordered ordinary arrivals and identical realized resource vectors at each site and tick. Suppose each policy completes the same deterministic FIFO prefix that fits before paying any discretionary remote-service costs, and prior remote obligations do not change resource availability. Then the ordinary queues and completion sequences are identical across policies.

Proof: at the first tick the queue and capacity vectors are equal, so the deterministic prefix selected is equal. The residual ordinary queues are equal at the end of the ordinary stage. Subsequent inherited work does not change ordinary queues or the next tick's available resources by assumption. Repeat by induction. Consequently ordinary final count and backlog area are identical. This is a conditional accounting identity, not a medical prioritization rule.

The hypothesis about resource availability is essential. If a previously accepted inherited obligation requires mandatory shared coordination before ordinary allocation, effective capacity becomes B(t)-u(t), where u(t) is the paid support vector. The support function can depend on previous transfers and reviews. Ordinary priority over discretionary dispatch and admission no longer implies the same ordinary service prefix, even with identical nominal budgets. The model's named counterexample exhibits equal ordinary final counts but different backlog exposure. The theorem is not contradicted; its premise fails.

## 3. Distinct outcomes and the opportunity cost of location

Compare two capacity purchases with an equal aggregate vector quantity over a horizon. Let contractual increments at site s be K_s(t); their sum over sites and ticks can match while their realized increments differ under site-specific losses or shared dependencies. Even equal realized aggregate vectors do not imply equal feasible services: service locations, stage precedence, permitted transfers and ordinary workload constraints remain different. Total purchased units are not monetary cost or proof of equivalent qualified capacity.

For each alternative and identical context, let ordinary completions O_s and backlog exposure A_s be observed at each site; inherited cohort final completions H and unresolved exposure A_H are tracked across sites and custody states. The joint nonworsening rule requires all O_s and H not to decrease, and all A_s and A_H not to increase. This rule does not aggregate ethically distinct endpoints or identify a socially optimal policy. Other objectives may rank alternatives differently, but the componentwise comparison exposes where obligations are shifted.

## 4. A reservation is an event, not an outcome

For each plan event, reserve expected vector capacity for admission and review at intended arrival, and for action in a subsequent tick. The calendar inequality only refers to forecast residuals. Actual capacity can fall or ordinary arrivals can increase. Authorization can change before either stage. Distinguish plans issued, completed, canceled and outstanding, and distinguish on-target action from late completion. The event identity issued = completed + canceled + outstanding holds under the specified state machine. Multiple plans can concern the same inherited obligation after return.

The inherited custody ledger preserves unique obligations irrespective of transfers. Accepted-but-incomplete work can consume support resources, and a technical acceptance need not correspond to appropriate care. The model's transfer, permission, and return rules are fictional and are not an interpretation of law or safe clinical practice.

## 5. Numerical experiment

The [laboratory](../simulations/multiresource-capacity-contracts/README.md) evaluates eight policies across 768 invented contexts (6,144 runs and 5,376 matched baseline comparisons). It verifies the guarded invariance property in 768 uncoupled comparisons. In a named capacity-loss fixture, an ordinary-guarded open transfer leaves ordinary final counts unchanged but increases one receiver's backlog area from 75 to 200 due to the stipulated continuing support cost. In that same fixture inherited backlog area falls from 448 to 297, so the effects cannot be reduced to a single throughput count. Under the uncoupled comparison the receiver's ordinary area remains 75.

In the named correlated stress context, equal local and remote purchases of 288 abstract units realize 180 and 228 units respectively. Local incremental capacity completes six inherited obligations; guarded remote incremental reservations complete three, none on the planned action tick. This is a finite example, not a universal ranking of local versus network investment. The [full results](../simulations/multiresource-capacity-contracts/RESULTS.md) retain site-level and inherited endpoints, and the CSVs retain all matched contexts.

## 6. Next methodological questions

Measure actual multi-role work and facility availability rather than assume that resources are interchangeable. Investigate coupled dependencies, time-varying demand, contractual costs and actual staffing, unmet coordination, safe interruption and heterogeneous patient needs. A prospective clinical evaluation would require appropriate authorization, independently justified clinical endpoints and explicit protection of ordinary service. A mathematical invariant cannot establish these conditions.

## References

Project-derived methodology: [reservation-capacity frontier](reservation-capacity-frontier.md), [mutual-aid accountability](mutual-aid-accountability.md), [multi-resource model](../simulations/multiresource-capacity-contracts/model.mjs), [results](../simulations/multiresource-capacity-contracts/RESULTS.md), [evaluation protocol](../protocols/multiresource-capacity-contracts.md). No externally measured effect or new source identity is asserted.
