# Synthetic resource and transition laboratory

Pure deterministic JavaScript research prototype. No patient information, clinical decision, Swedish legal liability, resource forecast or real budget is represented. Execute only on invented configurations.

## Reproduce

From the repository root:

    node systems/sweden/transition-pilot/test_model.mjs
    node systems/sweden/transition-pilot/cli.mjs summary
    node systems/sweden/transition-pilot/cli.mjs example
    node systems/sweden/transition-pilot/cli.mjs grid

The model processes arrivals and resources over abstract integer periods. It separates source case, draft, review, independent readiness marker, accepting receiver, departure, receiving service, verification and recording. The readiness marker is a fictional event generated for the challenge; it is not medical judgment. There is no patient-specific prediction, clinical urgency, prioritization algorithm, inference, AI integration or actual messaging.

## Simplifications

- All modeled nondeclined cases require the same simplified sequence. The real pathway may not require each stage or this order.
- Ordinary demand receives priority. Each resource has a fixed invented capacity and an ordinary workload. Ward occupation is tracked separately; inadequate modeled ward capacity is an uncovered-demand marker, not a realistic bed allocation.
- Missing input consumes review resource; a correction invalidates a reviewed revision and sends the case back for preparation. The model does not implement real source authenticity or legal access.
- Outage interrupts candidate preparation, not the whole health service. Real common-mode failures may affect more components and require independent continuity measures.
- A declared decline removes the case from this toy transition process while retaining the source denominator. Continuing ordinary care and associated costs are outside the model.
- Recording delays affect visibility of final verification, not when a simulated event occurred. Actual service and verified outcome are distinct, but simulated service times are not external evidence.
- Resource units and costs are abstract, homogeneous within a type and not calibrated. No national or local healthcare expenditure is represented.
- The model checks cohort arithmetic, resource conservation and transfer balance. It cannot establish clinical or external validity.

## Grid

864 contexts vary arrivals (1, 2, 4 per period), municipal and review capacity (2, 4, 8), missingness, corrections, candidate outage, recording delay and decline. Each context has four matched invented configurations: ordinary, strengthened, candidate and combined. Strengthened ordinary adds municipal resource units; candidate adds outpatient units and changes a fictional draft cost; combined adds both. These are deliberately specified scenarios, not measurements of AI effects or a probability distribution over real settings.

The grid runs 3,456 deterministic configurations for 20 periods, or 69,120 modeled period records. Report at cutoff 19 with horizon 10. Mature cases have a complete declared horizon by cutoff. The report counts observed departure, observed service and currently recorded verification within that horizon. Later verification recording cannot increase an earlier report. The broad bounds on completion treat every case not recorded as complete as potentially unknown; they deliberately do not model clinical outcome misclassification or competing events.

## Verification

The exact pure model was executed in isolated JavaScript while preparing the branch; an initial grid check passed 13,824 assertions for cohort arithmetic, stage counts and joint cash balance. The committed regression suite was also executed in isolated JavaScript with imports/exports removed and a simple equivalent assertion adapter: 26,964 assertions passed, after correcting an off-by-one expectation in the zero-based fictional event timeline. Historical prefix invariance, transfer cancellation and capacity edge cases were checked. See [test model](test_model.mjs). No independent reproduction, calibrated data or native CI result is asserted.

## References

[Source check](SOURCE_CHECK.md), [evaluation protocol](PROTOCOL.md), [economic accounting](ECONOMICS.md), [closed-loop contracts](../../../implementation/deployment/closed-loop-contracts/README.md). All simulation outputs are invented.
