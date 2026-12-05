# Observation construction and sensitivity grid

Source: the four committed predecessor pathway tables at commit f439e7bd7f5a5e1c1ce6264a3feb9c84523102ed. Each contains 7,776 scenario/schedule combinations. The importer validates header, nonnegative integers, unique schedule keys, nested masks, exact costs, group conservation at horizon, prefix monotonicity and equality of prefix outputs across all future actions. This is validation of stored outputs, not a new independent simulation of their daily transitions.

Observe the cumulative end-of-day stock exposure of groups A and B and completed episode counts through day d-1. Let qA,qB be prefix stock exposures and pA,pB prefix completions. Define three binary indicators at each of three threshold indices:
- Stock pressure: qA+qB >= d times 20,30,40.
- Completion level: pA+pB >= d times 16,20,24.
- Stock imbalance: abs(qA-qB) >= d times 2,4,6.
- Joint: stock bit times two plus completion bit, yielding four labels.

These thresholds were chosen as synthetic sensitivity probes, not calibrated clinical cutoffs. The imbalance indicator is not an equity metric; different group sizes and route distributions influence it. The stock proxy includes active ward care and does not distinguish necessary care from harmful delay. These are aggregate pressure indicators, not identified causal constraints.

Exact observation means the deterministic synthetic indicator is read without error. Flip ambiguity admits the original label and, when the hidden surge bit is set, a flipped binary bit (the stock bit for the joint signal). For the joint signal the shifted-mix bit admits a completion-bit flip. It does not automatically admit simultaneous double flips. Missing adds a separate label in scenarios with surge or shifted mix. Blind permits every label including missing. Hidden scenario bits govern the stipulated error possibility, not the policy's access to the true scenario. Missingness need not be independent of underlying conditions. The union relation is intentionally more cautious than either actual or frozen alone.

Cross four delays (1,3,7,14), four budgets (3,5,7,9), two group tolerances (0,2), two terminal weights (0,5), two boarding weights (1,3), two prefix-gate choices, three measurement costs (0,1,2), four indicator families, three threshold indices and four ambiguity settings. This yields 36,864 paired configurations. Some configurations share exactly the same compatibility relation, and many share the same underlying scenario and outputs. No probabilities, confidence intervals, effect sizes or patient observations follow from these counts.

All pathway inputs, prices, capacity effects and loss weights are inherited invented quantities. No intervention cost, health outcome or threshold is estimated from literature. Decision-dependent signals may change under intervention in real systems, but the stipulated transformations require independent local validation.
