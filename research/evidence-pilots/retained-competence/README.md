# Retained professional competence: exposure, assessment and service resilience

Research increment, 3 December 2026; refs #7, #18, #23, #25. This is a research proposal, not a curriculum requirement, professional credential or clinical authorization.

The existing education programme distinguishes independent competence from assisted performance. This focused package tests the distinction against countervailing colonoscopy evidence and supplies a versioned longitudinal assessment prototype. The purpose is to learn whether assistance changes independently demonstrated competence and what resources an organization would need to protect and exercise that competence.

| Artifact | Purpose |
|---|---|
| [EVIDENCE](EVIDENCE.md) | Source retrieval, correction, and competing designs |
| [extraction.json](extraction.json) | Reported aggregate counts and contrasts |
| [PROTOCOL](PROTOCOL.md) | Comparative research design |
| [MEASUREMENT](MEASUREMENT.md) | Operational measurement and training safeguards |
| [model.mjs](model.mjs) | Descriptive evidence arithmetic and missingness bounds |
| [assessment.mjs](assessment.mjs) | Fictional versioned assessment accounting |
| [capacity.mjs](capacity.mjs) | Fictional protected-practice and service resource exercise |
| [MODEL](MODEL.md) | Reproduction, assumptions and results |

The observed studies concern colonoscopy quality indicators and specific clinician populations. They cannot establish a general effect of AI on human skills. No actual learner, patient, local capacity or licensure decision is modeled.

## Reproduce

From the repository root with Node.js:

    node research/evidence-pilots/retained-competence/test_model.mjs
    node research/evidence-pilots/retained-competence/cli.mjs check
    node research/evidence-pilots/retained-competence/cli.mjs summary

## References

[Existing education programme](../../../implementation/education-2040/README.md), [role matrices](../../../implementation/education-2040/role-matrices/MATRIX.md), [education retention evidence](../../evidence-reviews/2026-medical-education-retention.md).
