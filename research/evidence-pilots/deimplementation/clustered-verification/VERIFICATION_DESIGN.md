# Independent outcome-label verification

## Distinguish unknown from misclassified

Unobserved endpoints remain unknown. Recorded labels can also be wrong even when an administrative record exists. Independent clinical adjudication should verify both recorded positive and recorded negative strata. Harms reporting needs explicit assessment and denominators.[^hc-e544]

## Finite-population zero-error audit

Within a fixed stratum of N recorded labels, sample n without replacement uniformly, independently of label error status. Let D be the unknown count of wrong labels. Under accurate independent verification, the probability of observing zero wrong labels is

```
P0(D) = choose(N-D,n)/choose(N,n)
      = product_{j=0}^{n-1} (N-D-j)/(N-j)
```

for D≤N−n, and zero otherwise. The function inverts this monotone probability: retain the largest integer D for which P0(D)≥a. If the true D is larger, observing zero audited errors occurs with probability below a. Define a full decision procedure that returns N as the upper budget whenever at least one error is observed; this intentionally conservative branch ensures the stated one-sided coverage. The prototype zero-error routine must not be used when an error was observed.

Sampling the entire stratum with zero errors gives upper zero. Sampling no labels gives upper N. For each cluster's positive stratum, D bounds false-positive count; for its negative stratum D bounds false-negative count.

## Multiple audits

For two strata within one cluster allocate beta/2 to each. Across K clusters or multiple arms/endpoints, allocate the family budget across every relevant audit; the helper's alpha argument is a per-cluster audit budget, not the global study budget. If all budgets hold, use them as deterministic counts in the logical envelope. Allocate the remaining confidence error budget separately to statistical inference. Do not claim a confidence level based on unadjusted repeated audits.

## Practical prerequisites

- Freeze the label stratum and roster before sampling.
- Use auditable random selection with approved inclusion probabilities.
- Obtain access to reliable original evidence; treat inaccessible verification as unresolved, not error-free.
- Use trained independent adjudicators and record disagreement.
- Do not let the evaluated system be the sole reference standard.
- Separate a verification sample from an external holdout cohort.
- Keep sample identities local; public reports are aggregated.

This is not a validated clinical adjudication system. Stratified nonuniform sampling, imperfect reference standards, sampling after inspecting outcomes, and nonzero observed errors require an adapted method. The included exact arithmetic does not solve those design problems.

## References

[^hc-e544]: CONSORT Harms 2022 statement, explanation, and elaboration: updated guideline for the reporting of harms in randomised trials. BMJ. 2023;381:e073725. https://doi.org/10.1136/bmj-2022-073725 [E544](../../../../evidence/SOURCES.md#e544).
