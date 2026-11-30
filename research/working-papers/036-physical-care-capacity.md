# WP036 — Complementary physical resources, interruptions and fallback

30 November 2026. AI-assisted methodological note using standard resource accounting, probability and conservation. Not a novel theorem, clinical scheduling rule, engineering safety case or device-control specification.

## 1. Physical capacity

Let x be mean abstract service starts per period, with a fixed assisted share r. Suppose conventional and assisted starts consume room times a and b, staff times c and d, and assisted starts consume device time e. With available room R, staff T and device capacity D, necessary constraints are

    x[(1-r)a+rb] <= R
    x[(1-r)c+rd] <= T
    xre <= D.

These are simultaneous resource bounds, not a feasible detailed schedule. If r=0, the device condition is vacuous. If an interruption fraction j of assisted starts creates separate reconciliation work, and that work has capacity K in comparable units, bounded unresolved interruption stock requires rxj<=K in a stationary regime. In a no-abandonment pathway where every start eventually requires receiving service with capacity H, bounded receiving stock also requires x<=H. Preparation and actual demand can constrain output further.

A fixed mix may prevent service starts during device unavailability even when conventional resources exist. Actual flexibility depends on clinical suitability, team competence, alternatives and authority; it cannot be inferred from this algebra.

## 2. Conservation and right-censoring

Let S denote preparation, ready, reconciliation and receiving stock summed over all groups. Let A be exogenous arrivals and C final exits. With no other exits, S'=S+A-C. Internal transfers cancel. Let I denote unresolved interruption bookkeeping, J new interruptions and K' resolved records; I'=I+J-K'. These counts are not adverse-event rates or proof of recovery. The [flow laboratory](../simulations/physical-care-capacity/README.md) implements these identities with fictional parameters. It deliberately omits clinical urgency and cannot model intraoperative rescue.

## 3. Shared failure

Let a shared disruption occur with probability s. Conditional on no shared disruption, primary and alternate private failures have probabilities p and q and are assumed independent. If the shared disruption disables both services, joint unavailability is s+(1-s)pq. The marginal primary unavailability is s+(1-s)p and the alternative marginal is s+(1-s)q. Subtracting their product from the joint unavailability gives s(1-s)(1-p)(1-q), nonnegative under these assumptions. Independence of marginal failures would therefore understate joint failure whenever the expression is positive.

More generally, let the shared disruption disable the primary and disable the alternative with conditional probability t, independent of private failures in the model. Joint unavailability is

    s[t+(1-t)q]+(1-s)pq.

If alternative service can handle a fraction v of primary-displaced homogeneous work when available, expected delivered fraction in this one-period abstraction is P(primary available)+v P(primary unavailable, alternative available). It cannot exceed one minus joint unavailability. This is a service accounting identity, not a probability of clinical success.

## 4. Research application

Measure actual configuration, exposure, shared dependencies, independent operational observations, clinically appropriate recovery, receiving work, adverse outcomes and uncertainty. Distinguish device uptime from complete service availability. Spontaneous reports alone do not identify incidence; obtain exposure denominators and appropriate independent review. An interruption may be an appropriate clinical decision rather than harm. A resolved record does not establish safety.

Compare strengthened conventional care with defined robotic and intelligent services. Do not extrapolate preclinical results to human care. The [dependency laboratory](../simulations/physical-care-dependencies/README.md) illustrates the equations using invented parameters. Neither simulation is calibrated, authorized or suitable for operating equipment.
