# Independent reference sampling for follow-up flags

Research-only companion to the [panel audit](../../../implementation/primary-community-2040/panel-audit/README.md). No actual patients, clinical eligibility rule, clinical threshold or empirical performance estimate.

## What is measured

A separately defined candidate opportunity frame is partitioned into flagged and unflagged strata. Reference reviewers sample each stratum, ideally by a reproducible probability design independent of model output beyond stratification. The reference label is whether the prespecified unresolved eligible opportunity actually exists. Record positive, negative and uncertain labels; do not treat uncertain as negative. This model does not establish that the candidate frame itself includes all eligible opportunities.

The exact finite-population logical range in a stratum is confirmed sampled positives to confirmed positives plus sampled uncertain cases and unsampled cases. These bounds require correct known labels, not random sampling. They are intentionally broad. The ratio bounds for sensitivity combine the two strata, with undefined all-negative cases explicitly represented. Precision is conditional on the flagged population.

With simple random sampling without replacement in each stratum, expanding observed proportions estimates category totals. The expansion is unbiased for fixed category totals, but ratios of estimated totals are not generally unbiased. The projected ranges assign uncertain sampled labels to each extreme; they are descriptive conditional estimates, not confidence intervals and not exact finite-population identification bounds. Sampling variance, reference error and frame incompleteness remain separate. The supplied variance estimates are for expanded binary counts only, conditional on the given sampling design; no confidence interval for the ratio is computed. A singleton sample cannot estimate its own within-stratum variance. Sampling only flagged records leaves projected sensitivity unavailable.

## Reproduce

    node --input-type=module -e 'import {sensitivity,csv} from "./research/simulations/panel-reference-validation/model.mjs";process.stdout.write(csv(sensitivity()))'
    node research/simulations/panel-reference-validation/test_model.mjs

The 96 scenarios are invented rounded sample counts under varying review allocation, unflagged positivity and uncertainty. They are not repeated random samples or probabilities. 206 verification checks and 192 additional scenario range checks were executed directly in JavaScript during preparation, including exhaustive small integer interval tests. Node filesystem reproduction remains unexecuted.

Use the method to design independent validation, not to choose clinical follow-up thresholds or direct care. Real review requires a credible candidate frame, documented sampling, clinical reference criteria, blinded adjudication when feasible, uncertainty, missingness and statistical review. No patient data.
