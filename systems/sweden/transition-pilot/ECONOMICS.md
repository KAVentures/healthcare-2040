# Cross-actor economics and resource accounting

Research design and fictional accounting. All model costs are invented abstract units, not SEK, actual costs, budget estimates, compensation rates, prices or statutory payment liabilities.

## Perspective

Separate regional provider resource use, municipal resource use and patient costs. In a fuller evaluation add other payers, providers, caregivers and societal costs as applicable; prevent double-counting between perspectives. Each cost has a unit, price year, source, scope, volume, uncertainty and recurrent or one-time classification.

Resource use and payment flows are distinct. A transfer from actor A to actor B changes local affordability but is not itself a joint resource saving. Any real Swedish payment arrangements require independent legal and financial review of applicable law and signed local agreements. No simulated amount determines what an organization owes. See [official-source check](SOURCE_CHECK.md).

## Proposed parameter register

| Parameter | Unit | Empirical requirement | Current value |
|---|---|---|---|
| Ward care resource | Staffed bed-period, marginal and fixed cost | Actual local capacity and cost accounting | Unknown |
| Outpatient coordination | Active qualified staff minutes | Time study, pay and overhead | Unknown |
| Municipal assessment and service | Active service minutes by profession | Actual staff and activity data | Unknown |
| Independent review | Minutes and clinical opportunity cost | Review, rework and exception sampling | Unknown |
| Transport | Actual journey and cost | Local data and patient burden | Unknown |
| Integration | One-time and recurring expenditure | Procurement and maintenance records | Unknown |
| Model use | Usage, contract, hosting, support | Actual configuration and contract | Unknown |
| Patient and caregiver burden | Time, travel, direct expenditure | Voluntary accessible measurement | Unknown |
| Ordinary displaced care | Service episodes and resource-hours | Capacity and demand measurement | Unknown |
| Correction and downtime | Actual workload and recurring recovery | Incident and service logs | Unknown |
| Payment transfers | Payer, recipient, amount and basis | Applicable agreement and verified liability | Unknown |

For each parameter preserve source identity, data access, currency and year, uncertainty, denominator, inclusion/exclusion, owner and independent review. Do not treat national average expenditure as the marginal cost of a specific episode.

## Accounting identity

For actors i, let R_i be resource costs and T_i net transfer receipts. With all transfer endpoints included, sum T_i = 0. Net outflow N_i = R_i − T_i, and sum N_i = sum R_i. This is bookkeeping, not a social welfare model. It assumes no external transfer endpoint. Costs and transfers must be measured independently; a negative net outflow does not mean negative use of clinical resources.

The synthetic model reserves ordinary work before candidate processing, records available and used resource units, and records unmet ordinary resource demand and ward occupancy shortfall. Costs are simple additive invented per-event units and fixed costs. Declined cases leave the modeled transition process, but actual ordinary care after decline is not represented; do not interpret this as reduced real healthcare resource use. It also omits baseline labor costs and external services. Its joint costs are limited to modeled incremental activity, not full cost of care.

## Decision framework

1. Establish whether actual clinical outcomes and safety are acceptable.
2. Compare candidate, strengthened ordinary and combined approaches with measured local resources and uncertainty.
3. Assess joint incremental cost and distribution by actor; identify omitted costs and downstream displacement.
4. Assess actual local affordability, recurrent support, staffing and contingency.
5. If coordination would be mutually beneficial but locally unaffordable, explore lawful financing alternatives separately with accountable decision bodies.
6. Retain the option of ordinary improvement, redesign or retirement.

The current model supplies no recommendation on staffing, rates, liability, contract design or allocation.

## References

[Swedish legal source orientation](SOURCE_CHECK.md), [cross-boundary economic working note](../../../research/working-papers/006-cross-boundary-incentives.md), [time-conversion protocol](../../../research/evidence-pilots/time-conversion/PROTOCOL.md), [projection framework](../../../implementation/financing/PROJECTION_FRAMEWORK.md). The algebra is a derived bookkeeping identity; model inputs are entirely synthetic.
