# Antimicrobial stewardship, treatment access and completed care

Research increment, 3 December 2026; refs #9, #10, #17, #18, #20, #25. This package examines how a clinical decision-support intervention affects treatment decisions, service access and outcomes. It is not a prescribing protocol or clinical authorization.

- [Evidence extraction](EVIDENCE.md) and [machine-readable extraction](extraction.json): three distinct cluster studies, including null and concerning results.
- [Comparative evaluation protocol](PROTOCOL.md): joint prescribing, appropriate treatment, clinical outcomes and receiving capacity.
- [Field worksheet](FIELD_RECORD.md): actual local information needed for a responsible assessment.
- [Model](model.mjs) and [tests](test_model.mjs): descriptive arithmetic, conditional identification bounds, fictional service pathways.
- [Interpretation](MODEL.md): modeled mechanisms and limitations.

Run from repository root with Node.js:

    node research/evidence-pilots/stewardship/test_model.mjs

The research distinguishes a prescription, a dispensed treatment, a completed referral and independently observed recovery. No patient records, real prescribing recommendations, antimicrobial resistance projections or local clinical rules are supplied.

## References

[Existing primary/community implementation](../../../implementation/primary-community-2040/README.md), [continuity assessment](../service-continuity/PROTOCOL.md), [oversight evaluation](../oversight-failure/PROTOCOL.md).
