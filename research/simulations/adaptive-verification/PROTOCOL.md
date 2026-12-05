# Prospective evaluation of contingent measurement verification

Draft research protocol. No actual deployment or clinical authorization. The research question is whether optional secondary verification improves nonurgent service investment planning compared with conventional planning, a single measurement and a fixed verification strategy, while preserving care and fallback capacity.

## Define the decision before observing the result

- Identify the accountable investment owner, clinical governance owner, eligible decision units, current services, affected patients, decision deadline and irreversible commitments. Separate urgent clinical or safety remediation from the nonurgent planning experiment; never defer such remediation for the study.
- Register initial and secondary signal definitions, source systems, denominators, timestamps, version, intended use and access permissions. Record missing, stale, contradictory and confidently wrong results as distinct possibilities.
- Establish the reference process and its own dependencies. A second dashboard is not an independent reference by definition. Map shared upstream records, extraction logic, staff, terminology, clocks, identity services and networks.
- Prespecify how the first signal can lead to stop, defer or verification, who may make that choice, what approval is needed, and when fallback takes precedence. Record actual verification duration and the time at which an action is feasible, not just when the report arrived.
- Reserve a feasible fallback budget and resources for ordinary care. Account for sunk initial fees, conditional secondary fees, workforce attention, delay, maintenance and the resources displaced by measurement. Do not average incompatible paths to justify an unaffordable commitment.
- Record how unknown labels and newly unreliable familiar labels are handled. Make uncertainty visible; do not convert missingness into zero demand or a default reassuring signal.

## Local validation sequence

| Gate | Required demonstration | If absent |
|---|---|---|
| G0 | Local governance, authorized research design, clinical scope and fallback owner | No patient-facing intervention |
| G1 | Reconciled denominators, time windows, source lineage and reference definition | Shadow-only data reconciliation |
| G2 | Reference availability and joint failure study; disagreement and error taxonomy | No measurement-dependent irreversible commitment |
| G3 | Mode-specific time and resource feasibility, independent fallback and escalation drills | Defer nonurgent investment decision or use authorized conventional process |
| G4 | Comparative evaluation with predefined patient-centered, safety, operational, workforce and cost endpoints | No causal or economic claim |
| G5 | Independent review, documented uncertainty and maintenance/revision mechanism | No automatic expansion |

The first-node decision should be accountable and explainable. A second measurement should not be required simply because the model can request it. Assess whether it changes a decision, whether the same outcome could be achieved by waiting without it, and whether the decision remains feasible during failure.

## Nonclinical failure exercises

Use synthetic or approved shadow inputs, not deliberate corruption of live patient data. Run separate exercises for an explicit erasure, an apparently normal but wrong value, a shared outage, stale information, inconsistent definitions, delayed reference, unavailable reviewer, conditional fee increase and newly encountered uncertainty. For each exercise, verify the existing clinical escalation route, detection, preservation of source identity, named fallback owner, audit record, safe restoration and ability to revisit a previously learned decision. Do not assign operational clinical thresholds from the synthetic model.

## Proposed comparative design

Where feasible and ethically approved, compare assigned decision strategies prospectively across eligible decision units: conventional planning; initial measurement with no secondary verification; fixed secondary verification; and conditional verification. Include an explicit time-matched no-verification comparison when interpreting the value of the secondary observation. A nonrandomized design must justify assignment, specify confounding and sensitivity analysis, and refrain from unsupported causal conclusions.

Record assignment and actual exposure separately. Keep every eligible unit, including missing or late measurements and abandoned decisions, in denominator reporting. Measure time to actionable decision, actual resource use and implementation cost, service-level outcome, patient-centered outcomes, equity, staff workload and any safety events. Prespecify outcome windows, reference adjudication, clinically meaningful thresholds, missingness analysis and subgroup methods before inspecting comparative results. Use local baseline data and independent statistical review for sample size. Do not derive sample size from the fictional number of rows.

## Revision and audit

Archive the original decision tree and uncertainty assumptions. On evidence of a shared failure or previously wrong known labels, re-evaluate terminal decisions, acquisition choices and earlier commitments separately. Document which decisions can still be changed, costs that are now sunk, and whether fallback remains feasible. A local policy may need to stop or return to conventional planning; an optimizer is not an authorization mechanism. Publish unfavorable findings and explicit blocked or nonrepairable decisions. Local approval, clinical oversight and independent scientific/economic review are necessary before scaling.
