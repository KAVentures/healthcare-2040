# Cross-language proof compatibility regression corpus

The JavaScript producer from the preceding proof-cut study is exposed as an importable module without executing its CLI experiment on import. The generator imports prepare, initial, advance and design. Python independently parses the serialized design and proof, uses Fraction and math.comb, checks path coverage and suffix bounds, and compares each certified interval with an exhaustive raw-assignment maximum.

## Design

64 seeds, two mixtures, two coverage regimes, three requested shared caps and four sequential snapshots (root then 1, 4 and 12 expansion increments). The requested cap is clipped by the producer to its effective canonical cap. Each design has two to four groups, population sizes one through six and integer weights including zero. The same producer scope label may be reused across modes or budgets; the complete serialized design token distinguishes the claims. Each JSONL row carries its full trusted synthetic design separately from the certificate. The row identity includes the seed, mode, mixture, requested cap and snapshot increment. Some effective caps coincide; those are not independent designs in a statistical sense.

## Executed cross-language results

| Quantity | Count |
|---|---:|
| Declared design combinations | 768 |
| Serialized JavaScript certificates verified in Python | 3,072 |
| Nontrivial proof cuts | 1,206 |
| Exact certificates checked against exhaustive maximum | 2,361 |
| Feasible raw assignments enumerated | 58,160 |
| Interval containment checks | 3,072 |
| Successor monotonicity checks | 2,304 |
| Altered upper-bound certificates rejected | 3,072 |

All completed assertions passed. The local execution used a copy of the previous JavaScript producer's core functions and the independent Python checker; the repository generator imports the same producer functions after a CLI guard refactor. The corpus was independently regenerated in the authoring connector runtime with matching row, exact and nontrivial-cut counts. The final repository import wrapper was not independently executed after the refactor; CI was not awaited. This is cross-language evidence for the tested ASCII synthetic design schema, not a fully specified canonical interchange standard. The Python oracle shares its local ratio construction with the checker, so this is not independent validation of the statistical assumptions. Unicode normalization, arbitrary object ordering, duplicate JSON keys, hostile parser inputs and all possible intermediate cuts remain out of scope.

The corpus is committed as a deterministic regression fixture, not as clinical data. It enables independent reviewers to inspect actual proof cuts and verify them without trusting the producer. The 3,072 JSONL lines are generated fixtures, not hand-written implementation or independent clinical observations.

## Reproduction

Run node exchange.mjs in this directory to regenerate exchange.jsonl, then run python check_exchange.py to verify every row and print the summary. Run python probe.py separately for the integrated SQLite experiment. The generator uses the preceding proof-cut model; running that model directly retains its original experiment CLI. All inputs are synthetic. Do not use the corpus to estimate clinical benefit or storage reliability.
