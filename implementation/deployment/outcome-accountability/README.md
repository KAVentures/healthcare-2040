# Prospective outcome accountability ledger

Research-only implementation prototype, 1 December 2026. A structured companion to the [deployment gate record](../GATE_RECORD.md), [workflow record](../WORKFLOW_RECORD.md) and [deployment playbook](../README.md). It is not a clinical trial system, a statistical analysis plan, a medical decision tool, an authorization record or a substitute for independent review. **Use fictional records only in this public repository.**

## Why separate assignment, exposure and outcome?

An evaluation can report only the people who actually use a new tool, only cases whose outcome becomes known, or only completed workflows. Such selection changes the question. This prototype instead retains every unit in a frozen declared cohort and separates intended assignment from recorded exposure. It retains outcomes that are not yet due, missing, unverified or retracted. It does not interpret a missing result as either success or failure.

The scope is deliberately narrow: finite cohorts, integer abstract time, binary endpoints and declared event histories. The algorithm does not establish that the roster was complete, that assignment was randomized, or that a declared evidence reference is genuine. In practice those properties require independently verified data, governance and methods.

## How to reproduce

From the repository root:

    node implementation/deployment/outcome-accountability/test_model.mjs
    node implementation/deployment/outcome-accountability/cli.mjs verify
    node implementation/deployment/outcome-accountability/cli.mjs example 12
    node implementation/deployment/outcome-accountability/cli.mjs example 20
    node implementation/deployment/outcome-accountability/cli.mjs example 30

For separately prepared fictional JSON inputs:

    node implementation/deployment/outcome-accountability/cli.mjs report REGISTRATION.json EVENTS.json 30

The [fixture](fixture.mjs) declares 24 fictional units and 62 events across two arms, two sites, two strata and two endpoints. The three committed [example snapshots](example-snapshots.json) were produced by executing the exact pure model. The named regression bodies passed 1,044 assertions in isolated JavaScript with an assertion adapter. Native Node filesystem commands and independent reproduction remain separate tasks.

## Registration contract

Freeze the study identifier, version, reference arm, endpoint definitions, site and stratum membership and the complete declared cohort before evaluation. Each unit has a fixed assigned arm and planned assignment time. A study with changing eligibility or open accrual needs a different, prospectively governed enrollment ledger; this toy model freezes the roster at registration. It does not verify how assignment was generated.

Each endpoint has a direction (benefit or harm), observation window and role. Exactly one primary endpoint is required. A binary value refers to the endpoint's prospectively defined occurrence within the window; a negative outcome must also be positively adjudicated. Do not code death, withdrawal, nonattendance, transfer or a missing measurement as negative by default. Appropriate endpoint-specific handling of competing events, censoring, severity and intercurrent events requires separate expert design.

## Event and revision contract

Exposure events indicate a declared actual exposure to one of the registered arms. An assigned unit may have no recorded exposure, only assigned-arm exposure, other-arm exposure or mixed exposure. These are descriptive categories, not estimates of adherence or treatment effects. Outcome events have an endpoint, value, adjudication state, evidence reference, observed time and recording time. A subsequent correction must supersede the latest event for the same unit and endpoint. A retraction removes adjudicated outcome knowledge rather than inventing the opposite outcome.

The report at cutoff uses only records whose recorded time is at or before that cutoff. Future records cannot silently revise a prior report. At maturity, the current verified binary value is counted, or the unit remains unresolved. Later-recorded outcomes may revise a later snapshot without changing the historical snapshot. All events must be structurally valid, including the tail of the history. This tool validates declared structure, not the authenticity or completeness of the actual recording history.

## Outputs and interpretation

See [data contract](DATA.md) and [interpretation](RESULTS.md). Reports preserve registered, assigned, mature and known denominators by assigned arm, site and stratum. The complete-case rate is explicitly conditional on known outcomes. Worst-case missing-outcome bounds are computed over the mature assigned cohort. A difference bound crossing zero does not establish equivalence or absence of benefit or harm.

The output includes no statistical confidence intervals, no p-values, no causal estimate, no automatic pass/fail deployment gate and no clinical thresholds. Do not use any of the fictional values to evaluate an actual medical intervention. Clinical study design, independent adjudication, uncertainty due to sampling, clustering, interference, consent, privacy and actual outcome meaning are outside the prototype.

## References

Project-derived design: [deployment gate record](../GATE_RECORD.md), [workflow record](../WORKFLOW_RECORD.md), [longitudinal panel accountability](../../primary-community-2040/panel-audit/README.md), [public-health intervention evaluation](../../public-health-2040/INTERVENTION_EVALUATION.md). Calculations and synthetic findings: [model](model.mjs), [fixture](fixture.mjs), [snapshots](example-snapshots.json). No external empirical effect estimate or new clinical source identity is asserted.

See the [fixed-horizon survivor outcome identification bounds](../survivor-outcome-bounds/README.md) for a research-only numerical companion distinguishing known deaths, missing vital status and missing living scores, with a separate alive-and-meets-threshold composite. It supplies logical bounds, not confidence intervals or causal effects.
