# Prospective outcome accountability — data contract

The schema is a strict, fictional research format. Do not upload personal identifiers, patient records or sensitive institutional data. Identifier strings are simple synthetic references, not signatures or authorization. The parser rejects unknown fields, but a syntactically valid reference does not prove that the underlying record exists or is safe to disclose.

## Registration JSON

| Field | Type | Meaning |
|---|---|---|
| schema | integer, 1 | Schema version |
| studyId | identifier | Declared study |
| version | identifier | Frozen registration version |
| frozenAt | nonnegative safe integer | Abstract time at which the registration is frozen |
| arms | unique identifier array | At least two planned arms |
| reference | identifier | Comparator, one of arms |
| endpoints | array | Frozen endpoint definitions |
| sites | unique identifier array | Defined site groups |
| strata | unique identifier array | Defined strata |
| cohort | array | Complete declared eligible and assigned roster |

Endpoint fields: id, direction (benefit/harm), window (positive integer), role (primary/balancing/secondary). Exactly one primary endpoint is required. Site and stratum are mutually exclusive single-valued partitions in this prototype, not a complete fairness assessment.

Unit fields: id, arm, site, stratum, assignedAt. IDs are unique. AssignedAt cannot precede frozenAt. The registry declares planned assignment; it does not prove actual randomization or enrollment.

## Event history JSON

An ordered array of events. Each event has a unique id, kind, unit, observedAt, recordedAt and evidence. RecordedAt must be nondecreasing across the array, and cannot precede observation. Observation cannot precede assignment. Evidence is a declared abstract identifier.

| Event kind | Additional fields | Semantics |
|---|---|---|
| exposure | arm | Declared actual exposure to a registered arm |
| outcome | endpoint, value, status, optional supersedes | Declared endpoint assessment or correction |

Outcome status is adjudicated, unverified or retracted. Value is binary for adjudicated and unverified observations; null for a retraction. Outcome observation time must be within the registered window, even if recording is delayed. For later versions of an outcome, supersedes must equal the preceding event ID for that unit/endpoint. Initial outcomes may not supersede anything or retract an absent record. Exposure events do not revise assigned arm.

The format does not model event authentication, amendments to registration, deletion, consent withdrawal, competing risks, variable outcome windows, multiple observations for a single endpoint, dose or treatment intensity. Do not repurpose the format as a production medical record.

## Report

Per arm, endpoint, site and stratum:

- registered: all declared units in the group and arm.
- notAssigned: planned assignment time later than cutoff.
- assigned: registered minus notAssigned.
- notDue: assigned but endpoint window not elapsed.
- mature: assigned minus notDue.
- known: mature with current adjudicated binary value at cutoff.
- positive and negative: the known partition.
- missing, unverified and retracted: distinct unresolved states.
- unresolved: mature minus known.
- observedRate: positive / known, or null if no known values.
- bounds: [positive / mature, (positive + unresolved) / mature], or null if no mature units.

The candidate-minus-reference difference interval is [candidate lower − reference upper, candidate upper − reference lower]. A benefit endpoint favors higher values; a harm endpoint favors lower values. Bounds entirely favorable or unfavorable refer only to this descriptive interval, not clinical or statistical significance.

Exposure summary partitions assigned units into no recorded exposure, assigned only, other only and mixed. Events counts exposure records, not people or treatment doses. Historical cutoffs use recording time; observations recorded later do not enter earlier reports.

Site and stratum group counts each reconcile to the overall group. Empty mature denominators return null rather than zero risk. Repeated cutoffs describe the same cohort and must not be treated as independent samples. Subgroup bounds do not establish causal subgroup effects.

## References

All data definitions are project-specific: [model](model.mjs), [fixture](fixture.mjs), [results](RESULTS.md). No clinical data standard or external outcome definition is asserted.
