# Equitable outcome assurance when group membership and outcomes are unknown

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

5 December 2026. Research-only aggregate sensitivity analysis. No patient data, individual attribute inference, approved statistical analysis plan, clinical intervention, legal standard or observed outcome effect.

This extends the [equity measurement specification](../../evidence-pilots/followup-delivery-economics/EQUITY_MEASUREMENT.md), which derives logical bounds conditional on known group membership. The new problem allows both membership and binary outcomes to be unknown. It addresses a finite cohort divided into two prespecified mutually exclusive and exhaustive abstract groups, A and B. These are not definitions of real demographic categories.

## 1. Why the distinction matters

Even perfect ascertainment of the clinical endpoint among records with known membership need not identify the distribution of outcomes among the full population. Unknown membership can be related to the clinical outcome, service route, and actual access barriers. Restricting analysis to records with known membership changes the target. An Oregon Medicaid study compared disparity estimates across 22 quality and utilization measures using self-reported and algorithmically imputed data; the resulting differences illustrate the importance of ascertainment.[^hc-e657] Imputed identity is not ground truth, and this work neither implements nor recommends individual demographic inference.

The methodological principle is partial identification: determine what is consistent with the observations and specified assumptions, before adding assumptions about missing data.[^hc-e656] Equity-relevant reporting and missing-data guidance provide additional context.[^hc-e655][^hc-e634]

## 2. Input and estimand

Every originally eligible record is represented once in a three-by-three count table. Rows represent confirmed group A, confirmed group B, or unknown group membership; columns represent verified success, verified non-success, or unknown binary outcome. The outcome must be meaningful for every eligible record. Known labels and known outcome classifications are assumed correct, and there is no unenumerated eligible record. Neither observed labels nor outcomes are assumed missing at random. Records with competing events for which the outcome is undefined, group definitions that overlap, and uncertain eligibility require a different model.

Write A=(a_y,a_f,a_u), B=(b_y,b_f,b_u), M=(m_y,m_f,m_u). Let a,b,m be row totals. Let k be the number of records of unknown membership allocated to A in a hypothetical aggregate completion. The other m-k belong to B. The analyst may restrict k to an independently justified interval [l,h] with integer endpoints inside [0,m]. Without external evidence use [0,m]. This is a sensitivity restriction, not a model-estimated count or a prescription to collect sensitive attributes.

For each completed table with nonempty groups the estimand is the descriptive difference between the finite-cohort success rates p_A-p_B. It is not a causal effect, confidence interval, risk prediction, or equity certification. If either group could be empty, report that the estimand is conditional on both groups being nonempty. If no such completion exists, return undefined rather than zero. Group size bounds cannot fix uncertain outcome meaning.

## 3. Sharp bounds for each possible group size

Fix k such that both group denominators a+k and b+m-k are positive.

To maximize the difference, assign every unknown outcome in A to success and every unknown outcome in B to non-success. Among the m records with unknown membership, place verified successes in A first, then unknown-outcome records, then verified non-successes. The counts allocated to A are

    y = min(k,m_y)
    u = min(k-y,m_u)
    f = k-y-u

The largest gap at that k is

    H(k) = (a_y+a_u+y+u)/(a+k) - (b_y+m_y-y)/(b+m-k).

To minimize the difference, assign unknown outcomes in A to non-success and unknown outcomes in B to success. Allocate verified non-successes to A first, then unknown-outcome records, then verified successes:

    f' = min(k,m_f)
    u' = min(k-f',m_u)
    y' = k-f'-u'

