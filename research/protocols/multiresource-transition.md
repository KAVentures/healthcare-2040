# Protocol concept: calibrating a quantitative healthcare transition model

Draft for #5, #6, #7 and #20. Unregistered research design. No patient-level data or clinical deployment.

## Question

How much of a measured improvement in information-intensive work becomes additional appropriate care, lower burden or reduced cost when physician, nursing and physical receiving resources interact? Which constraints and demand responses determine the result?

## Stage 1: baseline reconstruction

Select actual services with different resource constraints and maturity. Define the eligible episode, case mix, time origin, alternative routes and endpoint. Collect observed time by role, staff stock/entry/exit, productive service hours, actual receiving slots, arrivals, removals and completions, and waiting distributions. Reconcile resource and cash ledgers. Identify unavailable services and unmet need independently of the digital workflow. Record uncertainty, data missingness and changes in definitions.

## Stage 2: comparative intervention

Compare an appropriately validated task-level intervention, a conventional receiving-capacity intervention and a combined pathway design where feasible. Prespecify primary outcomes, design, independent adjudication, clustering, sample size, concurrent changes and spillovers. No patient receives an unapproved clinical action. Include workload, corrections, staffing, clinical outcomes, serious harms, equity and patient costs.

## Stage 3: model calibration and validation

Fit baseline task and capacity parameters using measured data, not the desired intervention effect. Separate calibration and holdout periods or settings. Validate predictions of multiple outputs, including binding resources, throughput, backlog and workload. Use patient-level queue models for wait distributions only when data and design warrant it. Include structurally different models and compare residual errors.

Estimate intervention effects using appropriate causal designs. Do not simply attribute all observed changes in demand or staffing to AI. Include parameter dependence, heterogeneity and uncertainty, rather than assigning independent uniform priors by default.

## Stage 4: outcome linkage

Choose clinically meaningful endpoints and follow the entire eligible cohort, including people who do not complete via the indexed route. Assess competing routes and missingness. Estimate appropriate disease-specific transitions and causal effects before using an outcome or health-economic model. Do not translate additional episodes into lives saved without valid evidence.

## Falsification and publication

If observed constraints do not match model predictions, adjust the structure transparently; preserve the failed version. If combined investment fails to improve prespecified patient or operational outcomes, report it. Publish authorized aggregate data, definitions, code and uncertainty, with independent review. No clinical or funding decision is authorized by a model run.
