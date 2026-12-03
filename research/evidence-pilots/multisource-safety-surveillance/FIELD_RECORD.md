# Field records and data dictionary

Blank proposed local research templates; do not enter identifiable patient data into the repository.

## Episode and sampling frame

| Field | Allowed values / meaning |
|---|---|
| episode_key | approved unique pseudonym |
| person_key | local repeated-person linkage |
| cluster_key | assignment unit |
| eligibility_at_entry | eligible/ineligible/uncertain |
| assigned_arm | A/B/C |
| setting and window | prespecified definitions |
| source_availability | per-channel complete/partial/unavailable/unknown |
| signal_pattern | per-channel positive/negative/unknown |
| stratum_id | mutually exclusive sampling stratum |
| stratum_population | eligible count at frame freeze |
| sampling_probability | known design probability |
| selected_reference_sample | yes/no |
| adjudication_status | positive/negative/disputed/unknown/not reviewed |
| reference_rubric_version | fixed evaluation version |
| reviewer_disagreement | yes/no/not assessed |
| follow_up_status | complete/partial/unavailable |
| access_group | locally approved code; privacy protection |

## Candidate event

| Field | Allowed values / meaning |
|---|---|
| candidate_id | unique linked record |
| source_channel and source_pointer | authorized provenance |
| event_time / discovery_time | distinct timestamps |
| source_version and model_version | exact identifiers |
| candidate_type | taxonomy version or unknown |
| proposed_severity | possible/unknown; not final |
| linked_event_id | confirmed or pending |
| linkage_rationale | merge/split/reject and evidence |
| adjudicated_event | verified/disputed/unknown |
| actual_harm and preventability | separate authorized labels |
| current_responsible_service | named owner |
| response_status | pending/accepted/recorded/verified/unknown |
| response_time | timestamp/unknown |
| correction_version | immutable lineage |
| review_minutes | by role |
| restoration_minutes | by role |

## Corrective-action and evaluation

For each verified pattern record candidate mechanism and alternatives, accountable owner, comparator, versioned intervention, implementation date, exposure denominator, fidelity, independent outcomes, balancing outcomes, subgroup missingness, uncertainty and decision. Record whether the action was merely proposed, implemented, evaluated or withdrawn. Do not equate any of these states.

## Meeting worksheet

Date; scope; exact versions; frame size; source coverage and missingness; sampled and adjudicated counts by stratum; reference uncertainty; detected and missed events; severe possible and verified outcomes; response and restoration status; workload by role; unrelated care; accessibility and subgroup results; privacy issues; corrective actions and evaluation; independent reviewer dissent; decision and review expiry.

Keep actual care and research adjudication separate. Unknown cannot become negative because a reviewer is unavailable. Use approved local data retention and access controls.
