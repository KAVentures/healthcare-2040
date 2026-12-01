# Deployment playbook: from current healthcare to AI-native pathways

Initial guide for issues #3, #4, #18 and #19. Builds on DECIDE-AI (E040), SALIENT (E041), FAIIR-H (E042), FAIR-AI (E043) and NHS lessons (E044), rather than replacing them. The steps are proposed project guidance and require local legal/clinical review. [^hc-e040][^hc-e041][^hc-e042][^hc-e043][^hc-e044]

## Principles

A deployment is a change to an organization, not simply access to a model. Design the workflow, authorized data and actions, team responsibilities, assurance, patient experience, integration and recovery together. Match the intensity of evaluation to potential harm, reversibility, exposure and uncertainty. Low-consequence reversible administrative tasks should not inherit the entire burden of high-risk clinical interventions, but they still need appropriate safeguards.

Use a staged process that lets a better model or verification system move through gates quickly when warranted. Avoid waiting years solely because organizational procurement cycles are slow. Avoid bypassing actual clinical evidence merely because benchmark results improve. Safety requirements are task-level and change when the use, patient group, model, tools or environment changes.

## Deployment stages

| Stage | Activity | Exit evidence |
|---|---|---|
| Define | Identify patient/workforce problem, current baseline, alternatives, intended use and owner | Agreed scope, comparator, risk and outcomes |
| Design | Map workflow, data, roles, permissions, integration and failure recovery | Documented requirements, legal and safety review |
| Offline evaluation | Test representative cases and stress conditions, including missing data and false suggestions | Pre-specified task criteria; error taxonomy and limitations |
| Silent live evaluation | Observe local workflow and model behavior without allowing it to affect care | Local applicability, escalation and operational fit |
| Bounded pilot | Approved limited implementation with prospective evaluation | Clinical and system outcomes, uncertainty, patient/staff feedback |
| Scale | Expand within reviewed scope and capacity | Monitoring, resources, interoperability, accountable owner |
| Maintain | Detect drift, incident patterns, cost and benefit changes | Periodic review, material-change checks and effective fallback |
| Retire | Withdraw when obsolete, unsafe or not beneficial | Continuity, data portability, access revocation and lessons learned |

Stages can overlap in preparation. Offline testing is not a substitute for clinical evaluation. Silent and bounded stages depend on intended use and risk; local approval is essential. For an administrative-only intervention, proportionate evaluation may be substantially simpler.

## Governance without unnecessary friction

Create reusable infrastructure: common evidence intake, test sets, local validation templates, approved secure integration patterns, a deployment register and incident-learning process. This can reduce duplicated work across service lines. Reuse an assessment only where its scope and population remain applicable.

Assign a responsible clinical/operational owner, implementation lead, technical and security leads, independent evaluator, procurement/legal lead and patient representative. Responsibilities may be held by existing teams rather than new permanent committees. Make decision times and unresolved blockers visible. Escalate disagreements transparently; do not make silent exceptions to the gate.

## Live workflow controls

Bind every proposed action to a valid patient and workflow context, authorized identity, allowed tool and action, data access, scope limits, verification and an accountable owner. Use idempotent operations where possible and require acknowledgment for handoffs. Distinguish an AI-produced draft, a queued action, an executed action and a confirmed result. A message sent is not a referral completed; a flagged result is not a patient safely reached.

Define timeouts and escalation routes that work at night, during outages and across organizations. Detect failures of the receiving service. Store audit and provenance according to applicable rules, minimize access to sensitive information, and avoid using unapproved patient records for model training.

## Change and exit control

Version the model, prompts, tools, data mappings, policy and workflow. Identify which changes are material to safety or efficacy; reassess proportionately. Maintain a rollback or safe manual fallback, including training, staffing and data export. Exercise failures before scale. No assumption that a model upgrade is harmless.

See [gates](GATE_RECORD.md), [workflow design record](WORKFLOW_RECORD.md) and [procurement requirements](PROCUREMENT.md).


## Prospective outcome accounting

The [outcome-accountability ledger](outcome-accountability/README.md) is a research prototype for frozen declared cohort denominators, recorded exposure, delayed or retracted outcomes and historical reporting. Its binary missing-outcome bounds are descriptive, not confidence intervals or causal estimates. No automated deployment gate, clinical decision or real patient records are supported.

## References

Registered source identities and existing supplemental locators are reproduced from the project records. No new independent appraisal or complete uncited-prose audit is implied. Local references are provisional remediation items; exact identity and claim support must be checked before release.

[^hc-e040]: Reporting guideline for the early stage clinical evaluation of decision support systems driven by artificial intelligence: DECIDE-AI (2022). https://pmc.ncbi.nlm.nih.gov/articles/PMC9116198/   [Source record E040](../../evidence/SOURCES.md#e040).

[^hc-e041]: Implementation frameworks for end-to-end clinical AI: derivation of the SALIENT framework (2023). https://doi.org/10.1093/jamia/ocad088   [Source record E041](../../evidence/SOURCES.md#e041).

[^hc-e042]: Framework for artificial intelligence implementation research in healthcare: synthesizing current evidence on barriers and facilitators (FAIIR-H, 2026). https://doi.org/10.1038/s41746-026-02705-3   [Source record E042](../../evidence/SOURCES.md#e042).

[^hc-e043]: A practical framework for appropriate implementation and review of artificial intelligence (FAIR-AI) in healthcare (2025). https://pubmed.ncbi.nlm.nih.gov/40790350/   [Source record E043](../../evidence/SOURCES.md#e043).

[^hc-e044]: NHS England. Planning and implementing real-world artificial intelligence (AI) evaluations: lessons from the AI in Health and Care Award. https://www.england.nhs.uk/long-read/planning-and-implementing-real-world-ai-evaluations-lessons-from-the-ai-in-health-and-care-award/   [Source record E044](../../evidence/SOURCES.md#e044).
