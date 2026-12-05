# Sharp finite-cohort outcome bounds with two fallible reviewers

## 1. Complete paired review

Consider a finite, independently enumerated cohort with N eligible records and a defined binary outcome Y for each record. Two reviewers supply binary ratings. Denote the paired-rating table by c=(a,b,d,f) in the order 00,01,10,11. The actual count of positives in each cell is t_i, an integer between zero and the cell count. Reviewer 1 has at most e1 incorrect ratings and reviewer 2 at most e2. All error arrangements consistent with these caps are allowed, including perfectly correlated mistakes.

Neither rating is assumed true; each reviewer may err in either direction. No likelihood, prevalence prior, sampling assumption, conditional independence or accuracy equality is imposed. The caps must be independently justified for the exact cohort and endpoint if used in a real analysis. They are hypothetical inputs here.

The true positive count T is the sum of t_i. The two error counts are

    E1 = t00 + t01 + d - t10 + f - t11
    E2 = t00 + b - t01 + t10 + f - t11.

Let D=b+d be the number of disagreements. Every disagreement consumes exactly one of the two error budgets. Every incorrectly classified agreement consumes one unit of each. Thus the feasibility condition for a nonempty cohort is D <= e1+e2: necessity follows immediately, and sufficiency follows by assigning disagreements so that each cap is respected and taking agreement labels as correct. An empty cohort has no defined rate; the implementation returns null for either empty or incompatible inputs, distinguished by checking N.

Let r be the number of reviewer-1 errors among disagreements. It ranges over integers from max(0,D-e2) through min(D,e1). For fixed r, let x be the number of true negatives among the d observations rated 10. Then r-x is the number of true positives among the b observations rated 01. The feasible x interval is

    xlo = max(0,r-b)
    xhi = min(d,r).

True positives among disagreements number d+r-2x. The maximum number of additional joint errors in agreeing cells is

    k = min(e1-r,e2-(D-r)).

To minimize T for a fixed r, choose x=xhi, take every 00 as a true negative, and change min(f,k) of the 11 ratings to true negatives. To maximize T choose x=xlo, take every 11 as a true positive, and change min(a,k) of the 00 ratings to true positives. The exact endpoints are therefore:

    L(r) = d+r-2*xhi + f-min(f,k)
    H(r) = d+r-2*xlo + f+min(a,k).

Minimize L and maximize H over all feasible r. Divide each by N for the respective rate endpoint.

### Proof of sharpness

Every latent world induces a feasible r and x as above. Conversely every feasible r and x yields a compatible assignment in both disagreement cells. With these fixed, additional agreement errors have a shared budget k. For minimizing positives there is no benefit from changing a 00 to a positive; all useful changes are from 11 to negative, each costing one joint error. The converse holds for maximizing. The disagreement contribution is decreasing in x, so its extreme values are attained at xhi and xlo. The agreement contribution is independent of x once r is fixed. Each formula is consequently both a bound and an attainable assignment. Enumeration of r finds global endpoints. The algorithm stores aggregate cell counts at each endpoint and checks their actual errors.

This construction does not assert that every real number between the endpoints is attainable; rates are discrete. It is an identification interval, not a confidence interval. The implementation uses bounded integer counts with total N at most 1,000,000 to retain simple arithmetic and limits the scan to at most D+1 iterations.

## 2. Incomplete paired review

A reviewer can record 0, 1, or unknown (?). The observed table has nine cells in row-major order 00,01,0?,10,11,1?,?0,?1,??. A missing or indeterminate rating contributes no classification error under this model because no binary claim was made. This is not a declaration that failing to review is harmless. It preserves uncertainty about the true outcome and review completeness.

For each cell (i,j) of count n, enumerate t=0,...,n true positives. The contribution to reviewer i's errors is t if the recorded rating is 0, n-t if 1, or 0 if ?. The contribution for the other reviewer is defined analogously. The objective contribution is t.

Maintain a dynamic-programming map indexed by exact accumulated error totals (p,q). Each entry stores the smallest and largest true-positive totals attainable after the cells processed so far. Start with (0,0) having both totals zero. For each cell, update all possible error pairs using each t, discarding pairs exceeding the caps. For the same new pair retain the minimum and maximum totals. At the end take the global minimum and maximum among retained pairs. If none remain, the assumptions and ratings are incompatible.

