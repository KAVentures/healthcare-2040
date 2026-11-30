# WP023 — Hospital flow conservation and migration of bottlenecks

30 November 2026. AI-assisted methodological note using established stock-flow and queueing concepts. No novel theorem, empirical effect, clinical priority policy or optimal occupancy claim.

## 1. Stocks

At the end of day t, let W be the unresolved preassessment stock, B the postassessment stock awaiting admission, A the active inpatient stock, D the ready stock for a direct transition and C the ready stock requiring a receiving service. These are mutually exclusive within a fixed modeled perimeter. The sum S = W+B+A+D+C is the total unresolved episode stock.

Let X be arrivals, E be assessed episodes leaving without entering the admission stream, U be admissions, M be transitions from active to ready, and Y and Z be actual direct and receiving-dependent discharges. Let P be assessments, of which fraction q enters the admission stream. For a day, the balances are

    W' = W + X - P
    B' = B + q P - U
    A' = A + U - M
    D' = D + (1-r) M - Y
    C' = C + r M - Z
    E = (1-q) P.

Here r is a stipulated fraction entering the receiving-dependent stream. Adding the first five balances cancels every internal transfer:

    S' = S + X - E - Y - Z.

Summation over days gives terminal stock equals initial stock plus arrivals minus exits. This accounting identity is independent of the order of internal transfers, though the order affects feasible flows. A service that removes an item from one queue without completing the relevant episode must account for its destination. A real system needs additional flows for abandonment, diversion, reattendance, death and other clinical pathways; this note omits them rather than assign them zero empirical frequency.

## 2. A downstream ceiling

Under fixed q>0, suppose a sustained average assessment rate p produces qp admission-stream arrivals per day. With bounded boarding stock, long-run admissions must match that inflow in a stable fluid regime. Suppose all admissions eventually become ready in one of two streams and their ready stocks remain bounded. If direct and receiving discharge capacities average d and c, then (1-r)qp <= d and rqp <= c. For r strictly between zero and one,

    p <= min(d/[(1-r)q], c/[rq]).

If r is zero or one, omit the corresponding absent stream constraint. The inequality is necessary, not sufficient, for a stable regime. Physical beds, arrival variation, staffing, scheduling, correlation, service times and the ability to respond can impose tighter bounds. Changing case mix or clinical eligibility changes the assumptions. Do not interpret the bound as a permissible clinical service rate.

If every admitted episode occupies an active inpatient bed for exactly L days in a steady deterministic regime, average active bed occupancy is qpL. Under total staffed bed cap K, active occupancy alone gives p <= K/(qL). Ready patients awaiting transition also occupy beds, so this is optimistic. This is a form of Little's law in the simplified regime, not a real length-of-stay estimate.

## 3. Bottleneck migration

Increasing P while holding actual U fixed increases B' by q times the increase in P at fixed opening stock. It reduces W' by the increase in P. These differences are conditional on fixed q and other flows. In a real hospital earlier assessment may affect treatment, disposition, deterioration and downstream demand; those effects require independent clinical evidence.

Reducing the boarding stock is not alone an adequate objective: the decrease could be caused by fewer assessments rather than more appropriate admission. Similarly, shortening inpatient stay is not sufficient if it transfers unresolved care or harms patients. Observe the full perimeter and clinical outcomes.

## 4. Resilience and recovery

A short disruption can produce persistent backlog when post-restoration demand equals ordinary throughput. If a fluid service has B extra unresolved episodes, and a constant net clearing capacity of k>0 episodes per day becomes available after restoration, a simple upper-capacity accounting approximation needs at least B/k days to clear it. If k<=0, restoration alone cannot clear the extra stock. The approximation assumes the additional stock is eligible for the same service and all other dependencies are available. It is not a clinical recovery-time target.

## 5. Empirical validation

Use actual episode identities within an appropriately governed data perimeter, clear event definitions, changing capacity, arrival and service variation, clinical priority and outcomes, and downstream care. Reconcile observed stocks and flows; include missing and diverted episodes. Compare ordinary improvement with technical and complementary resource designs. Validate against held-out periods, including weekends and disruptions. The [companion simulation](../simulations/hospital-flow/README.md) implements invented daily scenarios and does not estimate a real hospital effect.
