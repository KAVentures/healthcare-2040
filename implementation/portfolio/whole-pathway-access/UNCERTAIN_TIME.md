# Exact bounds on elapsed completion and unresolved time with incomplete evidence

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Research and implementation proposal, not a staffing recommendation, clinical triage policy, waiting-time standard, forecast or deployment authorization.

## 1. Target and scope

Consider N original eligible obligations with known individual entry times and a common elapsed horizon H. Each has a defined completion event of interest; use a different model if a competing event makes this endpoint undefined. Express actual elapsed completion day T_i in {0,1,...,H,H+1}, where H+1 denotes no event by H, not a prediction of whether a later event will occur.

For each record, let S_i be a nonempty finite set of possible T_i values consistent with independently verified evidence. A reported administrative completion date r_i, if present, is separate from this set. Stipulate a deterministic overall cap E on the number of reported dates that differ from actual completion day. Missing reports do not count as errors because they assert no date. A wrong reported date may represent either a true completion on a different day or no completion within the horizon. A cap on date disagreement is not a cap on patient harm.

For any allowed date t in S_i define cost c_i(t)=1 if r_i exists and t differs from r_i, else zero. A latent completion history is compatible if every T_i is in S_i and sum_i c_i(T_i)<=E. The cap must be independently justified for actual use; here it is a fictional sensitivity parameter. A validation sample or inter-reviewer agreement alone does not establish a deterministic cap.

## 2. Estimands and exact optimization

At each elapsed day d=0,...,H, the cumulative event count is C(d)=sum_i 1(T_i<=d). Total restricted unresolved time is B=sum_i min(T_i,H). This counts time to the defined event up to the horizon; completion at H and no event by H have equal restricted time but different C(H). Neither estimand measures clinical harm or determines individual clinical priority.

For each record and candidate t, form the vector

    g(t) = (1(t<=0), ..., 1(t<=H), min(t,H)).

The dynamic program processes records with a state indexed by the exact spent error count. At each state keep separate componentwise minimum and maximum totals over compatible partial histories. Extend by every admissible t, add g(t), discard costs above E, and retain the componentwise extrema for each new spent count. At the end take the extrema across all remaining states. An empty set indicates incompatible assumptions and evidence.

### Proof of exactness

For any component, the objective is additive over records, and future feasible options depend on previous choices only through the spent cap. At the empty prefix the zero vector is attainable. If the minimum and maximum of a particular component are attained at each previous spent count, extending with a candidate t adds the same component of g(t) to every previous history in that state. Therefore extending only those extrema suffices to attain the new extrema. Every full history is represented by a sequence of state transitions. Induction proves the exact endpoints for each component. Different vector components may have different attaining histories; the output does not claim that every combination of pointwise extrema is jointly attainable.

The approach is partial identification conditional on observed constraints, in the general methodological sense of Manski.[^e656] It does not estimate a probability of a latent completion history.

## 3. Area envelope cross-check

For integer elapsed time,

    B = H*N - sum_(d=0..H-1) C(d).

Each record contributes one to the unresolved count for each elapsed day before the event, up to H-1. Hence the sum of pointwise upper completion counts gives a lower bound on B, and the sum of pointwise lower counts gives an upper bound. These are valid outer bounds even if simultaneous attainment is not established. The exact DP independently optimizes B. In the enumerated domain the envelope and exact extrema coincide; this observation does not establish coincidence for arbitrary evidence models with additional joint constraints.

## 4. Executed finite grid

H=4, four records, eight record types: verified day 1; verified day 4; verified unresolved through H; wholly unknown; verified pending through day 2; reported day 1 with all true dates possible; reported day 4 with all dates possible; and reported day 1 contradicted by independently verified pending through day 2. Enumerate all unordered multisets of four types and caps 0 through 4. The independent reference enumerates all compatible date vectors directly and computes each outcome from the actual vector.

| Check | Count |
|---|---:|
| Record-type multisets | 330 |
| Error-cap comparisons | 1,650 |
| Compatible comparisons | 1,485 |
| Incompatible assumptions | 165 |
| Direct latent-history visits | 164,828 |
| Endpoint component comparisons | 17,820 |
| Cap-nesting checks | 1,155 |
| Area-envelope containment checks | 1,485 |
| Strict area-envelope differences in this grid | 0 |