### Proof of exactness

Induct on the processed cells. The initial empty table has exactly one feasible state. For any next cell, every latent completion corresponds to one t in the enumerated range and one previously feasible error pair. No future cell depends on the earlier choices beyond accumulated errors; the objective adds t. Retaining the smallest and largest previous totals for each error pair therefore suffices to attain the extrema for the next pair. Every retained endpoint derives from an allowed earlier endpoint and cell completion. Induction proves exact global endpoints. No assumptions about why ratings are missing are needed within the declared table.

If all records receive both binary ratings, the recurrence reduces to the complete-pair problem and must match its closed formula. If m completely unreviewed records are added while error caps remain unchanged, the lower true-positive count is unchanged and the upper count increases by m; denominators increase by m. One cannot silently exclude these records without changing the target.

The implementation is an illustrative bounded DP with total N at most 1,000. State space is bounded by (min(e1,N)+1)(min(e2,N)+1); runtime also depends on cell counts and the number of reachable states. It is not a production-scale optimizer.

## 3. Interpretation of errors and agreement

Without a justified error constraint, either reviewer can be wrong on every rating. Even perfectly agreeing reviews are compatible with any actual binary outcome count. Conversely, observed disagreement imposes a minimum aggregate error count, but does not locate which reviewer is wrong. Agreement can identify consistency; it cannot by itself identify truth.

Diagnostic latent-class approaches may derive estimates under additional assumptions about population structure and error independence.[^e658] Sensitivity to violated assumptions has been studied in veterinary diagnostic methodology.[^e659] Neither source supplies the error caps for this analysis or establishes applicability to clinical workflow adjudication. Partial identification provides a framework for stating what remains possible under explicit constraints.[^e656]

Separate missing endpoint definition, missing reviewer observation, wrong classification, wrong patient linkage, duplicate records and shared-source errors. Only binary rating error and missing ratings are explicitly modeled. The original eligible denominator, group labels and outcome meaning must be correct for these results; they do not automatically combine with the prior missing-membership model. For a stratified application, establish disjoint groups, cap scope and any constraints shared across groups or arms. Do not separately optimize two cohorts if a shared error budget or repeated people imposes a joint restriction.

## References

[^e658]: Hui SL, Walter SD. Estimating the error rates of diagnostic tests. Biometrics. 1980;36(1):167–171. https://pubmed.ncbi.nlm.nih.gov/7370371/. [Canonical E658](../../../evidence/SOURCES.md#e658). PubMed record and abstract opened 2026-12-06; conditional-independence methodology, no full-text appraisal.
[^e659]: Toft N, Jørgensen E, Højsgaard S. Diagnosing diagnostic tests: evaluating the assumptions underlying the estimation of sensitivity and specificity in the absence of a gold standard. Prev Vet Med. 2005;68(1):19–33. https://doi.org/10.1016/j.prevetmed.2005.01.006. [Canonical E659](../../../evidence/SOURCES.md#e659). Publisher-indexed abstract and institutional record checked 2026-12-06; veterinary methodology, not a human clinical effect estimate.
[^e561]: Cohen JF, Korevaar DA, Altman DG et al. STARD 2015 guidelines for reporting diagnostic accuracy studies: explanation and elaboration. BMJ Open. 2016;6:e012799. https://doi.org/10.1136/bmjopen-2016-012799. [Canonical E561](../../../evidence/SOURCES.md#e561). Indexed publisher passages rechecked 2026-12-06 for imperfect references and missing/indeterminate results. Diagnostic-accuracy reporting guidance, not validation of this model.
[^e656]: Manski CF. Partial identification with missing data: concepts and findings. Int J Approx Reason. 2005;39(2–3):151–165. https://doi.org/10.1016/j.ijar.2004.10.006. [Canonical E656](../../../evidence/SOURCES.md#e656). Previously source-checked methodological context.

Independent critical appraisal remains pending. No source establishes the artificial error caps, actual reviewer reliability, clinical effect or permissible deployment scope.
