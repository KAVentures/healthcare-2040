# Automated assurance and clinical safety engineering

Working chapter for #18. Existing risk management, medical-device lifecycle and clinical evaluation requirements remain applicable. See [review 05](../../research/evidence-reviews/2026-autonomy-and-acceleration.md).

## The central claim to test

As AI becomes more capable, it may also become better at checking evidence, detecting error, identifying uncertainty and coordinating human escalation. Safety engineering can exploit these improvements. A reviewer model is not presumed independent, correct or legally responsible. The goal is lower residual harm and higher appropriate coverage at acceptable cost, not more checking for its own sake.

## Defense in depth

| Layer | Prevent or detect | Limit |
|---|---|---|
| Scope/permissions | Out-of-scope access and actions | Does not establish clinical correctness |
| Identity/context | Wrong-patient, stale, incomplete and conflicting records | Data may be valid but clinically incomplete |
| Deterministic constraints | Known rules, types, units, version guards and prohibited operations | Rules cannot cover every clinical situation |
| Evidence grounding | Unsupported assertions, source freshness and mismatched references | Source relevance and interpretation can still fail |
| Independent verification | Clinically material inconsistencies and potential errors | Common-mode failure, false alarms, limited sensitivity |
| Selective escalation | Cases requiring professional assessment or missing context | Requires timely available competent recipient |
| Execution/recovery | Duplicates, partial actions, unresolved tasks and outages | Some actions are irreversible and cannot be undone |
| Surveillance | Drift, incidents, subgroup harms and new failure patterns | Underreporting and delayed detection |

Do not treat layers as statistically independent. Test their joint performance on representative and stress cases and use clinical outcome evidence where required.

## Harm taxonomy

Classify omission, commission, wrong identity, incorrect or outdated evidence, inaccurate reasoning, inappropriate certainty, undertriage, overtriage, unauthorized action, missed acknowledgment, delay, privacy/security failure, inequitable performance and recovery failure. One event may have several labels; avoid double counting episodes in aggregate harm estimates. Severity and preventability require independent clinical adjudication where relevant. Report near misses separately.

## Selective delegation

A task may become eligible for bounded delegation when cases inside a defined envelope can be handled reliably and out-of-scope cases are detected and escalated effectively. An apparently low error rate among accepted cases is insufficient if excluded patients are left without care, or if the monitor cannot detect errors.

Evaluate coverage, retained risk, all-case outcomes, human workload, escalation completion and delay, distributional effects and costs. Do not use unvalidated self-reported model confidence as a gate. Calibration is population and version dependent. Conformal prediction may provide useful statistical tools under appropriate assumptions, but exchangeability or other validity assumptions and actual clinical meaning must be verified.

## Reassess the comparator

The proper comparison is actual current care or another feasible intervention, including current harms, access failures, delay, rework and resource constraints. This is not a justification for exposing patients to unvalidated harm. It prevents holding a proposed system to an abstract perfection standard while ignoring failures in the existing system. Compare whole-system outcomes under each feasible architecture.

Read [risk and coverage](RISK_COVERAGE.md), [monitor design](MONITOR_DESIGN.md), [episode and common-mode risk](EPISODE_RISK.md), [incident record](INCIDENT_TEMPLATE.md) and [the prospective protocol](../../research/protocols/assurance-comparison.md).

## Worked assurance dossier

The [administrative follow-up preparation example](case-example/README.md) separates proposed controls from demonstrated evidence, documents comparator alternatives, specifies hazards and outcome denominators, and leaves every decision gate blocked. It does not represent an approved service or actual clinical validation.

## Evidence-grounded oversight evaluation — 3 December 2026

The [oversight-failure research pilot](../../research/evidence-pilots/oversight-failure/README.md) rechecks E008–E010 and supplies a prospective evaluation design for individual review, independent assessment, system monitoring and actual fallback. It distinguishes detection from correction, introduced errors and actual harm; deliberate stress tests do not estimate clinical incidence. No local threshold or release is authorized.

## Continuity and recovery — 3 December 2026

The [service continuity pilot](../../research/evidence-pilots/service-continuity/README.md) adds historical downtime evidence, fictional version-bound reconciliation and a two-service capacity exercise. It distinguishes technical restoration from reconciled obligations and actual authorized clinical reopening. The [field worksheet](../../research/evidence-pilots/service-continuity/FIELD_RECORD.md) requires local independent evidence of ordinary and receiving capacity. No model output grants clinical authority.

## Prescribing and clinical outcome safeguards

The [stewardship protocol](../../research/evidence-pilots/stewardship/PROTOCOL.md) requires separately measured treatment access, independently assessed appropriateness, severe outcomes, and actual receiving-service capacity. It preserves the distinction between meeting a study-specific noninferiority margin and absence of adverse effects; no clinical authority follows.
