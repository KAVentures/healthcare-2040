# Synthetic verification results

The 54 chosen combinations vary initial error, conditional correction and induced error. 35 reduce the arithmetic error rate, 19 increase it, and 0 leave it unchanged. These are not empirical frequencies or a probability of success.

| Initial error | Correction of incorrect outputs | Induced errors on correct outputs | Final error |
|---:|---:|---:|---:|
| 10% | 50% | 1% | 5.90% |
| 1% | 50% | 1% | 1.49% |

The same hypothetical review process can be beneficial or detrimental depending on the initial error and the errors introduced. The model omits severity, selective case mix, timing, actual clinical response, dependence across iterations and costs. No clinical acceptability follows from the values. The CSV was computed separately in JavaScript; Python execution is pending.
