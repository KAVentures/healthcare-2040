# Proposed release, episode and review fields

Blank templates for authorized local use. No identifiable patient records in the public repository.

## Candidate registry

| Field | Meaning |
|---|---|
| candidate_id / incumbent_id | immutable release identifiers |
| manifest_digest | exact dependency and workflow manifest |
| change_reason | hypothesis, alternatives, source of request |
| intended_use / site / groups | locally authorized scope |
| evaluation_snapshot | prediction-time input version |
| reference_rubric / sample_frame | frozen independently approved versions |
| training / tuning data boundary | evidence of held-out separation |
| primary outcomes / margins | approved before evaluation |
| subgroup and missingness plan | prespecified support and uncertainty |
| disposition | research-only, retained, rejected, limited, expanded, paused, withdrawn |
| independent approval and dissent | named authorized roles and evidence |
| exposure budget / review expiry | locally approved limits |
| fallback and drill | compatible version and restoration evidence |

## Episode and exposure record

| Field | Meaning |
|---|---|
| episode_key / person_key / cluster_key | locally retained approved pseudonyms |
| eligibility_at_entry | eligible/ineligible/uncertain |
| assigned_policy | process assignment regardless of exposure |
| actual_version | model, pipeline, retrieval, policy, interface |
| prediction-time source status | complete/partial/unavailable/unknown |
| output status | produced/abstained/failed/unknown |
| incumbent / candidate comparison | paired adjudicated material loss |
| group membership | approved code or unknown |
| decision influence and action | observed/unknown, separate from output |
| outcome maturity / verification | mature/immature/missing; independently assessed |
| potential / actual harm | separate severity classifications |
| receiving owner / fallback | accepted responsibility and alternative route |
| restoration and follow-up | timely/late/unresolved/unknown |

## Monitoring and decision record

Record metric definition and version, eligible denominator, observation window, known/unknown outcomes, reference uncertainty, alarm mechanism, actual root-cause investigation, candidate decision, reviewer workload, patient contact, unrelated necessary care, clinical escalation, affected episode inventory, restoration status and independent reviewer. Preserve corrections and prior versions. Unknown is never a negative outcome.
