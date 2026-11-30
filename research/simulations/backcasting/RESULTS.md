# Conditional planning results

**Entirely invented durations.** Months are relative to an unspecified synthetic programme start, not real forecasts. The model assumes unlimited parallel resources and success at each nonblocked activity.

| Scenario | Earliest modeled outcome follow-up (months) | One controlling dependency path |
|---|---:|---|
| prepared_rapid | 36 | baseline → context → offline → local → decision → implementation → outcomes |
| wait_rapid | 43 | model → context → offline → local → decision → implementation → outcomes |
| prepared_early_model | 36 | baseline → context → offline → local → decision → implementation → outcomes |
| prepared_delayed_model | 49 | model → offline → local → decision → implementation → outcomes |
| prepared_capacity_delay | 49 | baseline → capacity → local → decision → implementation → outcomes |
| prepared_evaluation_delay | 48 | baseline → context → offline → local → decision → implementation → outcomes |
| failed_evidence_gate | Blocked | — |

The 72-row grid compares 36 matched prepared/wait pairs, varying model availability, capacity preparation and local evaluation duration. The modeled benefit of earlier preparation ranges from 0 to 20 months under these assumptions. 27 of 36 pairs show a strictly earlier finish. These are scenario counts, not probabilities or observed implementation effects.

If preparation creates rework, consumes scarce resources, becomes obsolete or depends on a specific model, the comparison changes. Clinical outcomes, review quality and actual authority are not modeled. A failed gate does not produce a finish date. The calculations illustrate why rapidly advancing capability may not be the only constraint on healthcare transformation.

The CSV and JSON were generated independently in JavaScript from the stated recurrence. Python execution and independent review remain outstanding.
