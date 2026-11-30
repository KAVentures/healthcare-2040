# Functional outcome observation laboratory

Invented cohort counts. Known death is a separate outcome; only function among known survivors may be missing. No actual patients, intervention effects or clinical thresholds. The all-cohort alive-and-meeting-function outcome is one possible prespecified endpoint, not a universal definition of healthy ageing.

A complete-case proportion conditions on observed survivors. Logical bounds allocate unknown functional outcomes to either endpoint, while known deaths cannot meet the composite. Contrasts are interval differences, not statistical confidence intervals. The finite grid varies stipulated death fraction, missing functional observations and positive fraction among observed survivors against a fixed fictional comparator.

Example: candidate cohort {"N":1000,"D":150,"F":357,"G":153,"U":340}; comparator {"N":1000,"D":200,"F":432,"G":288,"U":80}. Complete-case contrast 10.0 percentage points; all-cohort contrast may range from -15.5 to 26.5 points. No sign is identified. Vital status is assumed complete; reference misclassification and selection into cohorts are not modeled.

The model was executed in JavaScript during preparation, including 7698 assertions with exhaustive small integer cohort counts and grid checks. Node filesystem reproduction is supplied but not independently executed.

    node --input-type=module -e 'import {grid,csv} from "./research/simulations/healthy-lifespan-observation/model.mjs";process.stdout.write(csv(grid()))'
    node research/simulations/healthy-lifespan-observation/test_model.mjs

[210 sensitivity rows](sensitivity.csv) · [WP034](../../working-papers/034-healthy-lifespan.md). No clinical effect or causal conclusion follows.
