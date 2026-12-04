# Failure-mode and escalation register

Reichheld et al. identified improvement opportunities throughout the transfer process, including the interval after acceptance and before transport.[^hc-e589] Yu et al. found that accepting clinicians described incomplete information and uncertainty about responsibility.[^hc-e590] The following proposed controls are not proven interventions.

| Failure | Detection | Proposed response | Evidence of resolution |
|---|---|---|---|
| Duplicate acceptance | Same obligation or event key | Idempotent event handling | One current attempt |
| Conflicting replay | Same key, changed content | Quarantine and independent reconciliation | Authorized corrected event |
| Cancellation before departure | Confirmed cancellation | Preserve origin obligation | Accountable owner and next step |
| Interrupted transport | Transport status discrepancy | Clinically appropriate immediate escalation | Verified location, owner, plan |
| Receiver capacity loss | Updated availability | Reassess clinical alternatives | Staffed appropriate receiving route |
| Stale arrival | Prior attempt or wrong destination | Reject automatic transition | Independent reconciliation |
| False completion | Administrative close without evidence | Keep open | Actual service evidence |
| Shared outage | Multiple dependency failures | Activate approved fallback | Verified independent service |
| Accessibility barrier | Missing communication or support | Provide suitable alternative | Patient-accessible care |
| Receiver displacement | Late/open receiver-origin care | Review workload and redesign | Necessary care preserved |

The ledger deliberately blocks ambiguous transitions. This cannot replace a real clinical incident response, and it may leave valid work unresolved until human reconciliation. Monitor unresolved duration and ownership; failing closed in software must not mean abandoning the patient.

## References

[^hc-e589]: Reichheld A, Yang J, Sokol-Hessner L, Quinn G. Defining Best Practices for Interhospital Transfers. J Healthc Qual. 2021;43(4):214–224. https://doi.org/10.1097/JHQ.0000000000000293 [E589](../../../../evidence/SOURCES.md#e589).

[^hc-e590]: Yu A, McBeth L, Westcott C, Nicklas JM, Mueller S, Holliman BD, Ozkaynak M, Jones CD. Information exchange, responsibilities and expectation management in interhospital transfers: a qualitative study of hospital medicine physicians and advanced practice providers. BMJ Open Qual. 2024;13:e002768. https://doi.org/10.1136/bmjoq-2024-002768 [E590](../../../../evidence/SOURCES.md#e590).
