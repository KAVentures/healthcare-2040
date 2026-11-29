# Protocol concept: generator, verifier and escalation architecture comparison

Draft for #7 and #18. Offline-first; no clinical deployment implied.

## Objective

Compare whole-workflow residual failure, appropriate completion, time, cost and accessibility among candidate architectures for a narrowly defined task. Primary endpoint and acceptable margin must be set with independent clinicians and patients before testing, based on the intended use and comparator.

## Arms

Select feasible arms for the task: current practice; AI assistance with existing review; generator plus deterministic validation; generator plus model-based verification; independent parallel human/AI or model assessments; bounded delegation with escalation in simulation. No arm is presumed optimal. Prospective live arms require separate authorization and evidence.

## Sampling and labels

Use representative eligible and out-of-scope cases; separately oversample rare and serious failure classes for stress testing, preserving distinction between natural prevalence and designed stress distribution. Define error severity, meaningful omissions, inappropriate actions, and patient/workflow endpoints. Use independent blinded adjudication when possible, multiple reviewers for ambiguous cases, and documented resolution. Do not use the generator's own opinion as ground truth.

## Measurements

- Generator failures and clinically relevant severity per defined exposure.
- Monitor sensitivity conditional on actual failure, by class; false-alarm rate conditional on valid output.
- Corrective success, new errors introduced, residual failure and recovery.
- Accepted coverage, deferred case outcomes, escalation delay and availability.
- Patient-episode outcomes, repeated actions, subgroup performance, staff burden, latency and total cost.
- Correlated failures, common input errors, distribution shift, context and tool failures.

Use a separate calibration set for thresholds, then lock the architecture for confirmatory evaluation. Report confidence intervals, missingness, clustering, sample size and multiple comparisons. Do not infer rare-event safety from zero observed failures in small samples.

## Progression

After offline evidence and review, consider authorized silent local evaluation, then an appropriately governed bounded pilot with outcome and incident monitoring. Stop or revise when safety, equity, continuity, legal scope or benefit gates fail. Assess the exact system and re-evaluate material changes. Publish negative results and a non-sensitive summary.
