# Separate observed resources, modeled lifetime value and actual cash

Research note, not a recommendation for expenditure, reimbursement or clinical implementation.

## Published model extraction

Lyth and colleagues modelled Swedish screening with and without AI using hypothetical cohorts of 1,000 each. The model was published online in July 2025 and appears in a 2026 journal issue. The following numbers describe the model, not an observed trial budget. [^e478]

| Item | Model-reported result |
|---|---:|
| Total lifetime cost, intervention | EUR 3,468,967 |
| Total lifetime cost, comparator | EUR 3,528,288 |
| Reported incremental saving | EUR 59,320 |
| Incremental QALYs | 10.8 |
| Screening-related incremental cost | EUR 552 |
| Human reading-cost reduction | EUR 20,703 |
| AI licence cost within model | EUR 20,840 |
| Reading-count reduction | 11,810 |
| Probabilistic simulations | 1,000 |
| Share model-dominant | 95.2% |

Subtracting the rounded total cost entries gives a EUR 59,321 saving, one euro different from the reported incremental value. Retain the authors' reported EUR 59,320 and disclose the rounding discrepancy. Reading-cost reduction less licence cost alone yields an incremental EUR 137. The difference to the EUR 552 screening increment is EUR 415, a residual, not an independently measured resource category. Combining the reported screening increment with the reported total increment implies modeled downstream incremental cost of minus EUR 59,872. This decomposition is arithmetic, not a reproduced Markov model.

The 95.2% share describes the authors' probabilistic model conditional on its structure and sampled parameters. It is not a frequentist confidence level for a real deployment, not an independently calibrated probability, and not a local risk guarantee.

## Scope of sensitivity analysis

The authors considered configurations with different human-reading requirements and an outsourced-reading scenario. Some less human-intensive scenarios had lower modeled screening cost but smaller modeled QALY gains. This does not support selecting a clinical routing threshold from economic results. Actual clinical comparability, patient safety, legal authority and local feasibility must be established separately. [^e478]

In the published-model arithmetic laboratory, vary separately the retained fraction of modeled downstream savings, screening-cost increment, extra implementation cost, and delayed or absent realization of modeled health gains. These are exploratory counterfactuals, not an updated model, a joint probability distribution or an inferred causal mediation model. A zero downstream-savings scenario is particularly informative because the original base screening increment is positive.

## Local budget perspective

The screening provider may incur licenses, integration, training and review costs now while any later health-service benefits occur elsewhere. A reduction in reads may free staff capacity without reducing contracted payroll. Time may be reallocated to appropriate additional care, reduce overtime, improve staff experience or remain unusable due to scheduling constraints. These outcomes must not all be counted as the same cash saving.

For a real organization construct separate ledgers for actual resource use, payer/provider cash flow, patient and caregiver cost, capital, recurrent expense, and any independently justified long-term effects. Account for added diagnostic work, receiving capacity, additional treatment and surveillance, overdiagnosis and patient burden. Measure ordinary-care improvement alternatives. Never infer lifetime outcomes from screening reads or recalls alone.

## References

[^e478]: Lyth J et al. Eur Radiol. 2026;36:754–764. https://doi.org/10.1007/s00330-025-11821-9 [E478](../../../evidence/SOURCES.md#e478).
[Source check](SOURCE_CHECK.md), [operational measurement](OPERATIONS.md), [reproducible model](MODEL.md).
