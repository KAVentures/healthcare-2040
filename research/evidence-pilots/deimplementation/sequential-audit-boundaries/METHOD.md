# Formal estimand and exact algorithm

## Hypothesis and unit

Let a frozen, deduplicated and independently defined frame contain N obligations. The binary outcome is an independently adjudicated material deficiency of a specified type, not a severity-weighted estimate of resulting harm. Let K be the true number of deficient obligations. A prespecified allowable threshold is g=K0-1, with 1<=K0<=N. The null hypothesis is K>=K0. Certification in this document means rejecting that statistical null under stated assumptions; it never means permission to cease individual follow-up or deploy a product.

Generate a uniform random permutation of the roster before inspecting labels, then take prefixes. The number of adverse labels at prefix n is X_n. Conditional on K, all C(N,K) binary sequences are equiprobable. The sequence representation is a sufficient reduction only for this exchangeable binary-count model; it does not imply actual clinical obligations are independent or exchangeable across populations. A valid randomization procedure, not a model of patient similarity, justifies the distribution.

A design consists of the ordered look set L=(l_1,...,l_m), maximum review horizon H=l_m<=N, risk alpha=a/b, and lower-tail stopping thresholds B_n. At an unplanned look B_n=-1. At planned looks the design may certify when X_n<=B_n; otherwise it continues or stops without certification at H.

## Three rules

1. Repeated nominal: choose the largest integer threshold at each look with the ordinary fixed-look lower-tail probability at most alpha under K0. This is a comparator, not a generally valid sequential guarantee.
2. Bonferroni: choose the largest integer threshold at each look with fixed-look probability at most alpha/m. The union bound controls false certification under K0 regardless of correlation among looks.
3. Exact cumulative spending: greedily choose the largest threshold such that cumulative probability of any crossing through look i is at most alpha*i/m under K0. Earlier crossings are absorbed. This construction may be conservative because probabilities are discrete. It is not proven globally optimal for power, expected workload or any other criterion.

For each rule, constrain B_n<=min(n,K0-1). This prevents logically impossible certification after already observing K0 or more true adverse outcomes. No crossing is encoded by -1.

## Counting paths

A(n,x) is the number of unabsorbed binary prefixes of length n with x marked items. Initialize A(0,0)=1 and other states zero. Before processing the boundary, advance via A'(n,x)=A(n-1,x)+A(n-1,x-1) on the support max(0,n-(N-K))<=x<=min(n,K). Each such prefix has C(N-n,K-x) full-sequence completions. A crossing at n therefore absorbs A'(n,x)*C(N-n,K-x) complete sequences, after which set the state to zero.

Under K0, let S be already absorbed full-sequence count. The exact threshold is the largest b_n for which
S + sum_{x<=b_n} A'(n,x)*C(N-n,K0-x) <= C(N,K0)*alpha*i/m.
All quantities are integers or rational numbers; multiply through by denominators. No rounded probability is used to set a boundary.

For the repeated-nominal and Bonferroni thresholds replace surviving-prefix count with C(n,x) and S with zero; use alpha or alpha/m respectively. The operating-characteristic evaluator still absorbs earlier crossings for these rules.

## Uniform control over the composite null

Couple sequences for K0 and K>=K0 using a random permutation of N positions and nested adverse sets of size K0 and K. The prefix count for larger K is pointwise at least that for K0. Every lower-tail crossing for K>=K0 implies a crossing at the same or earlier look for K0. Hence the largest false-certification probability is attained at K0. Exact spending bounds that probability by alpha at the final registered look; Bonferroni bounds it by alpha by a union argument. The nominal repeated rule lacks that argument. This is a fixed design and threshold, not simultaneous inference across unregistered hypotheses.

## Workload

Let P be the total number of absorbed sequences and W the sum of stopping prefix length over absorbed sequences, plus H for every remaining complete sequence. Then certification probability equals P/C(N,K), and expected reviewed obligations equals W/C(N,K). These are exact rational operating characteristics. They exclude remediation, patient contact, secondary review, data engineering and ordinary-care work; none can be inferred from W.

The model uses BigInt for all path counts and cross-products in boundary and risk checks. Decimal output is for display only. All synthetic populations are at most 60, and the script is deliberately limited to that table.

## Connection to earlier research

The earlier fixed-look upper-bound procedure inverted individual hypergeometric tails; this extension instead calibrates rejection boundaries for a single prespecified null count. Confidence sequences simultaneously cover the parameter at all registered times and can answer a broader set of inferential questions.[^hc-e611] This module is not a replication of the cited confidence-sequence methods and does not establish comparative superiority.

## References

[^hc-e611]: Waudby-Smith I, Ramdas A. Confidence sequences for sampling without replacement. Advances in Neural Information Processing Systems 33 (2020). https://proceedings.neurips.cc/paper/2020/hash/e96c7de8f6390b1e6c71556e4e0a4959-Abstract.html ; https://arxiv.org/abs/2006.04347. [E611](../../../../evidence/SOURCES.md#e611).
