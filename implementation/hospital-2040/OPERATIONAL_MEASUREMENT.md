# Hospital implementation measurement dictionary

A proposed research dictionary, not a clinical guideline or official reporting requirement. Establish local definitions and independent validation before use. The [traceability prototype](traceability/README.md) demonstrates declared operational state only.

## Event and denominator discipline

| Measure | Numerator or statistic | Denominator / required distinction | Main validity threat |
|---|---|---|---|
| Time to initial appropriate assessment | Distribution of elapsed time | All eligible arrivals, including unresolved cases | Missing or changed arrival definition |
| Boarding exposure | Distribution of decision-to-transfer time | Actual eligible admission decisions | Decision timestamp or diversion bias |
| Unresolved follow-up | Open obligations at defined follow-up | All eligible obligations, not system users | False closure and duplicate records |
| Appropriate completed transition | Independently assessed completion | Eligible transitions, nonuse and missingness | Message receipt substituted for care |
| Staffed capacity | Actual available staffed units by period | Defined resource and service | Physical units counted as staffed |
| Review burden | Time and material errors by role | All reviewed and deferred cases | Unrecorded correction and unpaid time |
| Exception response | Actual appropriate response and delay | All eligible exceptions including unresolved | Acknowledgment mistaken for response |
| Outage recovery | Actual reconciled outstanding work | All affected work within defined perimeter | Server restoration mistaken for service restoration |
| Clinical outcomes | Prespecified patient-relevant endpoints | Eligible cohort, follow-up, case mix | Selection and causal attribution |
| Total cost | Actual incremental expenditure and resources | Defined actors, price year, alternative | Double counting and shifted cost |
| Access and choice | Appropriate care with preferred/alternative route | All eligible people | Digital-only selection |
| Correction | Affected records reviewed and actually changed | All material corrections and dependents | Historical records silently overwritten |

Do not report individual waits from aggregate stock counts. Do not assign arbitrary severity weights or average incompatible clinical endpoints. Measure the uncertainty and distribution, not just a mean. Prespecify handling of missing timestamps, repeated episodes, competing events, unresolved work and changed definitions. Compare the same meaningful outcome under feasible alternatives.

## Implementation dashboard

A useful dashboard supports questions, not automated clinical decisions. It should reveal where queues form, which resources are actually available, who owns outstanding work and whether recovery is complete. It should allow an appropriately authorized reviewer to investigate data quality and missingness. Aggregate display must preserve privacy and avoid exposing small sensitive cells. A ranking of departments based on unadjusted outcomes is not a valid quality evaluation.

## Independent reconciliation sample

Select a prespecified sample across departments, shifts, ordinary routes and unusual failures. Trace each from source records through actual outcomes, including nonuse and deferred work. Compare the reported status with independently verified state. Record false completion, missed obligations, duplicate actions, wrong ownership, missing sources and inappropriate changes. Examine whether the new workflow improves or worsens real work and patient outcomes. A favorable structural audit does not replace clinical assessment.

## Calibration preparation

Use the [local calibration dossier](calibration/LOCAL_DOSSIER.md) to freeze the service perimeter, actual resource definitions, observation windows, data coverage and temporal holdout. The [fictional prototype](calibration/README.md) separates timestamp-pair completeness and maturity from actual observed timing, rather than inferring waits from aggregate stock counts.
