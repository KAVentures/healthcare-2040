# Clinical surveillance and rare events

## Exposure and denominators

Track actual eligible and exposed episodes, version, action scope, duration, patient outcome follow-up and relevant service context. Distinguish near miss, potential harm, actual harm, clinical error, security incident and unresolved execution. An adverse event is not automatically caused by the model. Use appropriate independent clinical adjudication and causal evaluation.

A report of zero observed events is not a proof of safety. For independent identically distributed Bernoulli events with complete ascertainment, a one-sided 95% upper bound after n zero-event exposures is 1−0.05^(1/n). For 300 exposures it is about 0.994%, and for 30,000 about 0.00999%. Actual cases may cluster and events may be missed; the formula then does not directly apply. These are illustrative statistical bounds, not clinical tolerances.

## Monitoring design

Prespecify clinically meaningful event types, denominator, follow-up, ascertainment, subgroup monitoring, escalation responsibility and correction. Include ordinary-care comparator and concurrent changes where applicable. Evaluate how missingness or selection can distort apparently improving rates. Use suitable sequential methods when repeatedly inspecting outcomes; repeated unadjusted confidence intervals are not an error-controlled monitoring plan.

## Shared failures and recovery

A version or shared data source may create dependence across many institutions. Evaluate correlated errors, exposure windows, version inventory and actual fallback. A detected failure may require temporary restriction of a narrow scope or a wider response according to accountable local clinical and security processes. Reconcile outstanding actions, maintain ordinary care routes, and investigate root causes.

Do not release patient identifiers or sensitive records into the public repository. Publish appropriately authorized aggregate results, negative findings, and independent appraisal.