All exact DP endpoints and feasibility results matched the reference. Counts are fictional computational coverage, not observed date-error prevalence.

## 5. Worked example

Four fictional records:
- verified completion on day 1;
- independently verified pending through day 2;
- reported completion on day 1, not independently verified;
- reported completion on day 1, contradicted by independently verified pending through day 2.

| Stipulated cap | Completion count by day 2 | Completion count by day 4 | Restricted unresolved time |
|---:|---|---|---|
| 0 | incompatible | incompatible | incompatible |
| 1 | 2–2 | 2–4 | 8–10 |
| 2 | 1–2 | 1–4 | 7–13 |
| 4 | 1–2 | 1–4 | 7–13 |

At cap zero the conflicting report cannot be simultaneously correct with the independently verified constraint. A real team should investigate the conflict and the assumptions, not delete the case to obtain a result. The cap of one forces the other day-1 report to be correct within the hypothetical model. Increasing the cap widens or preserves the feasible outcome sets. The actual error rate is unknown.

An unresolved burden of 8–10 days over four fictional records means a restricted average of 2–2.5 days, not a completed-only average. It is conditional on the specified evidence and cap. The intervals are exact finite-cohort logical bounds, not statistical confidence intervals.

## 6. Reproduction and limitations

Run:

    node uncertain-time.mjs > reproduced-time.json
    node -e "const fs=require('fs');if(JSON.stringify(JSON.parse(fs.readFileSync('uncertain-time-summary.json')))!==JSON.stringify(JSON.parse(fs.readFileSync('reproduced-time.json'))))process.exit(1)"

The calculation executed in the JavaScript authoring runtime. The committed model was fetched and re-executed, reproducing the stored parsed JSON exactly. No independent replication, separate Node run or CI result is asserted. The DP stores extrema, not complete witness assignments. A direct reference checks each component in the finite grid. No claim is made about production scalability.

Real evaluation must address incomplete eligibility, uncertain time origin, linkage, competing events, actual appropriate disposition, clinical relevance of delay, selection, sampling uncertainty, cluster dependence, causal design and data governance. A common deterministic error cap is only one possible sensitivity model. Do not collect or publish identifiable records in this repository. No actual clinical outcome or staffing decision follows.

## References

[^e698]: Ballini L, Negro A, Maltoni S, Vignatelli L, Flodgren G, Simera I, Holmes J, Grilli R. Interventions to reduce waiting times for elective procedures. Cochrane Database Syst Rev. 2015;(2):CD005610. https://doi.org/10.1002/14651858.CD005610.pub2. [Canonical E698](../../../evidence/SOURCES.md#e698). Official Cochrane full abstract, plain-language summary and PubMed abstract checked 2026-12-06. Eight heterogeneous studies, low to very low certainty, search through November 2013; no general or AI-specific effect established. Independent full-text appraisal pending.
[^e035]: NHS England. Demand and capacity models; demand and capacity core model. https://www.england.nhs.uk/ourwork/demand-and-capacity/service-level-demand-and-capacity-planning/models/ ; https://www.england.nhs.uk/ourwork/demand-and-capacity/service-level-demand-and-capacity-planning/models/demand-and-capacity-core-model/. [Canonical E035](../../../evidence/SOURCES.md#e035). Official core-model HTML description opened 2026-12-06; planning methodology for simple elective pathways, not efficacy evidence or a universal standard. Model workbook not examined.
[^e161]: OECD. Health at a Glance 2025: Waiting times. https://www.oecd.org/en/publications/health-at-a-glance-2025_8f9e3f98-en/full-report/waiting-times_3a1021fa.html. [Canonical E161](../../../evidence/SOURCES.md#e161). Official chapter and indexed definition/comparability text checked 2026-12-06; differing time origins and waiting-list versus treatment measures. Descriptive comparative context, not a causal AI effect.
[^e656]: Manski CF. Partial identification with missing data: concepts and findings. Int J Approx Reason. 2005;39(2–3):151–165. https://doi.org/10.1016/j.ijar.2004.10.006. [Canonical E656](../../../evidence/SOURCES.md#e656). Previously source-checked methodological background, not independent validation of these calculations.

Independent methodological and clinical review remains pending. These sources do not provide the fictional model inputs, clinical thresholds or a local authorization.
