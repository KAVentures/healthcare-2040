# Sensitivity of cross-boundary funding

**Synthetic scenario grid, not a probability distribution, Swedish budget forecast or measured AI effect.** All cash assumptions are deliberately invented. The 27 scenarios were independently enumerated in JavaScript during editing; the Python code and test definitions have not been executed. See [CSV](sensitivity.csv) and [model](sensitivity.py).

Vary the first actor's gross realized cash benefit across SEK 600,000, 1,200,000 and 1,800,000; its own incremental cost across SEK 200,000, 400,000 and 600,000; and the receiving actor's cost across SEK 300,000, 600,000 and 900,000. The receiving actor is assumed to have no separately realized cash benefit. All amounts use a common hypothetical annual period.

The first actor's net benefit equals its gross cash benefit minus its own cost. Joint net cash additionally subtracts receiving cost. A nonnegative transfer can make both actors financially no worse off only when the first net benefit covers the receiving cost.

| Assumed gross first-actor cash benefit (SEK) | Scenarios with feasible transfer | Worst joint net (SEK) | Best joint net (SEK) |
|---:|---:|---:|---:|
| 600,000 | 1 / 9 | -900,000 | 100,000 |
| 1,200,000 | 7 / 9 | -300,000 | 700,000 |
| 1,800,000 | 9 / 9 | 300,000 | 1,300,000 |

17 of the 27 scenarios admit a nonnegative transfer. This is a count of the chosen grid, **not an estimated probability of success**. Different grids would produce different fractions. The overall grid does not support a transfer that makes both actors financially whole in every scenario.

## Fixed versus adaptive financing

Even if each individual scenario supports a transfer, one fixed transfer need not work in every scenario. For a finite scenario set with feasible intervals [l_s,u_s], a fixed transfer is feasible precisely when max_s l_s <= min_s u_s. This follows by intersecting the intervals. For example, intervals [300,400] and [800,1000] each contain a payment, but no single payment belongs to both.

A contract whose terms can adapt to measured conditions might address this mismatch, but it introduces administrative cost, uncertainty and possible incentive effects. Whether that is appropriate is a separate legal and empirical question.

## Interpretation for implementation

Do not substitute wage-valued time savings or hypothetical freed beds for gross realized cash benefit. If the programme instead aims to expand appropriate care or improve health, evaluate resources and outcomes rather than require cash neutrality. A negative budget outcome may still represent good healthcare value. No safety or patient outcome estimates are embedded in this grid.

Reproduce the CSV with:

    python research/simulations/cross-boundary/sensitivity.py

Run tests separately if desired. The figures do not justify a funding agreement, a staff reduction or a clinical action.
