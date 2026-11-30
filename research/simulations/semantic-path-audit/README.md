# Finite semantic path audit

Invented sets of possible abstract meanings encoded as bitmasks, not clinical codes, a FHIR implementation, a terminology service or clinical validation. Each bit is a hypothetical atom. The finite universe is known by construction; in real terminology the sets and context are not known in this way.

The directional relation compares source and target: equal sets, broader target (proper superset), narrower target (proper subset), overlap without containment, disjoint. The declared relation is separately checked; unknown declarations remain unknown. A strict pass requires every edge to preserve exactly the same set and every declaration to be correct and known. This is a deliberately stringent research criterion for exact semantic transport, not a rule forbidding clinically appropriate reviewed generalization.

The path ledger tracks origin atoms lost at any intermediate step, additional atoms seen at any step, continuously retained origin atoms and final differences. An equal endpoint does not imply the intermediate representations were equal. This describes representation changes, not actual inference, action or patient harm. An endpoint can reintroduce a previously lost atom without establishing how a real transformation recovered the original information. The code does not perform mapping or infer unknown target codes; it audits supplied pairs against the invented reference sets.

Two complete enumerations use four abstract atoms (15 nonempty sets): open paths of two edges, and three-edge paths ending at the starting set. Each contains 3,375 paths. The optional grid function enumerates all four-set sequences and alternative declaration modes on demand; those larger tables are not published. No probability distribution is assumed.

24818 explicit assertions executed directly in JavaScript, including independent set-array comparison, inverse direction checks and all closed path invariants. Node filesystem reproduction supplied but not independently executed.

    node research/simulations/semantic-path-audit/cli.mjs verify
    node research/simulations/semantic-path-audit/cli.mjs open
    node research/simulations/semantic-path-audit/cli.mjs closed
    node research/simulations/semantic-path-audit/test_model.mjs

[Examples](examples.json) · [Summary](summary.csv) · [Step ledger](steps.csv) · [Open paths](open.csv) · [Closed paths](closed.csv). No empirical calibration or real medical terminology.
