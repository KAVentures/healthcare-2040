# Shared dependency and fallback capacity laboratory

Synthetic one-period service availability accounting, not engineering assurance or clinical safety. An invented shared disruption disables the primary service and may also disable the alternative. Independent private failures are assumed conditional on the common state. The alternative can serve only a stipulated fraction of displaced homogeneous work. No real device, procedure, patient, failure rate, response time or clinical intervention is modeled.

The model enumerates all sixteen binary combinations of shared state, alternative exposure to shared failure, and private failures. It calculates joint unavailability, expected primary delivery, alternative contribution and unresolved work. Independence of private failures and of shared-event exposure is a stipulated property, not evidence. The alternative capacity fraction is conditional on availability, not a staffing calculation. No switching dynamics, queue, clinical urgency, imperfect observation, control logic or real recovery is represented.

900 sensitivity combinations and 4506 explicit assertions executed directly in JavaScript. Node filesystem reproduction supplied but not independently executed.

    node --input-type=module -e 'import {grid,csv} from "./research/simulations/physical-care-dependencies/model.mjs";process.stdout.write(csv(grid()))'
    node research/simulations/physical-care-dependencies/test_model.mjs

[Examples](examples.csv) · [Sensitivity](sensitivity.csv). No empirical calibration or clinical decision.
