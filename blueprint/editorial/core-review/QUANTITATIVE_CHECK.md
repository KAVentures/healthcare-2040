# Quantitative illustration recheck — 9 December 2026

**Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance.** Pinned [8c212cd3417e](https://github.com/KAVentures/healthcare-2040/tree/8c212cd3417ef32bea0336f7fcf8a0712ca69b57); arithmetic and assumption check, not independent review.

Five policy-core economic illustrations were checked with a reproducible pure JavaScript model: 21 arithmetic assertions and 5 adverse mutations passed. This is not a comprehensive numerical audit of empirical estimates or specialist chapters.

| Case | Pinned passage | Calculation and interpretation |
|---|---|---|
| Q01 | [Policy line 182](https://github.com/KAVentures/healthcare-2040/blob/8c212cd3417ef32bea0336f7fcf8a0712ca69b57/blueprint/policymakers/BOOK.md#L182) | 100 baseline, 100 single, 160 joint, 101 strict greedy, incremental ratio 1/60. WP001 specifies equal unit costs, demand 180, budget 2. Book needs those premises for a standalone comparison. Fluid bound, not a schedule or patient outcome. |
| Q02 | [Policy line 184](https://github.com/KAVentures/healthcare-2040/blob/8c212cd3417ef32bea0336f7fcf8a0712ca69b57/blueprint/policymakers/BOOK.md#L184) | 100,000×100 = 10,000,000; 125,000×80 = 10,000,000. Constant unit variable cost per scenario; no estimate of real cost or outcomes. |
| Q03 | [Policy line 374](https://github.com/KAVentures/healthcare-2040/blob/8c212cd3417ef32bea0336f7fcf8a0712ca69b57/blueprint/policymakers/BOOK.md#L374) | 5×40=200; 40+100+5×10=190; difference 10. Equal quality and fully reusable common work; not an observed saving. |
| Q04 | [Policy line 414](https://github.com/KAVentures/healthcare-2040/blob/8c212cd3417ef32bea0336f7fcf8a0712ca69b57/blueprint/policymakers/BOOK.md#L414) | 600/1,000 = 60%; 540/1,000 = 54%; conditional 75% to 90%. Equal eligible denominators and one episode per person; not empirical equity or causal evidence. |
| Q05 | [Policy line 428](https://github.com/KAVentures/healthcare-2040/blob/8c212cd3417ef32bea0336f7fcf8a0712ca69b57/blueprint/policymakers/BOOK.md#L428) | 1,200,000−700,000=500,000; balances 1,200,000−t and t−700,000; both ≥0 iff 700,000≤t≤1,200,000. Cash only; excludes transaction costs, legal restrictions, quality and distributional effects. No Swedish empirical estimate. |

The complementarity comparison needs the equal-cost, budget and demand premises stated in [WP001](../../../research/working-papers/001-investment-complementarity.md). Reviewers should ensure these premises are explicit in a final standalone policy edition. The first-100-days horizon is a proposal, not measured duration or a guarantee. A checked fictional example is not evidence that the underlying assumptions describe real healthcare.

## Reproduction

From the repository root with the pinned Git object available:

```sh
node blueprint/editorial/core-quantitative-cli.mjs check
```

[Machine-readable results](QUANTITATIVE_CHECK.json). Pure computations and adverse mutations executed in isolated JavaScript; native Git CLI, independent mathematical review and real service economics remain pending.
