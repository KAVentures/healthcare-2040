# Local hospital calibration dossier — proposed worksheet

Use this template with local operational, clinical, information-governance and independent methods reviewers before fitting a real model. It is not an instruction to collect identifiable data or alter clinical care. Do not publish private service records.

## A. Define the perimeter and eligibility

- Identify each participating unit and responsible local service; distinguish actual emergency arrivals, elective activity, transfers, observation and other locally relevant routes.
- Define time zero, episode linkage, service eligibility and unit of analysis. Include unresolved cases, interruptions, people who leave before assessment, rejected or diverted transfers, nonusers and missing records as appropriate.
- Specify when stage applicability becomes known. Do not select only people completing the entire pathway or condition an intervention comparison on a post-assignment route without appropriate methods.
- Freeze definitions, observation window and time-zone handling; document system changes, duplicated episodes, clock inconsistencies and outside-system follow-up.

## B. Collect and reconcile actual measurement

| Measure | Required local evidence | Measurement threat |
|---|---|---|
| Arrivals | Authorized aggregate counts and route/shift definition | Excluded or diverted people |
| Assessment | Observed actual appropriate assessment and timestamps | Administrative booking mistaken for assessment |
| Diagnostics | Defined request, acquisition, reporting, verification and downstream response | Different modalities and urgency; missing outside-system results |
| Admission and boarding | Actual decision, transfer, destination, staffed capacity | Decision timestamp changes; occupancy proxies |
| Ward care | Actual occupancy, admissions, transfers, appropriate readiness | Initial patients, elective demand, incomplete episode linkage |
| Discharge and receiver | Actual discharge, receiving service, accepted responsibility and appropriate care | Plan, receipt or transfer mistaken for meaningful completion |
| Staffing and resources | Actual available qualified role-hours, physical/staffed beds, equipment, interruptions and ordinary workload | Nominal roster or installed capacity substituted for realized availability |
| Workload and harm | Actual review/exception effort, access, meaningful harms and outcomes | Unreported burden, underascertainment and selection |
| Financial commitments | Incremental and recurring resources and costs by organization | Double counting, accounting redistribution and unfunded assumptions |

Use independent sampling and reconciliation against appropriate authoritative records. Record which measurements are unavailable, what changed, and why. Obtain authorized aggregate or suitably governed research data; do not assume public files are appropriate for the task.

## C. Prespecify model and validation

- Define a model objective and distinguish measured input, fitted parameter, unidentifiable assumption, sensitivity range and held-out outcome.
- Select a development interval and later validation interval before tuning. Preserve recording-time information, observation-window maturity and temporal changes. Prevent later corrections or downstream information from leaking into historical estimates.
- Establish strong conventional baselines, including simple historical and stratified estimators where appropriate; compare model complexity only when supported by validation.
- Validate clinically meaningful pathways, distributions, total counts, unresolved workload, actual capacity and important harms. Use suitable methods for censored waits, competing events, clustering, case mix and missing data.
- Evaluate calibration and predictive error on the intended population and separately assess clinically important subgroups and different operating conditions. Report uncertainty and prespecified failure criteria.
- For a model of an intervention, distinguish predictive validation from causal identification. Fit quality does not prove that changing an input changes outcomes as predicted.

## D. Record decision and limitations

For every parameter, record exact definition and unit, source and period, extraction version, coverage, uncertainty, transportability, fitting method and independent reviewer. For every validation endpoint, record held-out data scope, expected direction, measured result, uncertainty, missingness and interpretation. Retain unfavorable fits and rejected models.

If appropriate local data are not available, retain a fictional or theoretical study status. Do not replace missing clinical evidence with a synthetic calibrated value. Before actual clinical exposure or staffing decisions, obtain appropriate authority, clinical and operational review, workforce and patient participation and separate evaluation of real outcomes. No worksheet item establishes permission.

## References

Project-derived [measurement dictionary](../OPERATIONAL_MEASUREMENT.md), [hospital comparative protocol](../../../research/protocols/hospital-operating-model.md), [first-100-days implementation worksheet](../../first-100-days/WORKSHEET.md) and [calibration research design](README.md).
