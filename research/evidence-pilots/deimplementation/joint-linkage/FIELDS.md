# Proposed local field dictionary

| Field | Meaning |
|---|---|
| original_obligation_key | Stable original eligible obligation |
| source_snapshot | Versioned source record and cutoff |
| source_local_key | Within-source deduplicated identity |
| evidence_label | N, A, R or U under reviewed definitions |
| evidence_locator | Authorized independent clinical/reference evidence |
| candidate_link | Allowed cross-source identity edge |
| required_link | Independently established identity edge |
| excluded_link | Reviewed nonmatch or incompatible evidence |
| graph_coverage | Assessment of possible omitted true links |
| frame_version | Independently established inside candidate universe |
| outside_limit | Externally justified finite upper or unknown |
| audit_stratum | Fixed disjoint sampling-frame identifier |
| selected_key | Probability sample selection record |
| reference_result | Affected, unaffected or unresolved |
| false_positive_budget | External count bound among determinate positives |
| false_negative_budget | External count bound among determinate negatives |
| alpha_allocation | Prespecified rational per-frame error budget |
| actual_care | Verified clinically appropriate service |
| accountable_owner | Current responsible service |
| unresolved_reason | Remaining evidence, identity or care barrier |
| correction | Authorized append-only record |

These are conceptual research fields. The prototype uses synthetic labels and graph indices, not real identifiers. Protect local patient data and do not publish identifiable records.