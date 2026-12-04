# Human fallback capacity and post-outage reconciliation

4 December 2026. Research-only continuation of [authority partitions](../authority-partition/README.md), [regional recovery](../regional-recovery/README.md) and [multi-resource audit](../multi-resource-audit/README.md).

The question is how to reconcile independently verified affected obligations after digital disruptions without exhausting ordinary clinical capacity. A historical study of downtime incident reports identified laboratory, medication, identification and communication problems; it explicitly did not estimate actual harm incidence.[^hc-e600] The official 2025 SAFER guide overview identifies contingency planning and clinician communication as safety domains.[^hc-e601] These provide context for a proposed local design, not proof of AI clinical benefit.

- [Evidence appraisal](EVIDENCE.md)
- [Mathematical accounting](MODEL.md)
- [Workload and staffing](CAPACITY.md)
- [Candidate policies](POLICIES.md)
- [Clinical ownership](OWNERSHIP.md)
- [Unresolved evidence](REFERENCE.md)
- [Accessibility](ACCESS.md)
- [Downtime playbook](PLAYBOOK.md)
- [Four workflow exercises](EXERCISES.md)
- [Recovery and restart](RESTART.md)
- [Prospective evaluation](PROTOCOL.md)
- [Field records](FIELDS.md)
- [Decision gates](DECISION.md)
- [Audience guidance](AUDIENCES.md)
- [Synthetic results](RESULTS.md)
- [Verification](VERIFICATION.md)
- [Model](model.mjs) and [tests](test_model.mjs)

All model inputs are fictional; no patient records, clinical triage policy, actual staffing target or deployment authorization.

## References

[^hc-e600]: Larsen E, Fong A, Wernz C, Ratwani RM. Implications of electronic health record downtime: an analysis of patient safety event reports. J Am Med Inform Assoc. 2018;25(2):187–191. https://doi.org/10.1093/jamia/ocx057 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC7647128/ [E600](../../../../evidence/SOURCES.md#e600).

[^hc-e601]: Office of the National Coordinator for Health Information Technology. 2025 SAFER Guides: Contingency Planning, System Management, Patient Identification and Clinician Communication. https://healthit.gov/clinical-quality-and-safety/safer-guides/ (overview updated February 27, 2026). [E601](../../../../evidence/SOURCES.md#e601).
