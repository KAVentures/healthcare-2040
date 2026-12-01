# Hospital pathway calibration and temporal holdout dossier

HC2040-08, supporting HC2040-06, HC2040-10 and HC2040-18. Research design and fictional measurement exercise, 1 December 2026. **No real patients, local service measurements, clinical thresholds, staffing estimates or deployment evidence.** The module supplies a calibration preparation and out-of-time validation structure, not a calibrated hospital simulation.

The earlier [hospital flow laboratory](../../../research/simulations/hospital-flow/README.md) demonstrates coupling between abstract service queues. Its quantities remain hypothetical. Before using such a model locally, establish whether actual pathway definitions, timestamps, case mix, resource measurements and observation completeness are suitable.

## Measurement structure

The declared roster includes all fictional eligible episodes and their expected stages. The prototype measures six stage pairs:

| Stage pair | What must be separately established in an actual study |
|---|---|
| Arrival to assessment | Consistent arrival and appropriate assessment definitions; retain people not yet assessed |
| Diagnostic start to result | Actual acquisition/start, final result availability, interpretation and appropriate subsequent action |
| Admission decision to ward transfer | Actual decision definition and transfer into suitable staffed capacity |
| Ward transfer to readiness | Independently appropriate readiness decision, not a model's inferred discharge instruction |
| Readiness to departure | Actual departure and unresolved barriers, not an administrative closure |
| Departure to receiving confirmation | Verified receiving-service event and accountability; confirmation alone need not establish appropriate care |

The fixture assumes route membership and expected stages are already declared; this is not a valid prospective eligibility rule for real patients. A real study must prespecify when each stage becomes applicable, distinguish a missing timestamp from an event that never occurred, and preserve patients who do not follow the expected pathway. Route selection may itself be affected by an intervention.

The observation window ends at a fixed interval after arrival. Pair completeness is assessed only after the window matures. A missing stage remains unknown; a later recorded stage does not fabricate earlier timestamps. The report does not estimate censored event-time distributions, competing risks, actual patient-level wait distributions for unresolved cases or causal effects.

## Temporal validation

The fictional fixture comprises 300 invented episodes, 1,631 timestamp records and 66 capacity rows across two sites. Entries before day 20 form the development partition (200 episodes); later entries form a held-out partition (100). Training uses only records actually visible by the split and only mature observations. Later records cannot enter the training calculation. In particular, cases close to the split may be excluded from fitted complete-case fractions because their window has not matured. Their counts remain visible.

Two descriptive estimators are compared: a pooled training fraction among observed timestamp pairs and a weekday/weekend-stratified fraction. Thresholds, durations, calendar and changes are invented. The observed holdout interval treats missing mature pairs as potentially within or outside the invented threshold. Distance from that interval is zero if an estimator falls inside it and otherwise equals the distance to the closer endpoint. It is not a statistical calibration test or confidence interval. Pooled and stratified estimators are not automatically ranked: subgroup size, missingness, uncertainty and different estimands matter.

## Computed example

| Stage pair | Training observed-pair fraction | Holdout possible fraction among mature declared pairs | Pooled estimate outside interval |
|---|---:|---:|---:|
| Arrival–assessment | 68.3% | 38.0–58.0% | 10.3 pp |
| Diagnostic turnaround | 67.0% | 55.2% | 11.8 pp |
| Boarding | 56.1% | 25.3–38.7% | 17.5 pp |
| Ward–readiness | 56.7% | 44.0–64.0% | 0.0 pp |
| Readiness–departure | 68.7% | 53.3–66.7% | 2.0 pp |
| Departure–receiver | 87.2% | 48.0% | 39.2 pp |

All numbers are fictional and the threshold choices have no clinical meaning. The fixture deliberately changes service timing after the split. Five of six pooled estimates lie outside the respective held-out missingness interval. This demonstrates that one observed historical rate cannot establish later reliability. It does not show that an actual hospital's performance changed, that a particular intervention causes delays, or that a model can forecast them.

The resource component independently records declared assessment and diagnostic opportunities, physical beds, staffed beds, occupied beds and receiving slots, with missing rows and missing fields. An occupancy count exceeding staffed capacity is retained as a descriptive flag, not a staffing rule. Resource sums across day snapshots are not automatically hours, staff-days or throughput. The report does not fit the existing hospital flow laboratory to these resource rows.

## Reproduction

From the repository root:

    node implementation/hospital-2040/calibration/test_model.mjs
    node implementation/hospital-2040/calibration/cli.mjs verify
    node implementation/hospital-2040/calibration/cli.mjs example

The pure functions and named regression bodies passed 285 adapted assertions in isolated JavaScript. The test originally made an overly broad assumption that every stage pair must have missing data; the corrected tests explicitly cover both complete and incomplete pairs. Native filesystem invocation and independent replication remain outstanding.

## References

Project-derived [hospital measurement dictionary](../OPERATIONAL_MEASUREMENT.md), [hospital-flow laboratory](../../../research/simulations/hospital-flow/README.md), [comparative protocol](../../../research/protocols/hospital-operating-model.md), [fixture](fixture.mjs), [model](model.mjs) and [computed summary](example-summary.json). See [local calibration worksheet](LOCAL_DOSSIER.md), [data contract](DATA.md) and [research protocol](../../../research/protocols/hospital-calibration-validation.md). No external clinical effect or standard is asserted.
