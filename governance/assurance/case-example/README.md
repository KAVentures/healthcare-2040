# Worked assurance case: administrative follow-up preparation

**HC2040-18 — hypothetical example, not authorization.** No real institution, patients, reviewers, data access, trial, model deployment or safety verification are represented. The example is deliberately blocked.

## Why this scope?

Preparing a draft for an existing clinician-approved follow-up plan is narrower than clinical decision support. The candidate must not determine urgency, interpret a test, recommend care, contact a patient independently, or close the obligation. This separation is a proposed design constraint, not proof that any system meets it.

The conventional follow-up evidence in [the bounded extraction pilot](../../../research/evidence-pilots/follow-up/README.md) provides a reason to compare against both usual workflows and active non-AI alternatives. It is not evidence that the hypothetical candidate works.

## Assurance argument

| Claim | What a local evaluator would need | Current status |
|---|---|---|
| Action confinement | Frozen permissions and negative tests | Unsubstantiated |
| Fidelity to approved plan | Independent adjudication against original record | Unsubstantiated |
| Completion integrity | Evidence that preparation never silently closes obligations | Unsubstantiated |
| Actual exception handling | Named receiving service, acknowledgement and demonstrated capacity | Unsubstantiated |
| Privacy and patient rights | Local assessment and accessibility/consent review | Unsubstantiated |
| Net benefit | Prospective comparative evidence including ordinary-care failures | Unsubstantiated |
| Recovery | Downtime, rollback and outstanding-item reconciliation exercise | Unsubstantiated |

[dossier.json](dossier.json) details the action contract, configuration gaps, seven assurance claims, ten hazards, four comparators, five outcome definitions and seven blocked gates. Proposed controls are not demonstrated controls. Named owner roles are placeholders rather than assigned people.

## Evaluation sequence

1. Document the existing pathway and actual baseline. Include missed, late, duplicated or inappropriate follow-up in usual care.
2. Agree eligibility, exclusions, clinically meaningful definitions, denominators, adjudication, comparison design and justified decision thresholds with the local clinical owner and independent reviewers. Do not select thresholds after inspecting candidate results.
3. Review scope and applicable local authority separately from technical capability. Assess data protection, cybersecurity, informed communication, accessible alternatives and operational feasibility.
4. Freeze the complete system fingerprint: model snapshot, prompts, retrieval corpus and tools, rules, permissions, interface, review configuration, and fallback service.
5. Evaluate with approved synthetic or properly governed retrospective data first. Record every eligible task, failure, nonresponse, exception, review and correction. Sample difficult cases deliberately without conflating stress-set rates with population estimates.
6. Only a separately approved evaluation protocol could permit a prospective nonclinical or clinical assessment. No evaluation stage grants the next stage automatically.
7. Compare usual workflow, approved reminder-only workflow, conventional staff-led outreach and the candidate. Keep receiving resources and differences in implementation explicit. Avoid attributing a combined workflow effect to the model alone.
8. Analyze appropriate completion, unresolved obligations, clinically important harms, staff effort, patient burden and access; include all relevant denominators, missing outcomes, confidence intervals, case mix, subgroup effects and clustering.
9. Rehearse downtime, rollback and reconciliation of outstanding tasks. Test unavailable reviewers, delayed acknowledgements, mismatched records, stale plans, shared-source errors, duplicate events and inaccessible communication.
10. An independent reviewer and accountable local authority must assess the evidence and record an explicit decision. If information is missing or any required gate is unresolved, do not claim readiness.

## State distinctions

A draft is not an approved action. Approval is not dispatch. Dispatch is not delivery. Delivery is not understanding or completion. Transfer of responsibility must be explicitly accepted and traceable. An unresolved record must not become a completed clinical task simply because a message exists.

## Revision triggers

Changes in serving snapshot, prompts, data sources, tools, permissions, patient population, local procedures, review staffing, routing, outcome definitions, policy, clinical ownership, or ordinary-care comparator require impact assessment. Scope expansion is a new governance decision. A vendor update is not automatically equivalent evidence.

## Executable structural check

```sh
node --test governance/assurance/case-example/test_model.mjs
```

The example validator checks internal structure and rejects claims of fictional approval. It always returns **do not deploy**. It is not a general-purpose clinical authorization engine, security scanner or medical device assessment.

See [deployment gate template](../../../implementation/deployment/GATE_RECORD.md), [assurance principles](../README.md), [autonomy distinctions](../../AUTONOMY.md), and [version-aware evidence register](../../../research/evaluation-register/README.md). Local law, professional obligations and actual authorization require separate competent assessment.
