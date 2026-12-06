# Exact two-stage waiting and capacity model

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Research and implementation proposal, not a staffing recommendation, clinical triage policy, waiting-time standard, forecast or deployment authorization.

## 1. Domain and timing

Four discrete periods t=0,1,2,3. There is no opening stock. Each period begins with a_t new abstract mandatory obligations. A first stage can process up to p_t; processed obligations become eligible for the second stage within the same period. The second stage completes up to q_t obligations. Both queues use FIFO for the fictional bookkeeping. All obligations are assumed interchangeable, no clinical urgency or actual allocation is modeled, and no obligation exits except completion. Capacities are integer task units, not staff hours or measured healthcare throughput.

Let A_t, P_t and D_t be cumulative arrivals, first-stage transitions and final completions, initially zero before period 0. The independent count recurrence is:

    A_t = A_(t-1) + a_t
    P_t = min(A_t, P_(t-1) + p_t)
    D_t = min(P_t, D_(t-1) + q_t)

The stage-specific closing stocks are A_t-P_t and P_t-D_t; total unresolved stock is A_t-D_t. These identities follow directly from the stated non-idling service order and no other exits. They are not a model of real clinical priorities, facility schedules, partial tasks, transport, clinical changes or queueing variability.

## 2. Finite-horizon unresolved-time identity

Let H=4. An obligation arriving at period s and completing in period f contributes one unit to closing stock for every period s through f-1. Thus it contributes f-s. If it has not completed through H-1 it contributes H-s. Summing by obligation and by period counts exactly the same pairs of obligation and closing period:

    sum_t (A_t-D_t)
      = sum_completed (f-s) + sum_unresolved (H-s).

An analogous identity with P_t measures time before first-stage transition. This is a finite accounting result, not a stationary average or a forecast. A same-period arrival and completion contributes zero under this particular closing-period convention. Actual continuous-time observation needs a corresponding explicit timing convention.

The completed-only mean is the sum of f-s among completed obligations divided by their count, undefined if no obligation completes. It omits the unresolved terms and changes with the set of completions. It is not equivalent to the full-roster burden.

## 3. Capacity monotonicity and its limits

For identical arrivals and fixed downstream capacity, increasing first-stage capacity coordinatewise cannot decrease cumulative P_t: induction uses the monotonicity of min and addition. The same induction for D_t shows it cannot decrease cumulative completions. Increasing downstream capacity alone likewise cannot decrease D_t. In this specific model the full-pathway unresolved area therefore cannot increase under a coordinatewise improvement in capacity.

This does not prove a strict gain. If the second stage is binding, more upstream processing can simply move stock into the downstream queue. The increase in downstream closing stock is the difference of changes in P_t and D_t; its sign is not fixed in general. Equal total capacity over the horizon is not coordinatewise dominance and can produce different completions or unresolved time. Actual AI adoption may change arrivals, task cost, error rates, qualified resources, selection or clinical need; those are outside the monotonicity proof.

## 4. Deterministic enumeration

For each of arrivals, first-stage and second-stage capacity, enumerate the 16 four-period profiles with each value in {0,2}. This yields 4,096 matched contexts. Evaluate five configurations:

1. Base capacities.
2. First-stage capacity increased by one per period.
3. Second-stage capacity increased by one per period.
4. Both increased by one per period.
5. Base capacity sequences reversed in time, same arrivals.

For each run an explicit FIFO record simulator is cross-checked against the independent aggregate recurrence, including all period stocks and both unresolved-time sums. The two area identities compare the sum over records to the sum over period stocks. For each of four coordinatewise comparisons check cumulative departures in every period.

| Check/result | Count |
|---|---:|
| Matched contexts | 4,096 |
| Policy evaluations | 20,480 |
| Aggregate recurrence comparisons | 20,480 |
| Finite area identity checks | 40,960 |
| Cumulative departure monotonicity checks | 65,536 |
| Faster first stage with less first-stage unresolved time but same final count | 1,389 |
| Faster first stage with less first-stage unresolved time but same total unresolved area | 1,168 |
| Downstream stock increases in at least one period after first-stage improvement | 2,249 |
| Coordinated improvement has strictly more final completions than first-stage-only | 2,284 |
| Coordinated improvement has strictly lower total area than first-stage-only | 3,119 |
| Reversal comparisons with equal total capacity at each stage | 4,096 |
| Reversal changes final completions | 1,406 |
| Reversal changes total unresolved area | 2,568 |
| Reversal lowers completed-only mean but increases total unresolved area | 2 |

