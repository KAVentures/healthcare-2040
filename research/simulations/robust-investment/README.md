# Robust investment decision laboratory

Companion to WP017. Research-only, entirely invented scenario values and costs. No clinical safety, procurement advice, local budget estimate, national forecast or real patient allocation is represented.

The three scenarios have no assigned probabilities. Each operational option is assumed eligible solely for the fictional exercise, except one explicitly research-only candidate. Costs and a common nonoverlapping illustrative completion endpoint are supplied externally. The model enumerates all subsets, excludes noneligible projects, enforces prerequisites and mutual exclusions, counts shared infrastructure once, and includes a single supplied complementarity term. Budgets must hold in all three scenarios. Scenario bests are calculated over the same robust-feasible set.

    python research/simulations/robust-investment/model.py
    python -m unittest discover -s research/simulations/robust-investment -p 'test_*.py'

See [inputs](inputs.json), [results](RESULTS.md) and [machine-readable results](results.json). Results were calculated in JavaScript during preparation, not by executing the Python. Tests remain unexecuted.

A real decision would require independently established clinical eligibility, verified costs, actual common outcomes or a defensible multidimensional method, uncertainty, resource availability and patient participation. The model is deliberately small; it omits annual funding sequences, shared failures, opportunity costs outside the portfolio and actual clinical effects. An unvalidated clinical candidate may be evaluated through appropriate research, but it is never selected for operational use by this exercise.

## Multi-period sequencing extension

The [screening-investment pilot](../../evidence-pilots/screening-investment/README.md) adds an explicitly separate published-evidence arithmetic layer and invented multi-period funding and service replay. The 768-context fixed-plan comparison is not a robust optimal policy or a clinical allocation method. No actual intervention effect or budget forecast follows.
