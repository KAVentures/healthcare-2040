# Results — multi-resource service contracts

**Synthetic model results only.** The exact [model](model.mjs) was run in isolated JavaScript during preparation. The [summary](summary.json) and four matched comparison files reproduce this experiment's fictional parameter grid.

## Design and verification

768 contexts × eight policies = 6,144 runs, each with 48 ticks (294,912 periods). There are 5,376 nonbaseline comparisons against local-only, plus 2,304 remote incremental comparisons against equal-purchased-unit local incremental capacity. The model executed 7,898,521 explicit in-model consistency assertions, with 768 separate guarded-invariance comparisons. Enumeration is not a probability distribution or empirical sampling.

## Comparison with local-only

| Policy | All count and area endpoints nonworse | Inherited final count improved | Inherited area improved | Ordinary count loss anywhere | Ordinary area loss anywhere |
|---|---:|---:|---:|---:|---:|
| Open-preempt | 0 | 450 | 634 | 576 | 768 |
| Open-guarded | 572 | 618 | 680 | 72 | 192 |
| Nominal-reservation | 572 | 606 | 668 | 72 | 192 |
| Local-incremental | 768 | 704 | 768 | 0 | 0 |
| Remote-incremental-open | 719 | 692 | 754 | 0 | 48 |
| Remote-incremental-reserve | 719 | 692 | 754 | 0 | 48 |
| Remote-incremental-preempt | 0 | 635 | 715 | 324 | 768 |

Each row counts contexts out of 768. These are outcomes under the stipulated rules, not estimated performance rates at real healthcare institutions. A count-preserving policy can increase backlog exposure. The local-incremental result follows from this particular resource allocation and demand construction; it does not establish a general theorem that local investment is always optimal.

## Equal purchased units, different service outcomes

Both incremental strategies buy 288 aggregate abstract capacity units per run (two packages of three complementary resource units per tick over 48 ticks). Realized capacity can differ due to site-specific losses and shared dependencies. Across all contexts the local-incremental strategy purchases 221,184 and realizes 188,928 units; each remote-incremental policy purchases 221,184 and realizes 212,544 units. These are not monetary comparisons.

| Remote policy versus local-incremental | Higher inherited final count | Lower inherited final count | Lower inherited backlog area | Higher inherited backlog area | All endpoints nonworse |
|---|---:|---:|---:|---:|---:|
| Incremental-open | 214 | 394 | 521 | 245 | 0 |
| Incremental-reserve | 178 | 418 | 491 | 275 | 0 |
| Incremental-preempt | 192 | 361 | 534 | 234 | 0 |

In this grid none of the remote incremental comparators nonworsens every count and area endpoint against the local incremental comparator. This is a joint site-specific preservation definition, not an outcome-weighted social welfare estimate. Some remote policies improve inherited backlog exposure in many contexts while reducing inherited final counts in others. Where capacity is placed and which stage uses it matter as well as total purchased capacity.

## Reservation adherence

| Policy | Plans issued | Actions on target | Completed plans | Canceled plans | Live plans |
|---|---:|---:|---:|---:|---:|
| Nominal-reservation | 7,668 | 3,204 | 5,682 | 1,128 | 858 |
| Remote-incremental-reserve | 10,212 | 6,000 | 8,494 | 1,080 | 638 |
| Remote-incremental-preempt | 15,576 | 8,388 | 11,503 | 1,920 | 2,153 |

Each plan is an event, not necessarily a unique obligation. Completed, canceled and live plans partition issued plans. On-target action is a subset of completed plans. Delayed action and return are not equivalent to timely appropriate care.

## Named counterexample: ordinary-first priority is not enough

Context: cohort 18, source outage 10 ticks, transfer lag 1, load 2, receiver capacity loss, steady permissions, independent contract dependency. The source and receiver capacity vectors are identical between the local-only and guarded open-transfer policies. Only the coupling mechanism makes a previously accepted remote workload consume non-deferrable shared coordination resource before ordinary work.

| Scenario | Ordinary final counts (sites 0/1/2) | Ordinary backlog areas | Inherited count | Inherited area |
|---|---|---|---:|---:|
| Local-only | 106 / 96 / 96 | 191 / 75 / 0 | 18 | 448 |
| Guarded transfer, no support coupling | 106 / 96 / 96 | 191 / 75 / 0 | 18 | 276 |
| Guarded transfer, coupled support | 106 / 96 / 96 | 191 / 200 / 0 | 18 | 297 |

The coupled fixture pays 24 support units at receiver 1 and nine at receiver 2. No support is unmet. Despite guarding discretionary dispatch and admission until after ordinary work, the shared mandatory support charge increases receiver 1 ordinary backlog area from 75 to 200 while leaving final ordinary completion counts unchanged. The inherited cohort resolves earlier than local-only in this fixture. This exhibits a trade-off, not evidence that a specific clinical support activity causes harm.

## Named stress context: capacity availability is not completed service

Context: cohort 36, outage 18 ticks, lag 3, load 3, correlated receiver demand surge and loss, temporary revocation at receiver 1, coupled support and shared extra capacity dependencies.

| Policy | Inherited final count | Inherited area | Ordinary final counts | Ordinary areas |
|---|---:|---:|---|---|
| Local-only | 0 | 1512 | 139 / 152 / 152 | 1384 / 934 / 934 |
| Open-preempt | 0 | 1512 | 127 / 147 / 30 | 1870 / 1090 / 2893 |
| Open-guarded | 0 | 1512 | 139 / 149 / 152 | 1384 / 1045 / 934 |
| Nominal-reservation | 0 | 1512 | 139 / 149 / 152 | 1384 / 1045 / 934 |
| Local-incremental | 6 | 1494 | 162 / 152 / 152 | 972 / 934 / 934 |
| Remote-incremental-open | 3 | 1497 | 139 / 164 / 153 | 1384 / 688 / 906 |
| Remote-incremental-reserve | 3 | 1497 | 139 / 164 / 153 | 1384 / 688 / 906 |
| Remote-incremental-preempt | 3 | 1497 | 135 / 164 / 113 | 1549 / 688 / 1709 |

The two investments each buy 288 units. Local realizes 180; remote realizes 228. Nevertheless local completes six inherited obligations and guarded remote completes three. The guarded remote reservation policy issues 14 plans, completes three, cancels four, retains seven live plans and delivers zero actions on their planned tick. More realized aggregate units do not guarantee more appropriate or completed service.

## Limitations

The model uses homogeneous inherited obligations, FIFO ordinary work, deterministic resource vectors, fixed capacity and shock schedules, assumed coupling charges, simplistic permissions and no clinical priority, outcomes, actual staffing, facility travel, patient preferences, costs or safety constraints. No unmet support occurred across this grid. It therefore demonstrates effects of *paid* coupling charges, not the empirical behavior of an unpaid-support failure. The conditional guarded invariance check applies only to identical resource budgets and arrivals without the support mechanism. Broader claims about ordinary-care protection require independent clinical and operational evaluation. No general ranking or clinical policy is inferred.

## References

Project-derived calculations: [model](model.mjs), [summary](summary.json), [comparisons: none](comparisons-none.csv), [surge](comparisons-surge.csv), [loss](comparisons-loss.csv), [correlated](comparisons-correlated.csv). Related methodology: [reservation-capacity model](../reservation-capacity/README.md), [working note](../../working-papers/multiresource-capacity-contracts.md).
