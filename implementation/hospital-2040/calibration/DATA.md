# Fictional pathway calibration data contract

The schema is not an EHR interface, clinical record, reporting standard, or anonymization service. Do not upload actual patient or sensitive service records to this public project.

## Plan

Version 1. The declared plan has a study ID, temporal split, final cutoff, fixed follow-up window, threshold for each named pair, sites and declared cohort. All times are nonnegative abstract integer hours within a maximum 366-day reporting horizon. The fixture treats day zero as the start of a five-day weekday period followed by two weekend days; no calendar date or actual hospital is implied.

Each episode has ID, site, entry, route and ordered expected stages. Arrival, assessment and departure are declared for every toy episode. Diagnostic start and result appear together. The admitted routes include admission decision, transfer and readiness; the receiver route includes receiving confirmation. A real cohort requires independently justified time-varying eligibility and route definitions; this prototype does not infer a clinical pathway or impose these stages on an actual patient.

## Observation records

Each event has unique ID, declared episode, expected nonarrival stage, observation and recording time, and evidence identifier. Arrival is declared in the roster. A stage can have at most one observation; repeated actual observations, corrections, competing events and administrative definitions need a separately designed model. Observation time must fall in the episode window and recorded time cannot precede it. Observed stages must follow their declared order; missing stages do not invalidate a later timestamp merely because earlier data are absent. A structurally valid evidence identifier does not authenticate any event.

Each capacity row identifies site, abstract day, recorded time, assessmentSlots, diagnosticSlots, physicalBeds, staffedBeds, occupiedBeds and receiverSlots. The six fields are nonnegative integer values or null. A row is recorded after the day ends; it may be recorded late. There can be at most one row per site/day. Staffed beds cannot exceed physical beds if both are known. Occupied beds may exceed staffed beds; the flag does not determine why or establish clinical risk.

## Outputs

A pair is applicable only if both stages are declared. Among applicable pairs, a not-mature unit has not reached the fixed episode-window end. A mature unit has either two visible timestamps or missing data. Missing-from and missing-to counts may overlap; their sum need not equal missing pairs. Duration and within-threshold status are calculated only for known pairs. Observed median and p90 use the nearest-rank order statistic of known durations. These are not whole-cohort quantiles.

For mature pairs, let n be the number of applicable mature pairs, p be known within-threshold pairs and m be pairs with missing timestamps. The hull [p/n, (p+m)/n] treats each missing status as potentially within or outside. This assumes a binary status could be assigned to every applicable mature pair and does not resolve whether a stage never occurred or was inappropriate. The interval is descriptive, not a confidence interval. No bound is supplied when n is zero.

The pooled and day-type-stratified estimators use the training observed-pair fraction, not the mature-cohort bound midpoint. This is intentionally a simple and potentially biased baseline. A holdout with no known outcomes has an interval of [0,1] and cannot establish calibration; distance outside bounds is then zero regardless of predictor. Report ascertainment and interval width alongside any error statistic.

Capacity summaries use only whole days completed by cutoff and rows visible at cutoff. Each field retains known and missing day counts. No imputation, per-patient linkage, causal resource effect or actual total resource need is inferred.

## References

Project-derived [model](model.mjs), [fixture](fixture.mjs) and [calibration design](README.md).
