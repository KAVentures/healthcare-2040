# Service continuity and recovery assurance

Research increment, 3 December 2026; refs #8, #18, #19, #20. Not a clinical system, approved downtime procedure, cybersecurity recovery plan or authority to resume a service.

The evidence package separates actual historical disruption from fictional replay. [Evidence](EVIDENCE.md) and [extraction](extraction.json) summarize four observational reports and one official guidance resource. [Protocol](PROTOCOL.md), [field worksheet](FIELD_RECORD.md) and [recovery contract](CONTRACT.md) specify research and operational questions. The pure models exercise declared fictional obligation histories and resource constraints; they do not establish that an organization can safely maintain care.

## Reproduction

From a repository checkout:

    node research/evidence-pilots/service-continuity/test_model.mjs
    node research/evidence-pilots/service-continuity/cli.mjs check
    node research/evidence-pilots/service-continuity/cli.mjs summary

The [model note](MODEL.md) explains what is measured and what is not.

## References

[Existing oversight protocol](../oversight-failure/PROTOCOL.md), [assurance framework](../../../governance/assurance/README.md), [hospital implementation](../../../implementation/hospital-2040/README.md).
