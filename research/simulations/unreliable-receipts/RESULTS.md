# Executed deterministic results

There are 1,785 target/support pairs, generated as 255 nonempty supports × seven nonempty required masks. Each is evaluated at seven budgets, producing 12,495 matched contexts and six architecture decisions per context.

| Budget | Exact | One erasure | One transient flip | Persistent error | Dual source | Trusted only |
|---:|---:|---:|---:|---:|---:|---:|
| 0 | 416 | 416 | 416 | 416 | 416 | 416 |
| 1 | 1,383 | 416 | 416 | 416 | 416 | 416 |
| 2 | 1,769 | 1,383 | 416 | 416 | 1,383 | 1,383 |
| 3 | 1,785 | 1,769 | 1,383 | 435 | 1,383 | 1,383 |
| 4 | 1,785 | 1,785 | 1,397 | 435 | 1,769 | 1,769 |
| 5 | 1,785 | 1,785 | 1,769 | 435 | 1,769 | 1,769 |
| 6 | 1,785 | 1,785 | 1,769 | 435 | 1,785 | 1,785 |

Counts indicate the existence of a guaranteed correct binary classification policy for the specified support and budget. They do not measure clinical accuracy, prevalence or incident risk. At budget zero, 416 supports are already homogeneous for the goal; the other 1,369 require information. In the persistent-source model only 435 pairs are classifiable even with arbitrarily many ordinary reads, by the signature-set theorem. The 1,350 remaining pairs contain incompatible goal classes with an identical possible corrupted signature. Of the 1,369 initially mixed pairs, 19 become classifiable using ordinary readings under persistent uncertainty. This is a property of the constructed complete support universe, not a population distribution.

| Computational check | Count |
|---|---:|
| Architecture decisions | 74,970 |
| Memoized cells evaluated | 194,890 |
| Candidate query visits | 307,520 |
| Counted comparator inclusions | 87,465 |
| Persistent-signature theorem comparisons | 7,140 |
| One-erasure depth-theorem comparisons | 12,495 |
| Winning policies replayed | 48,443 |
| Witness tree nodes | 373,374 |
| Witness leaves | 188,804 |
| Direct reference comparisons | 96 |

| Matched difference across budgets | Contexts |
|---|---:|
| Exact possible, one erasure not possible | 1,369 |
| Exact possible, one flip not possible | 3,142 |
| Exact possible, persistent source not possible | 7,720 |
| Dual-source possible, persistent source alone not possible | 5,933 |
| Dual-source possible, trusted-only not possible | 0 |

The latter differences count matched target/support/budget contexts, not distinct supports. A selected policy can recur at several budgets and may not minimize queries within a budget. A losing policy is represented by null, not by an unsafe classification.

### Small counterexample

Required mask 1; actual support {0,1}. With one truthful query, the first bit determines the goal. Under one detectable erasure a second query suffices. Under a persistent first-bit error, the incomplete state 0 with no fault and complete state 1 with a first-bit fault both report vector 0. No number of ordinary rereads distinguishes them. A stipulated independent truthful first-bit read costs two and determines the class. The exact policy witnesses are in summary.json.

This example establishes neither that a real electronic source is corrupted nor that an independent clinical verifier exists. It illustrates the information requirement for safe closure, which must be validated in the actual environment. No patient data, observed clinical outcome, safety threshold or operational failure rate is estimated.
