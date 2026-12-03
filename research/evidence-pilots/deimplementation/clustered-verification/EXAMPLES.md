# Worked fictional examples

No example is a clinical recommendation or a real service estimate.

## 1. Missing and mislabeled outcomes

One cluster has 100 eligible episodes, 90 recorded labels and 5 positive labels. A valid false-positive ceiling is 1 and false-negative ceiling is 3. Then lower risk=(5−1)/100=.04; upper=(5+3+10)/100=.18. Complete-case proportion 5/90 is not a bound on risk across all eligible episodes.

## 2. Unequal sites

Consider two sites with n=100 and n=10, fully observed with 2 events in each. Participant risk is 4/110≈.0364. Equal-site risk is (.02+.20)/2=.11. The fixed-weight concentration radius also differs. Neither observed proportion is automatically causal.

## 3. Shared failure

If 1000 episodes arise from a single independent cluster, the concentration radius depends on one cluster, not 1000 episodes. A more reassuring episode-level confidence limit would require stronger assumptions. A common upstream dependency across nominal sites means even the cluster independence assumption may fail.

## 4. Independent zero-error audit

With N=100 recorded negatives and a simple random audit of n=20 containing zero errors, the finite-population upper count at a=.025 is 15. That is not proof every other negative is correct. If any audit error is found, the prototype zero-error method must not be used.

## 5. Multiplicity

A study allocates total one-sided error .05, with .01 for the entire verification family and .04 for the independent-cluster confidence family. Split .01 across all audit strata and .04 across confirmatory comparisons and looks. The union bound protects the compound statement under the stated assumptions; it does not establish sufficient power.

## 6. Paired weights

Two matched pairs contain different site sizes. Equal-pair and size-weighted-pair summaries may differ; neither is automatically equivalent to the difference of participant-weighted arm means. Preserve the target and matching structure before analysis.

## 7. Operational block

Even if a bound clears a fictional margin, the receiving service may lack restoration capacity. Expansion remains blocked by the independent operational gate. Statistical confidence is not evidence that omitted care has been restored.
