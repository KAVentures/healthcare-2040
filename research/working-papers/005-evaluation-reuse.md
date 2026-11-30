# WP005 — The break-even economics of shared AI evaluation

AI-assisted working note. 30 November 2026. Not a claim of novelty or empirical savings. Builds on established shared assessment, implementation economics and modular change control. E206–E210 motivate the question.

## 1. Stylized common-work model

Suppose n participating institutions evaluate the same candidate and version during one period. Each institution needs common work costing C and local work costing L_i. Common work is genuinely identical across the participating institutions. Separate evaluation therefore costs

    D = n C + sum_i L_i.

A shared arrangement has fixed coordination cost F, common package cost C, and local adaptation and verification cost A_i in addition to the same L_i. Its total cost is

    S = F + C + sum_i (L_i + A_i).

All costs are nonnegative and measured in the same units and period. The analysis assumes equivalent evidence quality, coverage and local decision authority; it does not assert that these assumptions hold.

## 2. Break-even identity

Shared evaluation costs less exactly when

    (n - 1) C > F + sum_i A_i.

Proof: subtract S from D. The L_i terms cancel. The difference is (n-1)C-F-sum_i A_i. The stated inequality follows. QED.

If all A_i=a, then net saving equals n(C-a)-(F+C). When C>a, a strict saving requires n>(F+C)/(C-a). When C<=a and F>=0, the shared model cannot produce a strict cost saving under these assumptions. This is elementary fixed-cost arithmetic, not a new economic theorem.

The practical implication is that scale helps only when local adaptation does not consume all common-work savings. An impressive shared platform may be a poor investment if components are nonportable or the candidate population is small.

## 3. Partial transferability

For an institution i, let r_i in [0,1] be the fraction of C that can be reused. Let the common package be produced once at cost C, and let every institution repeat (1-r_i)C plus adaptation A_i. Then

    S_partial = F + C + sum_i [(1-r_i)C + A_i + L_i]
    D - S_partial = C(sum_i r_i - 1) - F - sum_i A_i.

This is conditional accounting, not an estimated transfer fraction. The r_i must be assessed by comparing actual work and evidence applicability. If one institution produced the package and can use it in full, count it with r_i=1. Do not count the same work twice.

## 4. Multiple versions

For K successive material versions, let C_k, F_k, r_ik and A_ik describe each version. The net cost difference across versions is the sum of the above differences, with any initial shared setup or retirement costs counted exactly once. Stable interfaces and unaffected evidence might make r_ik larger, but material clinical changes may reduce reuse. This is a hypothesis, not a guaranteed learning curve.

## 5. Common-mode failure

The shared arrangement may propagate an incorrect assumption or defective test across institutions. Lower cost is not sufficient: equivalent evidence quality, independent review and clinical safety were explicit premises. No inequality above quantifies patient harm or authorizes weakening local evaluation. Test common-mode failure, local applicability, independent stress testing and recovery separately. A common package may improve quality through pooled expertise, but concentration also creates risk.

## 6. Example

Assume common work C=40 resource units, shared coordination F=100 and local adaptation a=10 per institution. Strict savings start at n>140/30, i.e. five participating institutions. At n=5, shared work saves 10 units, excluding identical local work. If only half the common work transfers at every institution, savings may disappear: the effective reused amount must be measured.

These numbers are invented. The [research model](../simulations/evaluation-reuse/README.md) implements these identities and scenario comparisons.

## 7. Empirical research

Collect task-level reviewer hours, technical work, local delta checks, quality, discrepancies, independent review, actual implementation lead time, costs and outcomes. Compare equivalent intended uses and version boundaries; adjust for case mix, institutional maturity and nonparticipation. Record shared fixed and maintenance costs. Prespecify evidence-quality and local safety criteria separately from economic outcomes. Falsify the value hypothesis if shared work is not reusable, delays increase, or evidence and outcomes deteriorate. No clinical or legal authority follows from the model.
