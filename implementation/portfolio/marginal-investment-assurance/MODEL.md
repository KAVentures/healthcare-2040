# Exact two-holder, two-period marginal resource model

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Research and proposed organizational decision framework. No patient-level allocation, clinical authorization, legal opinion, or demonstrated cost-effectiveness.

## Domain

All values are abstract integers. There are two budget holders h=0,1 and two periods t=0,1. Cash or spending authority in a coordinate cannot be transferred to another holder or period in this specific model. These are independent per-period ceilings, not a cash-flow recursion. One nonfungible qualified staff resource has a separate ceiling in each period.

Two proposed projects A and B have stipulated resource costs and net-benefit contributions on two abstract outcome dimensions. There are three mutually exclusive donor-service choices: no release, efficiency, or reduction. The reduction has a stipulated outcome loss and consumes two units of donor-service slack. No loss is stipulated for the efficiency choice; that is an assumption, not evidence that actual efficiency is harmless.

| Choice | Cash holder 0 by period | Cash holder 1 by period | Staff by period | Gain or loss vector |
|---|---|---|---|---|
| Project A | (3,1) | (0,2) | (2,1) | +(4,1) |
| Project B | (1,2) | (2,1) | (1,2) | +(1,4) |
| No release | (0,0) | (0,0) | (0,0) | (0,0) |
| Efficiency release | (0,1) | (0,0) | (1,1) | (0,0) |
| Service reduction | (2,1) | (0,1) | (2,1) | -(2,1) |

The two projects may be selected separately or together, with additive costs and gains. Donor-release choices add their stipulated available funds and staff, and subtract their loss vector. Donor slack is either zero or two. The service reduction is disallowed when slack is zero, independently of estimated net gain.

## Exact feasible set and relaxations

Enumerate all four project subsets and three donor choices. Require donor slack to accommodate the declared reduction; require every cash cost coordinate to fit its corresponding base ceiling plus released amount; require each staff-period demand to fit its separate ceiling plus release. The finite enumeration contains every allowed package, so it exactly identifies feasibility in this domain. The model does not claim to evaluate real indivisible investment projects.

Compare two deliberately optimistic relaxations: pool all cash across holders and periods while retaining staff constraints, and pool both cash and staff across their respective coordinates. Any exact feasible solution is feasible under the first relaxation, and any solution feasible under the first is feasible under the second, by summing componentwise inequalities. Neither converse is guaranteed. All variants retain the donor-service slack gate.

For each exact feasible set, identify nondominated packages on the two net-gain coordinates (both higher is better). A finite nonempty set has at least one nondominated vector; iteratively following strict dominance from a dominated vector terminates because strict dominance is transitive and irreflexive. Duplicate gain vectors are retained as separate packages; cash and staff are constraints, not additional minimized objectives. This frontier therefore does not select the least-cost option among equal outcomes, and no welfare ordering or clinical decision follows.

## Executed results

The four cash ceilings and two staff ceilings independently take values 0,2,4. Donor slack is 0 or 2. All 1,458 contexts are enumerated, with 12 packages and three feasibility versions per context. An independent reference computes each exact resource inequality directly.

| Computational result | Count |
|---|---:|
| Synthetic contexts | 1,458 |
| Package feasibility evaluations, all variants | 52,488 |
| Exact feasible packages across contexts | 4,917 |
| Direct reference feasibility comparisons | 17,496 |
| Cash-pooled false feasible packages | 2,918 |
| Cash-and-staff-pooled false feasible packages | 4,434 |
| Contexts with at least one cash-pooled false feasible package | 1,038 |
| Contexts with at least one fully pooled false feasible package | 1,228 |
| Exact frontier dominance checks | 4,917 |
| Contexts with distinct nondominated gain vectors | 184 |
| Contexts where pooled frontier contains an unsupported package | 1,228 |
| Exact candidate rejections by donor slack gate | 2,916 |

These counts describe the unweighted fictional grid. They are not estimates of healthcare budget errors, probabilities, financial returns or clinical effects.

## Counterexamples

With base cash ceilings ((0,0),(0,2)), staff ceilings (0,0) and donor slack two, the reduction release makes total cash 6 and staff (2,1). Project A requires total cash 6 and staff (2,1). The pooled cash check passes. But holder 0 period 0 has only two units, less than the three required. No authorized transfer is modeled. The project is infeasible despite the equal totals.

With base cash ceilings ((0,2),(2,0)), staff ceilings (0,2) and donor slack two, the exact frontier includes retaining current care with vector (0,0), and project B combined with reduction with vector (-1,3). One outcome worsens and another improves. No dominance test can select between these vectors without additional values, clinical assessment and authority. If the loss dimension represents a mandatory unacceptable harm, the alternative must be excluded before this comparison. The model's slack gate is not a representation of all real safety constraints.

## Reproduction

    node model.mjs > reproduced-model.json
    node -e "const fs=require('fs');if(JSON.stringify(JSON.parse(fs.readFileSync('summary.json')))!==JSON.stringify(JSON.parse(fs.readFileSync('reproduced-model.json'))))process.exit(1)"

The calculation ran in the JavaScript authoring runtime. The committed model was fetched and re-executed, reproducing the stored parsed JSON exactly. The exact reference uses directly written inequalities and the same stipulated costs. It is not independent clinical or scientific replication. No Node-runtime or repository CI result is asserted.

The model is an original small illustration of the general marginal resource-allocation question, for which PBMA supplies methodological context.[^e731] It omits actual economics, uncertainty, incremental release costs, timing of receipts, budget transfers, clinical indication and heterogeneous patients. The next model examines cash timing separately.

## References

[^e731]: Mitton C, Donaldson C. Health care priority setting: principles, practice and challenges. Cost Eff Resour Alloc. 2004;2:3. https://doi.org/10.1186/1478-7547-2-3. [Canonical E731](../../../evidence/SOURCES.md#e731). Publisher full HTML, economic principles, PBMA process and challenges checked 2026-12-06. Methodological guide based on experience and literature, not an AI effectiveness study or empirical validation of this proposal.
[^e732]: Daniels N, Sabin JE. Accountability for reasonableness: an update. BMJ. 2008;337:a1850. https://doi.org/10.1136/bmj.a1850. [Canonical E732](../../../evidence/SOURCES.md#e732). Publisher-indexed text and PubMed indexed bibliographic record checked 2026-12-06; direct publisher retrieval failed. Ethical framework, not a local law or guarantee of fairness.
[^e652]: Sullivan SD et al. Budget impact analysis-principles of good practice. Value Health. 2014;17(1):5–14. https://doi.org/10.1016/j.jval.2013.08.2291. [Canonical E652](../../../evidence/SOURCES.md#e652). Previously source-checked methodological background.
[^e632]: Gold HT et al. Cost data in implementation science: categories and approaches to costing. Implement Sci. 2022;17:11. https://doi.org/10.1186/s13012-021-01172-6. [Canonical E632](../../../evidence/SOURCES.md#e632). Previously source-checked cost methodology.

Independent appraisal and local clinical, financial, ethical and legal review remain outstanding.
