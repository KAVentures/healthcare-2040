# Executed deterministic results

## Registered-look confidence sets

The calculation enumerates N=4 through 24, three risk denominators (20, 40, 120), and every true cohort adverse count K=0..N. Look sizes are the distinct sorted values floor(N/4), floor(N/2), floor(3N/4), N-1. Thus the main grid contains only registered pre-census looks. The independent small-path reference enumerates full binary sequences for N<=9.

| Check | Count |
|---|---:|
| Registered designs | 63 |
| Design/true-total pairs | 945 |
| Calibrated-rule comparisons | 2,835 |
| Repeated nominal rule exceeds its allocated risk | 32 |
| Bonferroni rule exceeds allocated risk | 0 |
| Exact cumulative spending exceeds allocated risk | 0 |
| Bounded observation comparisons (two valid rules, four budget combinations) | 7,560 |
| Robust rules exceed allocated risk | 0 |
| Strict robust reduction in worst-case exclusion compared with error-free rule | 1,543 |
| Direct full-path reference comparisons | 405 |
| Exact spending accepts fewer counts at a candidate/look than Bonferroni | 270 |
| Equal acceptance sizes | 3,495 |
| Exact spending accepts more counts | 0 |

The observation comparisons use maximum missing/recorded-error pairs (0,0),(1,0),(1,1),(2,2), independently at each look. For each supported prefix count the algorithm enumerates obtainable recorded triples and checks compatible-count containment. These are synthetic mathematical contexts, not clinical populations or measured error rates.

For a risk allowance of 5%, the largest repeated nominal exclusion probability in the full grid is 14006/184756 = 7.5808%, at N=20,K=10, looks 5,10,15,19. The largest Bonferroni and exact-spending exclusion probabilities in the grid are respectively 1.9588% and 3.1263%; the respective designs are in summary.json. Smaller realized exclusion probabilities may indicate conservatism, not better clinical performance. The grid does not establish global optimality.

### Worked transcript

Fictional N=24, alpha=1/40, looks 6,12,18,24. Recorded positive, unknown and error-cap counts are (0,1,0), (1,1,1), (2,1,1), (3,0,1). The running sets happen to be contiguous in this example.

| Prefix | Compatible sample count | Exact spending retained totals | Bonferroni retained totals |
|---:|---|---|---|
| 6 | 0–1 | 0–16 | 0–16 |
| 12 | 0–3 | 0–12 | 0–13 |
| 18 | 1–4 | 1–9 | 1–9 |
| 24 | 2–4 | 2–4 | 2–4 |

At census, no sampling uncertainty remains in the current-look count support, but the final uncertainty about actual labels remains. The running set is the intersection with earlier confidence sets. The example is not a proposed clinical sample size or adverse-outcome threshold.

## Version pooling

For complete cohort counts with both version sizes 1..20 and thresholds 5%,10%,20%,30%,50%, inclusive at the upper gate:

| Check | Count |
|---|---:|
| Old/new cohort pairs | 52,900 |
| Threshold contexts | 264,500 |
| Pool meets threshold | 47,745 |
| New version meets threshold | 69,230 |
| Pool meets threshold while new version exceeds it | 11,744 |
| Pool exceeds threshold while new version meets it | 33,229 |
| Equal-rate agreement checks | 6,400 |
| Weighted-average consistency assertions | 529,000 |

The artificial enumeration gives equal counting weight to cohort/count pairs, not probabilities. No empirical prevalence, clinical accuracy or version effect follows.

Worked example: a previous version has 10 adverse outcomes among 1,000 obligations (1%); a new version has 20 among 100 (20%). The combined rate is 30/1,100 (2.73%). An invented 5% descriptive upper gate is met by the pool but not by the new version. All outcomes are fully observed. This is an arithmetic counterexample to evidence transfer through pooling, not a real healthcare incident.

## Statistical risk ledger

For an illustrative total noncoverage budget A=0.05, the telescoping schedule allocates 0.025 to stream 1, 0.008333... to stream 2 and 0.004166... to stream 3. After 12 streams the total allocated risk is 0.0461538..., leaving 0.00384615.... These are mathematical noncoverage allowances, not clinical harm tolerances. The allocation does not include other endpoints, cap failures or operational risks unless they are explicitly accounted for.

No empirical observations or clinical deployment authorization are presented.
