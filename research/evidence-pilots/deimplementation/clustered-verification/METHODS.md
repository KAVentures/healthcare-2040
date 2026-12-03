# Bounded independent-cluster envelope

## Observable counts and unknown outcomes

For cluster i, let n_i eligible episodes, o_i observed labels, h_i recorded events. Let f_i^+ and f_i^- be valid upper bounds on false-positive and false-negative labels among observed outcomes. These are counts, not rates. Require 0≤h_i≤o_i≤n_i, 0≤f_i^+≤h_i and 0≤f_i^-≤o_i−h_i. Unobserved count m_i=n_i−o_i.

If both error budgets hold, the true finite-roster event count lies between h_i−f_i^+ and h_i+f_i^-+m_i. Divide by n_i to obtain L_i and U_i. The logical weighted interval is [sum w_i L_i, sum w_i U_i]. The construction deliberately permits worst-case missingness and overlapping uncertainty across clusters; no missing-at-random assumption is made.

These deterministic bounds are sharp for independent per-cluster budgets without other constraints: choose every allowed negative-label error and unknown event for the upper endpoint, or every allowed positive-label error for the lower. Additional clinical constraints could narrow the interval but require defensible evidence.

## Concentration

Assume true cluster risks X_i∈[0,1] are mutually independent, conditional on fixed cluster sizes and a fixed set of deterministic nonnegative weights summing to one. Within a cluster, dependence can be arbitrary. For the weighted sum S=sum w_i X_i, the summand range width is w_i. Hoeffding's bounded-variable inequality gives a one-sided tail bound:

```
P(S-E[S] >= t) <= exp(-2 t*t / sum(w_i*w_i))
P(E[S]-S >= t) <= exp(-2 t*t / sum(w_i*w_i))
```

See the primary mathematical source.[^hc-e552] Invert at a∈(0,1) to obtain radius sqrt(sum(w_i²) log(1/a)/2). Since observed logical lower ≤ S ≤ logical upper whenever the error budgets hold, replace S in the lower and upper confidence expressions by the corresponding extremal values and clip to [0,1].

This derivation does not assume identically distributed cluster risks, independence of episodes within clusters, or binomial outcomes. It does assume independence across the specified clusters. A single shared software version or central policy can invalidate that assumption. Cross-classified dependence and uncertain cluster sizes are not solved by this method.

## Two arms

For risk difference A−B, allocate alpha/2 to each one-sided component and subtract B's lower envelope from A's upper envelope. By the union bound the upper expression covers the difference of expected weighted risks with probability at least 1−alpha under the stated model and deterministic valid error budgets. Independence between arms is not required for this union bound; the arm-wise independent-cluster conditions are required.

The lower difference uses the opposite endpoints. Each endpoint is a one-sided statement. Displaying both at alpha=.05 does not imply a joint two-sided 95% interval; allocate separately if both endpoints are confirmatory.

## Precision and concentration of weights

The inverse sum of squared weights is a diagnostic of weight concentration, not an actual number of independent observations. Equal weights yield sum w²=1/K. A dominating cluster increases the radius. The method is intentionally conservative and may be uninformative for rare harms, even with many episodes. Failure to clear a fictional margin does not demonstrate harm; it can reflect insufficient information or conservative inference.

## Error-budget uncertainty

The confidence statement above is conditional on valid deterministic label-error budgets. If budgets are estimated from an audit with family error probability beta, use a separate statistical allocation: the joint failure probability for the compound upper statement is at most alpha+beta by a union bound, when both components' assumptions hold. No independence between the audit and outcome sample is needed for the union bound. Do not spend the full nominal alpha independently on both.

## Scope and falsification

Reject a proposed use if weights depend on post-treatment outcomes, clusters are not independent, ascertainment does not represent the frozen roster, label-error bounds lack independent support, the endpoint is not mature, or the causal contrast is unsupported. This research does not claim optimal power, a universal safety threshold, or a valid procedure for every cluster randomized design.

## References

[^hc-e552]: Hoeffding W. Probability Inequalities for Sums of Bounded Random Variables. J Am Stat Assoc. 1963;58:13–30. https://doi.org/10.1080/01621459.1963.10500830 [E552](../../../../evidence/SOURCES.md#e552).
