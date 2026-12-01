# First 100 days: resource-constrained preparation and decision planning

HC2040-04, supporting HC2040-05, HC2040-18 and HC2040-20. Research planning prototype, 1 December 2026. **No institution, local budget, measured staff availability, actual milestone completion or clinical authorization is represented.** This module operationalizes the proposed [roadmap](../ROADMAP.md) without treating its dates as release permission.

## Work-package catalogue

The [catalogue](catalogue.json) contains 18 proposed packages covering charter, participation, baseline definitions, actual workflow inventory, data review, ordinary-service measurement, alternatives, task contracts, procurement, evaluation design, offline environment, recovery, accessible communication, workforce rehearsal, independent assessment, local decision, prospective readiness and final review.

A package has named role categories, a duration, startup and per-work-period abstract monetary requirements, dependencies and expected deliverable identifiers. The identifiers describe evidence that would be needed; they do not represent actual artifacts, completed work or authorized people. Roles are resource categories, not identified staff. A completed planning package can represent preparation of a decision including refusal, deferral or unresolved findings. It cannot change a local permission.

## Scheduling assumptions

The model divides a fictional 100-day horizon into twenty five-day periods. Each working package consumes one unit of each declared role and a per-period cost; its startup cost is charged once. Resources and period-specific budget are not interchangeable. Unused budget cannot be carried forward in this simplified model. Prerequisites must finish by the start of a period. A declared availability block prevents progress until its specified day. Duration extensions consume additional work periods. Paused tasks retain completed work without modeling rework, attrition or startup after interruption.

The policy prefers already-started eligible work, then the supplied priority order, then catalogue order. It is a deterministic greedy heuristic, not an optimal scheduler or a forecast. Actual projects may require simultaneous resource commitments, indivisible work, multi-role staffing, cash carryover, dependencies on external organizations, approval that cannot be scheduled, and reprioritization under new evidence.

The model never consumes capacity in excess of the fictional role or budget profile. It reports unstarted, partial and planned-complete packages separately. A failure to schedule a review package is not a clinical safety finding; it flags a planning gap. Completion of a review package is not evidence that reviewers approved a workflow.

## Computed fictional examples

| Context | Planned-complete packages | Partial | Final decision package planned finish |
|---|---:|---:|---|
| Baseline | 18 | 0 | Day 100 |
| Tight role and budget capacity | 15 | 0 | Not finished |
| Tight funding | 3 | 0 | Not finished |
| Independent review delayed | 15 | 0 | Not finished |
| Data access unresolved | 4 | 0 | Not finished |
| Recovery exercise takes longer | 15 | 0 | Not finished |
| Combined stress | 11 | 1 | Not finished |
| Independent-review role absent | 15 | 0 | Not finished |

These values are computed from [invented inputs](contexts.json) and are not estimates of real implementation speed or resources. The complete [summary](example-summary.json) includes abstract costs and unfinished review packages. The detailed trace retains every period's work, resource usage and waiting reasons. Do not select real clinical milestones or staffing from these numbers.

## Use in a real planning workshop

Replace hypothetical durations and resource units only with appropriately gathered local planning information under accountable ownership. Start by measuring existing care, waiting, unresolved work, costs, accessibility, actual workforce and receiving-service resources. Compare strengthened ordinary care, added downstream capacity and appropriate technology-assisted alternatives. Record the scope and actual decision authority separately from scheduled work.

A real programme should identify which activities require independent review, jurisdiction-specific legal review, patient involvement, actual clinical expertise and committed recurring funding. Record missing prerequisites honestly. Plan a safe ordinary alternative and how unfinished work will be reconciled. A date, purchase or software installation cannot substitute for evaluation and authorization.

Before treating an activity as complete, record the actual deliverable, version, reviewer, evidence and unresolved limitations. Local decisions may reject or defer the proposed approach. Keep evaluation, prospective exposure and broader deployment as distinct decisions. The supplied model schedules none of those actual exposures.

## Reproduction

From the repository root:

    node implementation/first-100-days/test_model.mjs
    node implementation/first-100-days/cli.mjs verify
    node implementation/first-100-days/cli.mjs context combined-stress

This is a fictional research model. See [data contract](DATA.md), [implementation worksheet](WORKSHEET.md) and [methodological note](../../research/working-papers/first-100-days-dependencies.md).

## References

Project methodology: [roadmap](../ROADMAP.md), [rollout programme](../national-programme/rollout/README.md), [deployment gate](../deployment/GATE_RECORD.md), [assurance dossier](../../governance/assurance/case-example/README.md). Numerical findings are derived from the fictional inputs and exact model in this directory; no external effect estimate is asserted.
The named regression bodies passed 2565 adapted assertions in isolated JavaScript and reproduced the exact committed comparison summary. Native Node filesystem invocation and independent reproduction remain pending.
