# Reproducible evidence arithmetic and fictional sequencing

Research-only. No model deployment, clinical prediction, clinical prioritization, actual costs or authorization. The published-source and invented operational layers are intentionally separated.

## Reproduce

From repository root using Node.js:

    node research/evidence-pilots/screening-investment/test_model.mjs
    node research/evidence-pilots/screening-investment/cli.mjs check
    node research/evidence-pilots/screening-investment/cli.mjs summary
    node research/evidence-pilots/screening-investment/cli.mjs sensitivity
    node research/evidence-pilots/screening-investment/cli.mjs bridge
    node research/evidence-pilots/screening-investment/cli.mjs plans

## Layer 1: reported count arithmetic

Use the separate analyzed arm denominators. Raw differences in counts across unequal arms are not the same as normalized per-participant contrasts. The trial reported 48,444 fewer screen readings across the intervention arm and 83 more recalls, corresponding to approximately 919.99 fewer reads and 1.50 more recalls per 1,000 analyzed participants. The additional screen-detected cancer rate is about 1.42 per 1,000. These descriptive differences are not causal mediation, patient outcomes or estimates of staff time. [^e468]

The trial reports a raw difference of 65 additional consensus meetings; the structured record intentionally omits the normalized contrast because the corresponding arm-specific counts were not extracted. It does not label recall without screen-detected cancer as a definitive false-positive diagnosis.

The resource bridge scales the published normalized differences by a hypothetical episode volume, assumes minutes per read/recall, additional review, proportion of reader time realizable and proportion convertible to cash. No parameter except the normalized count contrast is a measured MASAI effect. The illustrative hourly price is based on the separate economic paper's reported estimate (not a current price or a shared actual diagnostic wage). Review time and receiving work remain distinct. [^e478]

## Layer 2: economic model algebra

Decompose published model results into screening cost and implied downstream cost. The reported total incremental cost is -59,320 EUR, screening increment +552 EUR, downstream residual -59,872 EUR. The reading-cost/AI-licence difference is +137 EUR and residual screening increment +415 EUR. These are arithmetic identities based on rounded reported numbers, not actual cost accounting or independent disease-model reproduction. [^e478]

The sensitivity laboratory varies retention of modeled downstream savings and modeled QALY gains separately. Cost neutrality requires retained downstream savings equal to the adjusted screening increment and added expense. The retention factor is not estimated; the model does not give a new QALY prediction or cost-effectiveness probability.

There are 864 economic sensitivity combinations and 648 resource bridge combinations, all with unweighted hypothetical assumptions. No probability interpretation is valid.

## Layer 3: invented service and funding model

Each abstract eligible episode arrives in a specified period and requires reader work; a predetermined subset also requires receiving work. Candidate work requires additional review. Final adjudication is separate from the record becoming visible. Ordinary competing workload is reserved first, and unmet ordinary workload remains visible. Each episode can move at most one stage per period. The scan is not a clinical triage policy.

A project has capital, recurrent, lead time and declared prerequisites. Recurrent commitments are paid even before activation, while installation is pending. The budget must be met in every period. A late installation may incur costs without active capacity. The model assumes commitments persist, with no abandonment, salvage, credit, staff transitions, stochastic delays or uncertain future budgets.

The Pareto comparison uses completed within-horizon episodes, backlog area, receiving backlog area, invented financial outlay and unmet ordinary work, with no weighted aggregate. In the fixed grid the baseline remains nondominated because it has no incremental project cost. A favorable result in one endpoint does not imply overall superiority. Counts are conditional on the grid design.

## Results

The 768 contexts cover eight plans (6,144 evaluations), with 3,712 feasible runs and 44,544 modeled periods. Feasibility is fictional. The candidate-first plan is feasible in 256 contexts and has fewer verified within-horizon episodes than baseline in 64; more in 32 and equal in 160. Combined staged investment is feasible in 128 contexts, with more verified episodes in 37, fewer in 8 and equal in 83. These counts demonstrate why the modeled review bottleneck, timing and financing matter; they are not real-world frequencies.

The [derived record](derived.json) is generated from exact source aggregate inputs and invented context definitions. Results do not establish clinical benefit, real capacity, actual cost saving, optimal investment, acceptable risk or operational readiness.

## Verification

The exact committed arithmetic and sequencing modules and regression bodies were executed in an isolated JavaScript runtime with module imports removed, committed JSON values injected and a small assertion adapter in place of Node assertions. 1,276,086 assertions passed, covering 864 economic sensitivity combinations, 648 resource bridge combinations, 3,712 feasible service runs, 44,544 modeled periods, explicit invalid schedules, resource and cohort conservation, delayed visibility, and equality with the derived record. The assertion count measures repeated structural checks, not independent evidence. The filesystem CLI and native CI were not executed here.

## References

[^e468]: Hernström et al. MASAI screening performance analysis. https://doi.org/10.1016/S2589-7500(24)00267-X [E468](../../../evidence/SOURCES.md#e468).
[^e478]: Lyth et al. Swedish cost-effectiveness model. https://doi.org/10.1007/s00330-025-11821-9 [E478](../../../evidence/SOURCES.md#e478).

[Evidence source check](SOURCE_CHECK.md), [arithmetic](arithmetic.mjs), [sequencing](sequencing.mjs), [scenario definitions](SCENARIOS.md).
