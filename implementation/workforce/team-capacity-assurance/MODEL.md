# Exact fictional team and shift capacity calculation

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Research and implementation proposal, not clinical advice, a staffing standard, a professional authorization or evidence of actual AI benefit.

## Domain

All eligible task units in each synthetic shift are mandatory. The model tests whether the entire stipulated roster fits, rather than selecting which patients receive care. It does not model clinical priority, partial completion, cross-shift carryover, schedules, actual permissions, or treatment decisions.

Three abstract role-specific resource coordinates are P, N and C, labeled physician, nursing and coordination solely for illustration. Their units are fictional, not measured minutes. Each shift has ordinary work (6,6,3), protected practice (p,2,0), a tasks of class A and b tasks of class B. A has a standard route and an alternative route that can be used for at most q tasks, representing a stipulated authorized/qualified opportunity limit, not a claim that a real nursing task is transferable. B is unchanged. All coordinates must fit simultaneously within their available ceilings.

| Work unit | Conventional | AI-assisted |
|---|---|---|
| A standard | (5,1,1) | (3,1,1) |
| A alternative | (2,4,2) | (1,4,2) |
| B | (1,3,1) | (1,3,1) |

The stipulated AI benefit is a reduction in P demand only. The alternative route trades P demand for more N and C demand. No clinical outcomes, measured time savings or monetary values are assumed.

For k alternative-route A tasks, the total vector is ordinary work plus practice plus (a-k) standard A costs plus k alternative A costs plus b B costs. The four configurations are conventional (k=0, no AI), AI-only (k=0, AI), redistribution-only (0<=k<=min(a,q), no AI), and combined (same choices, AI). Existence of a feasible k is the decision question. Since every allowed k is enumerated and checked coordinatewise, the result is exact for this model. Optional redistribution includes k=0, so it cannot make either corresponding fixed route less feasible.

The independent reference enumerates the same allowed counts and calculates P,N,C with directly written inequalities rather than the vector addition helper. It checks feasibility, not an optimization objective or independent clinical replication.

## Grid and results

The grid comprises a in {2,4,6}, b in {2,4}, P ceiling {20,30,40}, N ceiling {16,24,32}, C ceiling {8,12,16}, q in {0,2,6}, p in {0,4,8}. These are 1,458 synthetic shift contexts, equally enumerated without statistical weights.

| Result | Count |
|---|---:|
| Shift contexts | 1,458 |
| Configuration feasibility checks | 5,832 |
| Candidate visits including optimistic aggregation | 18,318 |
| Direct reference feasibility comparisons | 5,832 |
| Conventional feasible | 384 |
| AI-only feasible | 540 |
| Redistribution-only feasible | 443 |
| Combined feasible | 574 |
| Combined feasible, all three others infeasible | 25 |
| Combined feasible but no-AI redistribution infeasible | 131 |
| Combined infeasible with declared practice, feasible if P practice set to zero | 62 |
| Aggregate-role test feasible but role-specific test infeasible | 1,809 |

The aggregate-role comparison sums all demand and capacity across roles. This is a deliberately invalid relaxation for the stipulated nonfungible units; it is meaningful only as a counterexample to treating all time as interchangeable. It cannot certify feasibility. Every truly feasible vector passes that relaxation, but the reverse fails.

The no-AI comparison preserves the same task roster, staffing, practice and redistribution opportunities. The 131 contexts demonstrate a dependence on the stipulated assistance under those exact conditions. They do not predict the number of real services that would lose continuity. Actual fallback can involve new qualified resources, changed routing or another approved alternative and must be assessed separately.

The 62 protected-practice comparisons remove only fictional P practice, not the fixed N practice. They show how an apparently feasible service can rely on ignoring a declared requirement. They do not imply that actual education should be reduced or that the fictional practice amount is necessary.

## Worked synergy counterexample

Let a=2, b=2, ceilings (20,24,8), q=2 and p=8. With k=1 in the combined configuration, demand is (20,19,8) and every role fits. All other configurations fail their respective feasibility test. Conventional redistribution cannot achieve the same result at the stipulated ceilings; AI-only cannot reduce enough P demand without transferring one task. This is an existence example under declared costs, not evidence of clinical synergy or an effect of any real technology.

## Paired shifts

The model also selects the 27 ceiling combinations with a=4,b=2,q=2,p=4 and forms all 729 ordered day/night pairs. Actual feasibility requires an independently feasible allocation in each shift. The optimistic comparison allows role-specific demands and ceilings to be pooled across shifts while preserving each shift's allowed transfer count. It therefore assumes time can move between shifts, contrary to the actual model.

In 404 pairs the pooled test passes although at least one separate shift fails. One witness has day ceiling (20,16,8), night ceiling (20,32,16) and two alternative-route tasks per shift. Pooled demand (40,48,22) fits summed ceilings (40,48,24), but day cannot independently serve its roster. This does not model or recommend cross-shift movement in real healthcare.

## Reproduction

Run from the package directory:

    node model.mjs > reproduced.json
    node -e "const fs=require('fs');if(JSON.stringify(JSON.parse(fs.readFileSync('summary.json')))!==JSON.stringify(JSON.parse(fs.readFileSync('reproduced.json'))))process.exit(1)"

The calculation executed in the JavaScript authoring runtime. The committed model was fetched and re-executed, reproducing the stored parsed JSON exactly. No independent replication, separate Node-runtime result or CI result is asserted. The model is deterministic, deliberately small and transparent. No actual clinical work durations, role authority, quality, cash impact or workforce forecast follows. The companion playbook explains contextual conventional workforce evidence and workload planning; neither source supplies the model inputs.[^e687][^e577]

## References

[^e687]: Laurant M, van der Biezen M, Wijers N, Watananirun K, Kontopantelis E, van Vught AJAH. Nurses as substitutes for doctors in primary care. Cochrane Database Syst Rev. 2018;(7):CD001271. https://doi.org/10.1002/14651858.CD001271.pub3. [Canonical E687](../../../evidence/SOURCES.md#e687). Official Cochrane review summary and full abstract (selection, results, authors' conclusions) checked 2026-12-06. Historical randomized evidence, search through March 2017, not AI or universal task-delegation evidence; full-text appraisal pending.
[^e577]: World Health Organization. Workload indicators of staffing need: user's manual, second edition. Geneva: WHO; 2023. https://www.who.int/publications/i/item/9789240070066. [Canonical E577](../../../evidence/SOURCES.md#e577). Official publication overview rechecked 2026-12-06; workload and activity-time methodology. Full manual not appraised. E226 is an alias of this source.
[^e670]: Proctor E et al. Outcomes for implementation research: conceptual distinctions, measurement challenges, and research agenda. Adm Policy Ment Health. 2011;38(2):65–76. https://doi.org/10.1007/s10488-010-0319-7. [Canonical E670](../../../evidence/SOURCES.md#e670). Previously source-checked conceptual methodology.
[^e632]: Gold HT et al. Cost data in implementation science: categories and approaches to costing. Implement Sci. 2022;17:11. https://doi.org/10.1186/s13012-021-01172-6. [Canonical E632](../../../evidence/SOURCES.md#e632). Previously source-checked cost methodology.

Independent appraisal and local workforce, clinical, financial and legal review remain outstanding.
