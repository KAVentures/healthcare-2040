# Action-dependent measurement and structural uncertainty

The preceding staged laboratory assigns 32 invented scenarios to five binary factors and enumerates 243 irreversible early/final action schedules at each delay 1,3,7,14. The same early mask must be used for all later decisions, and the final mask must include it. Its pathway tables report cumulative completions and stock-exposure sums at the end of the prefix immediately before the later action. Use those prefix quantities as the only measurements in this extension. They are deterministic outputs of the synthetic system under the actual early action, not observed clinical data.

For each scenario s, early mask e and delay d, let X(s,e) be the sum of the two group prefix stock exposures and C(s,e) the sum of prefix completions. Three stipulated observation types:

| Type | Labels |
|---|---|
| Stock | 0 if X<30d; 1 if 30d<=X<50d; 2 otherwise |
| Completion | 0 if C<20d; 1 if 20d<=C<27d; 2 otherwise |
| Joint | 2*1[X>=35d]+1[C>=25d] |

These thresholds are arbitrary integer probes. Stock includes active care, not just waiting or harm. No label establishes a clinical bottleneck, appropriate care, diagnostic accuracy or patient risk. The measure omits the original hidden bits and does not reveal the later portfolio. Verify that every schedule sharing an early mask has the same observed prefix. A fixed early action may change both the observed label and its diagnostic meaning.

For each observation, construct nonprobabilistic sets of possible labels under four nested noise regimes. Exact contains only the stipulated label. Adjacent adds neighboring bins (for joint, one-bit flips, not simultaneous double flips). Selective missing adds label 9 when surge and shifted group mix both hold, in addition to adjacent ambiguity. Universal missing adds 9 to every scenario's adjacent set. Label 9 indicates an unavailable measurement, not a low value or reassurance. These patterns are invented, not estimates of measurement errors, missingness mechanisms or probabilities. All allowed labels are adversarial.

Compare three compatibility mechanisms for each early mask. Actual uses X(s,e), C(s,e). Frozen uses X(s,0), C(s,0), as if early action could not change the measurement. Union allows either mechanism for each scenario and early action. The union is not a mixture probability and may be more conservative than uncertainty about one common global mechanism; it protects against every allowed local outcome. Other possible measurement mechanisms are not covered. The same scenario-level pathway outcomes and action costs are used across mechanisms, isolating the observation assumption.

A policy optimized on the frozen cells is evaluated again on the actual cells. Some actual observations may be absent from the fitted policy; report those edges as uncovered rather than silently choose a convenient fallback. For defined actions check group gates on the actual scenario. If any edge is uncovered or violates a gate, no full feasible regret score is reported. Partial edge statistics do not prove patient harm. A robust union policy is separately optimized and checked on the actual cells. This is an explicit fallback-planning exercise, not a claim that every real system should use a union uncertainty set.
