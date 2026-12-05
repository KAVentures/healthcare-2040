# Exact robust recourse with discordant site signals

## Decision and information structure

Three services each have two possible locally visible signal labels and three invented alternatives. A complete deterministic policy is six action entries, one for each pair of site and signal. There are exactly 3^6=729 policies before preparation and resource gates.

The true outage f takes values 0 (second resource reduced by 3), 1 (first resource reduced by 3) and optionally 2 (both resources reduced by 3). The first two states are mutually exclusive single-resource faults by construction; adding the third is a separate sensitivity. Each site receives one binary signal. Encode the joint vector as an integer y from 0 to 7, with bit i the signal of site i. For f=0 the correct vector is all zeros, and for f=1 all ones. The error count is the Hamming distance to that vector. For f=2 there is no truthful binary label; the declared disagreement count is the smaller distance to either unanimous vector. Consequently the synchronous combined-fault condition includes both unanimous vectors, not an exact observation of the true combined fault.

A site sees only its own signal and cannot condition on the true outage or the other sites' signals. No real-time communication, common oracle, or sequencing is assumed in this first experiment.

| Mode | Included signal vectors |
|---|---|
| Sync | Declared error count 0 |
| One | Error count at most 1 |
| Two | Error count at most 2 |
| All | Every vector |
| Blind | Every vector; each site's two action entries must be identical |
| Paid sync | Sync with a unit preparation charge and unit runtime deduction in each dimension |

The true-outage support is held fixed across these comparisons. The nested signal supports are finite sets of possible events, not probability distributions. In the combined state the label-distance construction is an ambiguity convention, not a measured error rate.

## Preparation and runtime feasibility

A global menu consists of all action types appearing in the six policy entries. Each distinct nonbaseline action incurs two units and any nonbaseline action incurs a shared one-unit preparation charge. Menu count and preparation budget are separate hard constraints. These numbers are artificial. No actual shared preparation capability is established.

Each site's eligibility is an outage-specific Boolean; zero is always eligible. Other action eligibility is either unrestricted or varies deterministically with the fixture. The baseline uses zero incremental runtime resources. Two resource dimensions remain separate, with capacities C minus ordinary-care reserve R, outage loss L_f, and any paid-channel charge. Optional background shock is an additional nonnegative demand in the affected dimension. For every admitted raw event, all three selected actions must be eligible and the sum of their loads plus background demand must fit each available resource.

Paid-channel charges in the preparation ledger and in each runtime resource are different units. Their shared numeric value is a sensitivity setting, not a conversion rate or real cost. Infeasibility is retained as such. The strict gates do not authorize actual healthcare or specify a clinical fallback.

## Objective and exact computation

The local comparator is the smallest invented loss over locally eligible actions at the true outage. It is optimistic and ignores preparation and shared capacity. For each event, compute the sum of local regrets and the largest individual-site regret. Minimize the maximum aggregate regret across events, using the maximum individual regret as a secondary tie-breaker. No patient-level fairness claim follows.

For each complete policy, mode and fixed fixture, traverse all admitted raw events. Reject a policy if any selected action fails eligibility; otherwise store the largest aggregate regret, individual regret, and maximum demand plus outage loss over both resources and all events. Since the capacity, reserve and charged overhead are equal numerically across dimensions in this fixture, the latter scalar is sufficient for the runtime gate. It would not be sufficient for unequal dimension-specific capacities; that generalization needs a vector profile.

For each capacity, reserve, preparation and menu context, scan all 729 profiles and select the best eligible feasible policy. Exhaustiveness establishes the exact finite optimum. Every selected witness is replayed over raw events; the direct reference reconstructs policies by base-three digits, computes eligibility, resource use and oracle regret without the compressed profile, and independently checks the primary objective on the declared reference grid.

## Inclusion and arbitrary-signal equality

The synchronous, one-error, two-error and arbitrary supports are nested. Holding all other inputs fixed, a more expansive support can only increase the minimum worst regret or cause infeasibility. The paid synchronous feasible set is contained in the free synchronous set. No ordering between paid sync and blind is implied.

Arbitrary-signal policies include every blind policy. Conversely take any feasible arbitrary-signal policy and fix an arbitrary signal vector y*. For every possible true outage that vector is included. Assign each site the action selected by the original policy at its corresponding fixed bit, regardless of subsequently received signal. This blind policy uses a subset of the original prepared actions, preserves eligibility and capacity at every outage, and attains a worst regret no greater than the original. Therefore the arbitrary and blind optima coincide, including simultaneous infeasibility. The proof needs the full product of signals for each outage and identical cost/eligibility conditional on the true outage and action; it need not hold for different observation-dependent costs or additional local information.

## Transfer versus reoptimization

A frozen synchronous witness is replayed without modification under the one-error and arbitrary supports. Report whether any event violates a gate. This is not the same as comparing reoptimized objectives: distinct policies can have equal objective but different transfer properties. Never report a replay violation as an observed adverse event.

The observed equality of the one-error, two-error and arbitrary optima in this specific fixture is not asserted as a general theorem. The arbitrary-blind equality is structural under the assumptions above. These distinctions prevent treating a constructed stress grid as an empirical error-rate or coordination benefit estimate.

The robust finite decision framework is methodological background only.[^hc-e578][^hc-e630][^hc-e631]

## References

[^hc-e578]: Bertsimas D, Sim M. The Price of Robustness. Operations Research. 2004;52(1):35–53. https://doi.org/10.1287/opre.1030.0065. [Canonical E578](../../../evidence/SOURCES.md#e578).
[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [Canonical E630](../../../evidence/SOURCES.md#e630).
[^hc-e631]: Aissi H, Bazgan C, Vanderpooten D. Min–max and min–max regret versions of combinatorial optimization problems: A survey. European Journal of Operational Research. 2009;197(2):427–438. https://doi.org/10.1016/j.ejor.2008.09.012. [Canonical E631](../../../evidence/SOURCES.md#e631).

Publisher-indexed bibliographic records rechecked 2026-12-05; no independent critical appraisal. These are mathematical background, not clinical evidence or estimates of the fictional model parameters.
