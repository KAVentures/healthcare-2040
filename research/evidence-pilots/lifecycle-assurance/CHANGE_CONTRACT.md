# Version and dependency change contract

Proposed architecture for an exact release unit. A model identifier alone is not a sufficient version record.

| Component | Immutable identifier or manifest | Change requiring review |
|---|---|---|
| model | artifact digest/provider release, configuration | weights, inference settings, provider change |
| prompt and policies | template/rule version | instruction, tool permission or escalation change |
| retrieval | index snapshot, corpus and ranking configuration | sources, freshness, retrieval logic |
| data pipeline | schema, mapping, units, timing and transformation | connector or semantic migration |
| terminology | code set and mapping version | label or treatment mapping |
| interface | display and action semantics | presentation, default, routing |
| workflow | role, ownership, clinical permissions, fallback | staffing or receiving service change |
| reference | endpoint rubric, time window, sample frame | label and ascertainment change |
| deployment | site, intended use, exposure limit | new group, site or expanded scope |
| monitoring | metrics, look schedule, thresholds and owners | changed alarm or review rules |

## Proposed states

registered → scope-reviewed → frozen → shadow-evaluated → independently-reviewed → limited-release-approved → limited-release-active → evaluated → expanded/retained/narrowed/withdrawn. An investigation can move any active version to paused or recovery-pending. An old approved version may itself be unsuitable under changed infrastructure; rollback requires compatible fallback, not merely a previous model name. Each state change records authorizing roles, evidence, uncertainty, time and review expiry. A rejected candidate remains discoverable in the audit record.

## Contract invariants

No automatic promotion on vendor version number, benchmark gain, elapsed time or absence of reports. No mutable dependency hidden under the same release identity. No patient-facing action outside approved scope. No unrecorded fallback. No silent loss of pending clinical tasks. No test-set tuning followed by reporting that set as independent. No automated lowering of clinical safety gates to meet a release target.

## Operational interfaces

Intake registers candidate and dependency diff. Shadow service records paired outputs from authorized prediction-time snapshots without changing care. Review service records evidence, independent judgments, group support and gate dispositions. Release controller enforces approved scope and bounded exposure. Monitor tracks actual versions and outcome maturity. Recovery service identifies affected episodes, preserves responsibility, restores authorized pathway and verifies clinical completion. Patient/staff contact provides accessible human routes. Independent review can challenge any automated recommendation.
