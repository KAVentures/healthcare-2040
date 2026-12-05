# Reproduce the completed study

From this directory with Node.js ES module support:

    node model.mjs reference
    node model.mjs 1
    node model.mjs 3
    node model.mjs 7
    node model.mjs 14
    node aggregate.mjs

Reference mode computes the table and prints its counters, examples and the separate counterexample. Compare the table fields with reference.json and the counterexample with counterexample.json. The per-delay commands read the four committed staged-hospital-investment CSVs at source version 0a7f8b5f3a29fc9b11093fe79795e2d7ceb308f4, compute the sensitivity analysis and write the respective summaries. The aggregate command recomputes counts from these summaries. No dependencies or network. The calculation functions were executed directly in the authoring runtime, and the aggregate was recomputed from committed JSON. The Node filesystem wrappers have not been independently executed.

The mode order is nominal, clairvoyant, online, static; the cap order is 1,2,3,5. A gap counts strict ordered comparisons including infeasibility, while maximum numeric gap includes finite objectives only. JSON represents any nonfinite example values as null; aggregate counters distinguish infeasibility explicitly. The retained maximum finite-gap examples do not represent the infeasible cases as zero-regret. By-family arrays follow disruption families 0–3. Cache counts encompass comparator requests as well as adaptive requests; direct edge counts cover only distinct audited adaptive unrestricted witnesses. Repeated resource checks are not reported as extra scenario edges.

The inherited E630 and E632 references supply methodological context. No new empirical literature or actual scheduling parameter was imported. No systematic review, independent source appraisal, clinical validation or economic estimate is claimed.
