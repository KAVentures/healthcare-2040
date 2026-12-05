# Executed synthetic results

| Quantity | Count |
|---|---:|
| Complete pathway simulations | 3072 |
| Daily simulated periods | 86016 |
| Daily class conservation/nonnegativity assertions | 1032192 |
| Matched measurement-policy designs | 3456 |
| Evaluated signal-cell portfolio candidates | 124560 |
| Candidates rejected by group gates | 26616 |
| Direct scenario-signal policy edge checks | 182016 |
| Independent Cartesian-policy enumeration comparisons | 9 |
| Cartesian reference policies enumerated | 144 |
| Information-set monotonicity checks | 1152 |

Every executed assertion passed. Bed limits and baseline delay invariance were also asserted but are not included in the daily class counter. The direct evaluator reconstructs policy performance on every possible scenario-signal pair. The separate Cartesian enumeration covers selected low-budget binary-signal designs only; it is not an exhaustive independent optimizer for all joint-signal cases. The simulation and reference evaluator share the stated pathway assumptions.

| Measurement versus matched immediate static policy | Count |
|---|---:|
| Strictly lower worst regret | 262 |
| Equal worst regret | 370 |
| Strictly higher worst regret | 2824 |
| Free immediate perfect measurement strictly better | 88 |
| Free immediate uninformative measurement matched static | 128 |

These counts describe the stipulated sensitivity grid, not probabilities that measurement is beneficial in a hospital. Some cases differ only by a weight or an ambiguity setting. Measurements are not empirical tests. The full paired CSV preserves every branch policy and scenario comparison, enabling independent review and negative-result analysis.

No positive partial joint measurement case with the specified three-day, one-unit setting occurred; this negative result is retained.
A useful measurement must change the decision enough to offset its delay and resource cost, under the stated uncertainty. A faster assessment resource may shift stock to downstream stages rather than improve completed episodes. The model reports both group exposures and completion and forbids unsupported clinical-effect interpretation. It does not estimate waiting time, mortality, QALYs or financial return. Independent calibration, statistical review, software verification and prospective clinical evaluation remain pending.

The authoring runtime executed the JavaScript calculation functions. The Node filesystem wrapper and repository CI were not independently executed. The committed paired datasets were generated from the executed functions and are synthetic.
