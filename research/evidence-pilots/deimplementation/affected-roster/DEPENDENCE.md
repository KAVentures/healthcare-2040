# Conditional dependence sensitivity

Within the truly affected population the list-membership table is (both m, A-only a−m, B-only b−m, neither x). For positive cells, the cross-product odds ratio is m*x/((a−m)(b−m)). Treat a prespecified interval [L,U] as a hypothetical restriction on that table. The code uses closed cross-product inequalities L(a−m)(b−m) ≤ m*x ≤ U(a−m)(b−m), including degenerate tables without assigning a numerical odds ratio to zero-denominator cases.

For m>0 this yields integer lower ceil(Ld/m) and upper floor(Ud/m), where d=(a−m)(b−m), intersected with [0,M−u]. For m=0 the cross-product constraints may be incompatible or vacuous. The code retains this fact rather than dividing by zero. A small floating tolerance is used at boundaries; the provided small-table enumeration independently verifies the tested ranges.

The interval [1,1] imposes equality of cross products, not a statistical independence test or a confidence interval. A realized finite sample can depart from its generating independence model. An incompatible integer table under exact equality is not a statistical rejection of independence.

## Interpretation

Two-source independence and homogeneous capture are methodological assumptions, not observable conclusions from the two lists alone.[^hc-e603] Source dependence can distort capture-recapture estimates.[^hc-e604] In an outage, shared data feeds, staff, workflow and access barriers may produce overlapping missingness. The project does not estimate an odds ratio or claim any band is plausible for a specific service.

Report unconditional logical bounds first, all prespecified sensitivity bands, incompatible settings, and the rationale for any externally justified band. Never select a band because it yields an attractive recovery estimate. Do not interpret sensitivity intervals as confidence intervals or average over bands without an explicit model.

## References

[^hc-e603]: International Working Group for Disease Monitoring and Forecasting. Capture-recapture and multiple-record systems estimation I: History and theoretical development. Am J Epidemiol. 1995;142(10):1047–1058. https://pubmed.ncbi.nlm.nih.gov/7485050/ [E603](../../../../evidence/SOURCES.md#e603).
[^hc-e604]: Brenner H. Use and limitations of the capture-recapture method in disease monitoring with two dependent sources. Epidemiology. 1995;6(1):42–48. https://doi.org/10.1097/00001648-199501000-00009 ; https://pubmed.ncbi.nlm.nih.gov/7888444/ [E604](../../../../evidence/SOURCES.md#e604).
