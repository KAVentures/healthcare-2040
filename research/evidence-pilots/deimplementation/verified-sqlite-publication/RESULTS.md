# Completed integrated experiments

Executed in the local authoring environment with Python 3.13.5 and SQLite 3.46.1. Four deterministic synthetic designs, each with a root proof and a complete raw-assignment proof. Each design is exercised in DELETE and WAL journal modes with synchronous=FULL. Results are counts of completed assertions, not reliability probabilities.

| Check category | Completed |
|---|---:|
| Synthetic designs | 4 |
| Valid initial and successor proofs | 8 |
| Abrupt process exits with verified recovery | 32 |
| Integrity and committed proof-row count checks | 32 |
| Stale epoch rejections | 8 |
| Duplicate/stale revision rejections | 8 |
| Corrupt committed proof rejections | 8 |
| Wrong reference/design rejections | 8 |
| Mathematical proof mutations rejected | 36 |
| WAL read-snapshot checks | 4 |
| Malformed proposals rejected at publication | 8 |
| Two-process competing-writer scenarios | 8 |

All completed checks passed. The first attempted twelve-design run reached the tool execution-time limit and is excluded. A preliminary four-design run also passed but is not added to the final counts. The expanded four-design run includes both competing writers and malformed-publication cases. No patient information was used.

The nine proof mutations cover altered upper, altered lower, inconsistent exact flag, empty witness, omitted cut branch, duplicate cut branch, overlapping root prefix, incompatible design identity and invalid option index. The test only asserts that these alterations are rejected, not a specific error message. The two-process experiments require return codes indicating exactly one success and one stale rejection, and verify that the final proof and row count are correct. These are a small sample of possible schedules. The known WAL-reset defect affecting the local SQLite version is discussed separately; the experiment neither reproduces nor excludes it.

The results come from running the integrated Python experiment, not merely from the prior JavaScript simulated store. The committed Python script reproduces the four-design experiment. GitHub CI not awaited. A separate [cross-language regression experiment](EXCHANGE.md) subsequently passed 3,072 serialized certificate checks. Production durability and independent statistical/clinical appraisal remain pending.