These are unweighted counts across a constructed finite grid, not probabilities or empirical healthcare effects. Increasing both stages costs more stipulated capacity than increasing just one; the calculation is not a cost-effectiveness comparison.

## 5. Worked counterexamples

**Local speed with no final benefit.** Arrivals (2,0,0,0), p=(0,0,0,0), q=(0,0,0,0). Increasing p by one each period moves both tasks into the second queue but final completions stay zero. First-stage area falls from 8 to 1, while total unresolved area remains 8.

**Capacity timing.** Arrivals (2,0,0,0), p=(2,0,0,0), q=(0,2,0,0). Base completes both in period 1 and has area 2. Reverse both capacity profiles: p=(0,0,0,2), q=(0,0,2,0). The downstream capacity comes before the upstream transition, so no task completes by the cutoff and area is 8. Both capacities have the same total as before. This is not a general statement about appointment scheduling: the model has no alternative routes or carryover beyond the horizon.

**Completed-only selection.** Arrivals (2,0,2,0), p=(2,0,2,2), q=(0,2,2,2). Base completes all four, mean completed wait 0.5 periods and area 2. Reversing p and q completes two, mean completed wait 0, but unresolved area increases to 4. The mean is arithmetically correct for the subset, but the lower mean does not demonstrate better access.

A separate synthetic reporting fixture preserves the original 100 eligible records despite 15 administrative closures among independently unresolved obligations. It is not part of the tandem model.

## 6. Reproduction and limitations

Run from the package directory:

    node model.mjs > reproduced-queue.json
    node -e "const fs=require('fs');if(JSON.stringify(JSON.parse(fs.readFileSync('summary.json')))!==JSON.stringify(JSON.parse(fs.readFileSync('reproduced-queue.json'))))process.exit(1)"

The calculation ran in the JavaScript authoring runtime. The committed model was fetched and re-executed, reproducing the stored parsed JSON exactly. Node commands were not separately executed under Node and repository CI was not awaited. The reference recurrence independently checks bookkeeping but shares the same fictional domain. Independent mathematical and clinical appraisal remains pending.

This is an original simple research illustration; NHS service planning resources provide contextual methods for simple pathways.[^e035] The model does not reproduce those tools or establish their performance. It excludes heterogeneous needs, priority, admission delays, cancellation, choice, unobserved demand, multiple receiving routes, staffing law, uncertainty, clinical quality, costs, and dynamic resources. Do not use it to allocate clinical care.

## References

[^e698]: Ballini L, Negro A, Maltoni S, Vignatelli L, Flodgren G, Simera I, Holmes J, Grilli R. Interventions to reduce waiting times for elective procedures. Cochrane Database Syst Rev. 2015;(2):CD005610. https://doi.org/10.1002/14651858.CD005610.pub2. [Canonical E698](../../../evidence/SOURCES.md#e698). Official Cochrane full abstract, plain-language summary and PubMed abstract checked 2026-12-06. Eight heterogeneous studies, low to very low certainty, search through November 2013; no general or AI-specific effect established. Independent full-text appraisal pending.
[^e035]: NHS England. Demand and capacity models; demand and capacity core model. https://www.england.nhs.uk/ourwork/demand-and-capacity/service-level-demand-and-capacity-planning/models/ ; https://www.england.nhs.uk/ourwork/demand-and-capacity/service-level-demand-and-capacity-planning/models/demand-and-capacity-core-model/. [Canonical E035](../../../evidence/SOURCES.md#e035). Official core-model HTML description opened 2026-12-06; planning methodology for simple elective pathways, not efficacy evidence or a universal standard. Model workbook not examined.
[^e161]: OECD. Health at a Glance 2025: Waiting times. https://www.oecd.org/en/publications/health-at-a-glance-2025_8f9e3f98-en/full-report/waiting-times_3a1021fa.html. [Canonical E161](../../../evidence/SOURCES.md#e161). Official chapter and indexed definition/comparability text checked 2026-12-06; differing time origins and waiting-list versus treatment measures. Descriptive comparative context, not a causal AI effect.
[^e656]: Manski CF. Partial identification with missing data: concepts and findings. Int J Approx Reason. 2005;39(2–3):151–165. https://doi.org/10.1016/j.ijar.2004.10.006. [Canonical E656](../../../evidence/SOURCES.md#e656). Previously source-checked methodological background, not independent validation of these calculations.

Independent methodological and clinical review remains pending. These sources do not provide the fictional model inputs, clinical thresholds or a local authorization.
