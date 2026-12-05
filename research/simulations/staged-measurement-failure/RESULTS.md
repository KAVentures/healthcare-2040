# Executed results and reproduction

All listed checks passed in the JavaScript authoring runtime. The calculation functions were executed directly; the Node filesystem wrapper and repository CI were not independently executed.

| Quantity | Count |
|---|---:|
| Recomputed pathway simulations | 31,104 |
| Simulated daily periods | 870,912 |
| Inherited conservation/nonnegativity/bed-limit checks | 11,321,856 |
| Matched design combinations | 576 |
| Exact policy optimizations | 4,032 |
| Candidate branch evaluations | 1,165,888 |
| Candidate scenario-edge visits (including early rejection) | 16,069,274 |
| Candidate branches rejected by gate | 271,200 |
| Direct selected scenario-edge checks | 267,264 |
| Objective relation checks | 7,488 |
| Channel inclusion checks | 160 |
| Full-vector brute force comparisons | 48 |
| Complete policy vectors enumerated | 34,992 |

The pathway simulations recompute the predecessor bank; they do not represent new independent scenarios or experiments. Counts of arithmetic checks do not measure clinical certainty. The full-vector comparisons use budget 2, zero measurement fee, zero tolerance and no prefix gate, across four delays, two weight settings and six channels. Larger policy vectors are solved by the proved threshold algorithm rather than exhaustively enumerated.

## Primary regret comparisons

Each row is over 576 common design settings.

| Channel | Better / tied / worse than paid blind | Better / tied / worse than unpaid blind |
|---|---|---|
| Perfect | 196 / 380 / 0 | 136 / 184 / 256 |
| Selective erasure | 0 / 576 / 0 | 0 / 288 / 288 |
| Selective error | 0 / 576 / 0 | 0 / 288 / 288 |
| Universal erasure | 0 / 576 / 0 | 0 / 288 / 288 |
| Universal error | 0 / 576 / 0 | 0 / 288 / 288 |

Largest equal-cost information advantage: 4,337 proxy units, under perfect observation. Worked setting: delay 1, budget 7, tolerance 0, prefix gate disabled, terminal/boarding weights 5/3, fee 0. Unpaid and paid blind regret 4,971; measured regret 634. The early mask is 2 and final masks for codes 0–3 are 26, 26, 22, 26. This is an extreme selected case, not a typical effect.

Maximum measured regret disadvantage against unpaid blind was 5,427 proxy units for each channel (including perfect). The selective channels' absence of primary advantage is specific to the stipulated bank; a different subset of possible missing signals could preserve information value. Universal-channel equality is an analytic consequence of the common fallback branch.

## Reproduce

From this directory execute `node model.mjs` using an available Node.js runtime. It writes summary.json and policy-results.csv in place. Compare regenerated outputs with the tracked files. The CSV has 2,880 data rows: 576 design combinations × five nonblind channels. The comparison columns share the unpaid full-budget scenario oracle within each design. Signal-final masks are pipe-delimited inside a CSV field. Mask bits 0–4 are AI assessment, conventional redesign, beds, community capacity and discharge coordination respectively; mask 0 makes no investment. Signal code 4 means missing data. Refer to the predecessor for pathway and loss definitions.

No stochastic uncertainty estimates, empirical causal effects, clinical utility, real monetary units, or policy approval are derived. Scenario repetitions are not independent samples. Independent scientific review, local calibration and deployment evaluation are outstanding.
