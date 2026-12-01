# Data and interpretation contract

All records in this research repository must remain fictional. The format is not a staff roster, budget system, evidence registry, clinical permission engine or project-management standard.

## Catalogue

The schema is version 1. Each package has a unique ID, descriptive title, stage, list of unique prerequisite package IDs, distinct required role categories, unique deliverable identifiers, positive duration divisible by five, nonnegative startup cost and nonnegative cost per working period. Dependency cycles and missing references are rejected. The catalogue's order is a tie-breaker, not a priority judgment.

## Context

| Field | Meaning |
|---|---|
| schema | Version 1 |
| id | Distinct fictional context |
| horizon | Positive multiple of five days |
| budget | One nonnegative abstract amount per five-day period |
| roles | One nonnegative availability vector per named role |
| blocks | Package, earliest permitted planning day, abstract reason |
| delays | Package and additional planned duration, multiple of five days |
| priority | Ordered subset of unique package IDs |

An availability block is a planning constraint, not an authorization decision. A delay is an invented input, not a sampled distribution. Each role unit and money unit is deliberately abstract. A context cannot be interpreted as a real staffing or accounting recommendation.

## Output

Per period: start/end days, packages started, progressed and completed, waiting reason for every unfinished package that did not progress, role usage, startup, recurring and unused budget. Per package: earliest start realized by the heuristic, planned finish or null, completed/remaining work periods and one of three planning states. Overall: counts, total cost and scope notice. Finishing the final decision package indicates only that its fictional work was scheduled; it says nothing about decision content.

Waiting reason is the first applicable constraint in the chosen order: prerequisite, declared block, role capacity or period budget. Multiple constraints may coexist; counts of these reasons are not causal attribution. No optimization, prediction or statistical inference is performed. Every generated report should retain its input version.

## References

Internal project: [catalogue](catalogue.json), [model](model.mjs), [example contexts](contexts.json).
