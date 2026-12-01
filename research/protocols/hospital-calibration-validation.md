# Hospital operational calibration and out-of-time validation — design supplement

Unregistered research proposal, 1 December 2026. No participating institution, data, approval or empirically fitted model. Extends the [hospital operating model protocol](hospital-operating-model.md).

## Research question

For a locally defined hospital pathway, determine whether a transparent operational model reproduces actual held-out service timing, resource use and unresolved workload more reliably than simple conventional baselines. This is a question about measurement and prediction, not a clinical trial or proof of the effect of a proposed intervention.

## Data quality and outcome definitions

Establish the actual service perimeter, eligibility, timing definitions and independent reference measurements. Distinguish arrival, appropriate assessment, diagnostic processing, actual decision, boarding, receiving capacity, readiness, departure and meaningful clinical outcomes. Record nonuse, missingness, out-of-system events, competing events, route selection and unresolved work. Actual clinical appropriateness requires qualified independent adjudication.

Specify which resource measurements describe actual availability rather than installed or contractual resources, and account for ordinary workload, staff interruptions and shared dependencies. Avoid interpreting aggregate stock sums as individual waits or clinically appropriate completed episodes.

## Calibration and validation

Prespecify a development interval, separate validation interval, observation windows and as-of recording rules. Identify which parameters can be estimated from the available observations, which require external evidence or assumptions, and which remain unidentifiable. Compare simple historical and stratified baseline estimators with more complex alternatives. Perform model development and tuning only in the permitted interval; freeze parameters and evaluation definitions before held-out assessment.

Evaluate distributions and appropriate uncertainty, not only mean times or total throughput. Choose methods accounting for actual censoring, repeated measurements, clustering, seasonal and other temporal changes, missingness and relevant case mix. Use independent external validation when the proposed use spans other institutions or populations. Report failed and inconclusive validation results.

The fictional calibration prototype uses declared stage applicability, mature timestamp-pair accounting and a simple observed-pair baseline. It does not address these full statistical requirements. Do not infer readiness from structural success or a predictor lying inside a wide missing-outcome interval.

## Subsequent comparative research

A model calibrated to observed operations does not establish causal response to resource or technology changes. A later prospective evaluation must independently define strong ordinary alternatives, intervention scope, appropriate completed care, meaningful clinical harms, ordinary-service displacement, workforce, costs, accessibility, and actual receiving capacity. Appropriate authority, governance, consent and ethical review are separate requirements. No simulated threshold or estimated wait authorizes triage, discharge, treatment, staffing or clinical delegation.

## References

Project-derived [hospital operating protocol](hospital-operating-model.md), [calibration dossier](../../implementation/hospital-2040/calibration/README.md), [hospital flow laboratory](../simulations/hospital-flow/README.md) and [prospective outcome accountability](prospective-outcome-accountability.md).
