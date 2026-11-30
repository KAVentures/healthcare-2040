# Physical-care capacity laboratory

Invented fluid service opportunities, not actual surgeries, clinical scheduling, patient outcomes or staffing requirements. No hardware controls or clinical instructions. Two abstract groups have different arrival counts but otherwise identical transitions. They are not demographic categories.

New opportunities enter preparation at period end. Prepared work enters a ready queue; starts require simultaneously available room, team and, for the stipulated robotic fraction, device capacity. A fixed robotic share is assumed even during outage: the model deliberately does not dynamically convert cases to conventional care. The duration multiplier changes abstract room, team and device usage for robotic work. No clinical case selection, time-varying schedules or emergency priorities are represented.

A stipulated fraction of robotic starts enters an interruption ledger; reconciliation uses an independent abstract resource, then transfers work to the receiving stage. This is bookkeeping, not a model of intraoperative rescue: there is no guarantee of safe recovery, and a real interruption can require immediate clinical action. All other starts enter the receiving queue directly. Each stage transfers work for the next period. Completion means exit from this mathematical perimeter only.

Within a queue, capacity is shared proportionally to current group stocks; this is not clinical allocation. A recovery outage can reduce reconciliation independently of device availability. Existing interrupted work can wait indefinitely, which is an intentional abstraction unsuitable for clinical use. No clinical outcomes, actual resource prices, variability, staff mix, deterioration, withdrawal or outside care are represented.

1248 longitudinal rows, 1440 full-factorial sensitivity combinations, 66 explicit assertions and 1359072 internal checks executed in JavaScript. Node filesystem reproduction supplied but not independently run. The sensitivity combinations are not independent observations or probabilities.

    node research/simulations/physical-care-capacity/cli.mjs summary
    node research/simulations/physical-care-capacity/cli.mjs trajectories
    node research/simulations/physical-care-capacity/cli.mjs sensitivity
    node research/simulations/physical-care-capacity/test_model.mjs

[Inputs](inputs.json) · [Summary](summary.csv) · [Results](RESULTS.md). No empirical calibration.