The smallest gap at that k is

    L(k) = (a_y+y')/(a+k) - (b_y+b_u+m_y-y'+m_u-u')/(b+m-k).

The sharp lower and upper bounds are the minimum of L(k) and maximum of H(k), respectively, over every feasible integer k in [l,h]. The interval contains the identification set; not every real number between the extremes is necessarily attainable in a finite discrete cohort.

### Proof

For fixed membership allocation, the objective is strictly increasing in the number of successes in A and decreasing in the number of successes in B. Thus the stated treatment of unknown outcomes attains the best or worst possible value for that allocation.

For maximization, the contribution of an unknown-membership record placed in A rather than B is 1/(a+k)+1/(b+m-k) for a verified success, 1/(a+k) for an unknown outcome (which can be made successful in A and unsuccessful in B), and zero for a verified non-success. Denominators are fixed for the chosen k. Selecting the k largest contributions therefore gives the stated greedy order. An exchange of an allocated record with a larger-contribution unallocated record cannot decrease the objective. The analogous minimization gives the reverse order, prioritizing verified non-successes, then unknown outcomes, then verified successes. Each allocation and outcome assignment respects every observed count, so its endpoint is achievable. Exhaustive comparison over k attains the global extrema. This proof assumes no other joint constraints on the unknown outcomes or membership assignments.

The implementation stores integer numerator and denominator for every candidate; BigInt cross-products compare candidate fractions exactly. The total-count cap of one million is a computational and arithmetic guard, not a population recommendation. The algorithm is linear in the width of the feasible k interval. It returns aggregate endpoint witnesses, not assignments to identified people.

## 4. Worked example

| Membership | Verified success | Verified non-success | Unknown outcome | Total |
|---|---:|---:|---:|---:|
| A | 72 | 18 | 10 | 100 |
| B | 35 | 50 | 15 | 100 |
| Unknown | 20 | 20 | 10 | 50 |

All counts are fictional. Among known-membership records alone, accounting for unknown outcomes, the gap lies between 72%-50%=22 points and 82%-35%=47 points. For the entire cohort the lower endpoint is -460/15600, approximately -2.95 percentage points; the upper endpoint is 9060/15600, approximately +58.08 points.

At the lower endpoint, 20 verified non-successes and 10 unknown-outcome records join A, whose 72 verified successes are its only successes; B has 70 successes among 120 records. At the upper endpoint, all 20 unknown-membership verified successes join A, which has 102 successes among 120 records; B has 35 successes among 130. Both endpoint tables preserve every observed count. The sign of the gap is not guaranteed despite a strictly positive gap among known-membership records.

Restricting k to 20–30 in this example does not tighten the extrema, because both endpoint allocations remain allowed. A size constraint is useful only to the extent it actually excludes relevant completions. Such a restriction must be justified independently of the result. Never choose it to obtain a preferred sign.

## 5. Executed cross-checks

| Measure | Count |
|---|---:|
| Distinct three-by-three count tables, each cell 0–2 | 19,683 |
| Range comparisons (four per table, some coincide) | 78,732 |
| Defined comparisons | 78,274 |
| Undefined comparisons (no nonempty-group completion) | 458 |
| Direct reference candidate visits | 788,384 |
| Comparisons enumerating all outcome counts for binary-cell tables | 2,048 |
| Group-swap checks | 78,274 |
| Range-nesting checks | 78,274 |
| Known-membership special-case checks | 2,704 |
| Tables where a strict known-membership gap direction is lost under unknown membership | 4,634 |

The direct reference independently enumerates every possible allocation of the three unknown-membership outcome categories. For tables whose cells are all 0 or 1 it also enumerates every possible number of unknown outcomes that become successes in each group; for remaining tables it checks both monotone outcome extremes per allocation. Every optimized endpoint matches the direct reference, including undefinedness, and endpoint witnesses are checked for consistency with the observed counts. Group swap negates and reverses the endpoints, and restricting the membership range cannot widen the identification interval.

Counts are synthetic combinatorial coverage, not empirical frequencies, estimates of disparity, or independent clinical samples. No specific subgroup or service is being assessed.

## 6. Comparison of two assigned strategies

For two completely enumerated independent finite cohorts C and B, use the method separately on their group-by-outcome tables to bound within-cohort gaps G_C and G_B. If missing completions in one cohort do not constrain completions in the other, the change in gap has sharp endpoints [L_C-H_B,H_C-L_B]. This arithmetic does not account for sampling uncertainty, allocation, repeated patients, cluster correlation, confounding, interference or shared missing group data. If a person appears in both cohorts with a membership constraint, the independence assumption can fail; separate extreme completions may not be jointly attainable.

This is different from estimating the within-group effect of AI. A gap can shrink because outcomes in the better-performing group worsen. Report all appropriate absolute rates, outcomes, clinical harms, uncertainty and group-specific access questions. An attractive gap metric cannot justify withholding necessary care.

## 7. Reproduction and limits

Run in this directory:

    node model.mjs > reproduced.json
    node -e "const fs=require('fs');if(JSON.stringify(JSON.parse(fs.readFileSync('summary.json')))!==JSON.stringify(JSON.parse(fs.readFileSync('reproduced.json'))))process.exit(1)"

The calculation ran in the JavaScript authoring runtime. The committed model was fetched and re-executed, reproducing the stored parsed JSON exactly. All new footnote uses across the five changed research and manuscript documents were checked against unique definitions and canonical IDs. The Node commands were not separately executed under Node and repository CI was not awaited. The reference uses the same observed count table and declared constraints; it is an algorithmic cross-check, not an independent scientific replication.

Independent review should challenge group and endpoint definitions, nonempty-group conditioning, arbitrary missingness, finite-cohort assumptions, external size constraints, integer arithmetic, possible classification error, overlap or repeated people, protected disclosure, statistical inference and local data-governance rules. This tool cannot establish a clinical effect, detect every access disparity or authorize collection of sensitive data. It requires no individual-level data; do not put real small-cell counts or patient data in the public repository.

## References

[^hc-e656]: Manski CF. Partial identification with missing data: concepts and findings. Int J Approx Reason. 2005;39(2–3):151–165. https://doi.org/10.1016/j.ijar.2004.10.006. [Canonical E656](../../../evidence/SOURCES.md#e656). Indexed publisher record and abstract checked 2026-12-05; direct publisher page unavailable; methodological context only.
[^hc-e657]: Yee K, Hoopes M, Giebultowicz S, Elliott MN, McConnell KJ. Implications of missingness in self-reported data for estimating racial and ethnic disparities in Medicaid quality measures. Health Serv Res. 2022;57(6):1370–1378. https://doi.org/10.1111/1475-6773.14025. [Canonical E657](../../../evidence/SOURCES.md#e657). Indexed abstract/results and institutional bibliographic record checked 2026-12-05; no full-text appraisal or individual attribute inference recommendation.
[^hc-e655]: Welch VA et al. CONSORT-Equity 2017 extension and elaboration for better reporting of health equity in randomised trials. BMJ. 2017;359:j5085. https://doi.org/10.1136/bmj.j5085. [Canonical E655](../../../evidence/SOURCES.md#e655). Previously source-checked reporting guidance.
[^hc-e634]: National Research Council. The Prevention and Treatment of Missing Data in Clinical Trials. Washington, DC: National Academies Press; 2010. https://doi.org/10.17226/12955. [Canonical E634](../../../evidence/SOURCES.md#e634). Previously source-checked methodological background.

No independent appraisal, novelty claim, clinical effect or deployment authorization.
