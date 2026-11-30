# Synthetic affordability and access results

All quantities and prices are invented. Monetary units are abstract, not SEK or dollars. All scenarios have 10,000 eligible service opportunities. Proportional human completion is a bookkeeping convention and not a clinical allocation rule.

| Scenario | Completed | Group A completion | Group B completion | Total service cost | Direct charges | Outside funding |
|---|---:|---:|---:|---:|---:|---:|
| ordinary_capacity | 6,000 | 60.0% | 60.0% | 820,000 | 60,000 | 760,000 |
| low_cost_unequal_access | 10,000 | 100.0% | 100.0% | 907,600 | 56,800 | 850,800 |
| supported_access | 10,000 | 100.0% | 100.0% | 901,800 | 0 | 901,800 |
| supported_with_capacity | 10,000 | 100.0% | 100.0% | 1,001,800 | 0 | 1,001,800 |
| high_review_cost | 10,000 | 100.0% | 100.0% | 1,107,000 | 0 | 1,107,000 |
| ordinary_expansion | 10,000 | 100.0% | 100.0% | 1,350,000 | 0 | 1,350,000 |

The supported-access scenario assumes more effective reach and eliminates the modeled direct fees. It does not derive these utilization changes from fees. The ordinary expansion is a conventional comparator with more human capacity and an assumed availability cost. Additional capacity can cost money even when not fully used. The high-review case holds completion assumptions fixed and increases digital per-start costs; it is not evidence that review can be reduced safely.

The 81-row sensitivity grid varies group B uptake and digital completion, human slots, availability cost and per-start cost. 42 rows reach complete service under the assumptions. This is not a probability of success. Reproduce the CSV with:

    python research/simulations/abundant-access/sensitivity.py

The model does not assess health outcomes, actual affordability of households, patient choice, clinical prioritization, disease severity, or causal effects. No conclusions about real healthcare savings, entitlements or acceptable risk follow. JavaScript calculations performed during preparation; Python execution pending.
