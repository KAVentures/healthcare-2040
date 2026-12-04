# Exact one-sided sampling bounds with bounded reference error

This module applies to a separately fixed finite sampling frame of M distinct eligible obligations. It is not a sample from an uncertain matching graph. Draw a prespecified simple random sample of n without replacement. Suppose y sampled records are classified affected, u unresolved, and the remaining n−y−u classified unaffected.

Assume external deterministic upper bounds fp on false affected classifications among the y and fn on false unaffected classifications among the determinate negatives. The actual number of affected sampled obligations lies between y−fp and y+u+fn. These bounds require independently defensible reference-error limits; the code does not estimate them from the observed classifications.

Given true total D, the true sampled affected count X has hypergeometric probability. Define U(k) as the largest feasible integer D satisfying P_D(X≤k)≥alpha. The function uses exact BigInt binomial coefficients and compares rational probabilities without floating-point tails. It supports finite frame sizes at most 1000 in this prototype.

Use k=y+u+fn for the upper confidence endpoint. The logical count lower is y−fp and logical upper is M−n+y+u+fn. Since U(k) is nondecreasing, replacing the unknown true sample count by a valid upper limit preserves one-sided coverage. The reference-error guarantee is deterministic conditional on the supplied budgets; if those budgets are estimated with uncertainty, a separate joint confidence argument is necessary.

A census with uncertain labels need not be exact. A zero sample cannot narrow the logical upper. Increasing the false-negative budget or unresolved count cannot narrow the upper confidence limit. False-positive budget affects the logical lower, not the conservative upper under these premises. This is not a diagnostic accuracy estimator.