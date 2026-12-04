# Worked examples and failure cases

The targeted grid contains exact examples of the cost of more conservative coverage. All are invented. The total is an upper bound on a binary count, not a measured adverse event rate or a safety threshold.

| Groups | Base N | Sample fraction | Shared cap | Mixture | Predictable upper | All-prefix upper | Relaxed shared cap upper |
|---:|---:|---:|---:|---|---:|---:|---:|
| 2 | 12 | 0.25 | 0 | uniform | 14 | 18 | 20 |
| 2 | 12 | 0.25 | 0 | low | 10 | 17 | 21 |
| 2 | 12 | 0.25 | 1 | uniform | 17 | 20 | 20 |
| 2 | 12 | 0.25 | 1 | low | 17 | 20 | 21 |
| 2 | 12 | 0.25 | 2 | uniform | 20 | 21 | 20 |
| 2 | 12 | 0.5 | 0 | uniform | 8 | 11 | 12 |
| 2 | 12 | 0.5 | 0 | low | 5 | 10 | 13 |
| 2 | 12 | 0.5 | 1 | uniform | 10 | 13 | 12 |
| 2 | 12 | 0.5 | 1 | low | 10 | 13 | 13 |
| 2 | 12 | 0.5 | 2 | uniform | 12 | 15 | 12 |
| 2 | 12 | 0.5 | 2 | low | 13 | 15 | 13 |
| 2 | 12 | 0.75 | 0 | uniform | 5 | 7 | 8 |

A wider all-prefix result is not a failure of the method. It reflects the expanded event over which coverage is required. If the selection policy uses auxiliary evidence whose likelihood is not represented, the predictable regime cannot automatically be substituted.

A lower shared-cap projection is also not a free improvement. It is justified only when the shared cap truly bounds the aggregate reference error. Local radii alone cannot establish that bound. The relaxed shared-cap column is computed in the predictable mode and is not directly interchangeable with the all-prefix column.

A group marginal is the largest count compatible with some joint candidate vector, not a claim that every group simultaneously attains its maximum. Summing marginals is safe as an upper bound but may be unnecessarily conservative. Using the joint total does not imply each marginal gate is satisfied.

## Illustrative operational failures

1. A hospital chooses the next record after examining unreleased outcomes. The stated random-prefix design is violated; neither coverage regime automatically repairs this.
2. An auditor samples from a frozen random permutation but uses independent extra signals to choose which group to inspect next. The all-prefix regime may apply if the underlying permutations remain valid; the predictable ideal-history claim needs additional justification.
3. Two apparent groups share obligations. Their counts cannot be added until a valid disjoint cross-classification or separate estimands are established.
4. A single shared cap is inferred from low disagreement between two dependent reviewers. The reference-error assumption is unsupported; report sensitivity or withhold the assurance claim.
5. The algorithm times out. Do not emit a successful certificate from a partially processed state. Use an independently verified outer bound or state that assurance is unavailable.
6. A statistically passing overall result coexists with an unresolved serious individual concern. Clinical escalation proceeds irrespective of the audit.

These examples are research and implementation guidance. They do not prescribe care, prioritize patients, or establish clinical effectiveness.
