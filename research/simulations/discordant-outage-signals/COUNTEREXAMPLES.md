# Counterexamples and boundary conditions

## Synchronized decisions can double count capacity

Consider two services with two mutually exclusive outages. Under one outage, only the first resource is available; under the other, only the second. Suppose the same two locally eligible actions have opposite resource requirements. A policy assuming both sites receive the same signal may allocate complementary actions or use one site and a prepared alternative at the other. If one site receives a different signal, the resulting joint action tuple can violate a gate. A proof about a common observation cannot be applied to arbitrary site-local observations.

The numerical model includes a concrete three-site witness in its summary. The expanded-support audit retains the original policy and verifies its joint actions against every admitted event. This distinction is crucial: recomputing a new policy after a failure does not establish that the previously committed policy was robust.

## Arbitrary signals provide no guaranteed information advantage here

If every signal vector is possible under every true outage, fix a single vector. Any robust signal-dependent policy must be feasible for this fixed vector under every outage. Repeating the corresponding actions regardless of signals is a feasible blind policy using no larger prepared menu. Thus the best arbitrary-signal policy cannot beat blind under the exact model assumptions. The converse follows because the signal-dependent class contains blind policies. This is not a general impossibility result for distributed monitoring: actual local observations, different eligibility information, probabilistic guarantees, and other costs change the problem.

## Admission is stronger than monitoring alone

A guard that knows actual joint capacity can discard conflicting proposals. Its information set is larger than the sites' information set, and its ability to choose a subset changes the implemented action. Do not compare this result as if the guard had the same information as the decentralized policies. The guard may reject an offered alternative; this must remain visible as an unresolved obligation in real research.

## Verification is not enduring capacity

A valid allocation at capacity C may fail at C−1. For example, an invented resource with capacity three and an allocation consuming three units is feasible at the original boundary but infeasible after a one-unit loss. No sophisticated solver removes this arithmetic fact. A practical study needs the relationship between verification, reservation, execution and actual completion, not just an earlier feasible snapshot.

## Nonmonotone guard preferences

A rule that maximizes admitted action count may choose two low-benefit proposals over one higher-benefit proposal. A fixed sequence may prefer the earlier service regardless of relative need. In real care, neither count nor fixed site order should determine treatment priority without independently established clinical, ethical and legal justification. The experiment uses such rules solely to compare mechanism behavior, not to propose clinical prioritization.

## Research interpretation

The two experiments omit real patient heterogeneity, queues, duration, signal recovery, clinical outcomes, actual resource uncertainty and simultaneous transaction behavior. Report positive and negative findings together. The hypothetical supports are not forecasts of incident frequency. Any proposed extrapolation requires independently verified evidence for the assumptions and separate local clinical approval.
