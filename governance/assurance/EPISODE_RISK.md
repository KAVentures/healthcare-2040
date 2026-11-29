# From single-action accuracy to patient-episode risk

An episode can contain many actions. Good performance on each isolated action is insufficient evidence about the entire trajectory.

If p[i] is the marginal probability of a specified event at action i in a well-defined episode, the probability of at least one such event is bounded above by min(1, sum(p[i])) and below by max(p[i]). These union bounds require no independence. Under independence, the probability is 1 minus the product of (1-p[i]). Independence is an additional assumption, not the default.

For an illustrative sequence of 20 independent actions each with failure probability 0.001, the at-least-one probability is approximately 1.98%. The union bound is 2%. For perfectly correlated equal-probability failures the probability is 0.1%, but affected episodes may contain repeated failures. Neither dependence pattern is generally representative.

A latent context failure can affect many actions simultaneously. Positive dependence can reduce the probability of any event relative to independence while increasing the concentration of harm in affected episodes. Do not infer safety from a lower union probability alone. Measure number of events, severity, repeated errors, reversibility and patient outcomes.

The correct endpoint may involve conditional action sequences, varying exposures, competing risks, no-op failures, delays or recovery. A per-action benchmark cannot measure all these. Develop episode-level evaluations with staged information, tool results, handoff and recovery. No product of marginal accuracies should be presented as a verified clinical trajectory success probability.
