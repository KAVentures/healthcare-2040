# Designing and evaluating independent verification

## Separate generation and checking

For each candidate action, specify what the checker observes: source records, proposed action, structured parameters, evidence, uncertainty, and policy. A checker that only reads the generator's explanation may fail to identify errors hidden by that explanation. Where appropriate, compare independent first-pass reasoning with direct critique, deterministic checks, and source-level verification. Test actual incremental benefit and cost.

Independence is a property of failure behavior, not a vendor label. Different providers can share training data, reasoning patterns or missing information. The same provider may produce useful checks but common-mode errors remain possible. Measure conditional detection given a material generator failure, false positives given a valid action, and residual harm after correction and recovery.

## Evaluation design

- Build representative cases with natural errors and independently adjudicated outcomes; separately construct stress cases for specific failure classes.
- Ensure checker access and resources match intended deployment. Record model/tool versions and whether outputs were generated independently.
- Measure severe error detection, omission detection, source verification, false alarms, induced errors, correction and escalation.
- Include cases with misleading rationale, missing data, contradictory evidence, shift and outages. Avoid exposing patients to deliberately incorrect output.
- Compare no checker, human review, deterministic checks, model checker and combined designs where ethically and operationally appropriate.
- Measure latency, review workload and downstream delay. Independent tests should not be selected by the system being evaluated.

## The assurance trade-off

More monitoring is not always better: it can add false alarms, delay and fatigue. Less monitoring is not necessarily safe. Optimize the entire architecture subject to locally established evidence and harm constraints. Review intensity should match task risk, not the general prestige of a model.

For high-consequence or irreversible actions, strong evidence, authorization, clear responsibility and appropriate safeguards remain essential. Test correction mechanisms as well as detection. An alert that nobody acknowledges is not a completed safety intervention.
