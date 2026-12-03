# Time-dependent verification and recovery capacity

4 December 2026. Research-only continuation of [multi-resource audit allocation](../multi-resource-audit/README.md). Static resource feasibility does not account for the timing of arrivals, shared skills, interruptions or outstanding obligations. Queueing and simulation models of emergency departments have distinct limitations; a survey discusses these limitations and data requirements.[^hc-e579] WHO workload methodology provides context, not a local staffing target.[^hc-e577]

- [Methods](METHODS.md)
- [Policy contract](POLICIES.md)
- [Prospective validation](PROTOCOL.md)
- [Operational ownership and recovery](RECOVERY.md)
- [Field records](FIELD_RECORD.md)
- [Audience guidance](AUDIENCES.md)
- [Results](RESULTS.md)
- [Verification](VERIFICATION.md)
- [Reproducible model](model.mjs) and [tests](test_model.mjs)

All capacities, demand, deadlines and stress scenarios are invented. No clinical priority, waiting-time target, staffing estimate, empirical clinical effect or deployment authorization is inferred. The simulator is not a clinical triage engine. Actual prioritization must be clinically appropriate and locally approved.

## References

[^hc-e577]: World Health Organization. Workload indicators of staffing need: user's manual, second edition. Geneva: WHO; 2023. https://www.who.int/publications/i/item/9789240070066 [E577](../../../../evidence/SOURCES.md#e577).

[^hc-e579]: Hu X, Barnes S, Golden B. Applying queueing theory to the study of emergency department operations: a survey and a discussion of comparable simulation studies. International Transactions in Operational Research. 2018;25(1):7–49. https://doi.org/10.1111/itor.12400 [E579](../../../../evidence/SOURCES.md#e579).
