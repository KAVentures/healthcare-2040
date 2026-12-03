# Multi-resource integer allocation

Define fixed eligible strata h with sizes N_h and protected minimum n_h. Select n_h independently and uniformly without replacement within each stratum only after freezing a feasible plan. The prior design variance uses the preceding package's formula, sum of W_h² N_h/(N_h−1) p_h(1−p_h)(1/n_h−1/N_h), with singleton contribution zero. This requires accurate determinate binary reference outcomes. Box-constrained optimum allocation is methodological context.[^hc-e569]

For each resource j and scenario t, define gross availability G_jt, mandatory ordinary service O_jt and recovery reserve R_jt. Residual capacity C_jt=G_jt−O_jt−R_jt can be negative. An audit needs U_jt(n)=sum_h n_h ceil(c_hj m_jt), where integer c_hj is a base cost and m_jt≥1 is a fictional cost multiplier. Feasibility requires U_jt≤C_jt for every resource. A negative residual is a baseline service shortfall, not an available zero capacity.

The nominal plan minimizes prior variance among allocations feasible under the first scenario. The robust plan minimizes the same objective over the intersection of all declared training scenarios. The pooled relaxation instead sums the three residual capacities and demands; it is deliberately not a deployable plan because distinct resources cannot be exchanged by arithmetic. It is included to expose the failure of fungibility. All plans maintain the same protected minima. If no feasible minimum exists the result is infeasible.

Enumerate every integer vector between minima and full roster sizes; keep the lowest objective within numerical tolerance, deterministic ties by enumeration order. The exact guarantee is only for small finite problems and specified scenarios; it does not extend to an unmodeled uncertainty set or uncertain clinical outcomes. Robust optimization's trade-off between conservatism and nominal efficiency is methodological inspiration, not a reproduction of Bertsimas–Sim's uncertainty budget.[^hc-e571]

The feasible sets are nested: robust subset of nominal subset of pooled. Consequently the minimum prior variance is weakly higher when constraints are tightened (when feasible). The audit checks this property. Real audit workforce resources, case costs, reference accessibility and staffing constraints require independent assessment; the objective does not measure clinical safety.

## References

[^hc-e569]: Wesołowski J, Wieczorkowski R, Wójciak W. Recursive Neyman algorithm for optimum sample allocation under box constraints on sample sizes in strata. Survey Methodology. 2024;50(2):487–511. https://www150.statcan.gc.ca/n1/pub/12-001-x/2024002/article/00003-eng.htm [E569](../../../../evidence/SOURCES.md#e569).

[^hc-e571]: Bertsimas D, Sim M. The Price of Robustness. Operations Research. 2004;52(1):35–53. https://doi.org/10.1287/opre.1030.0065 [E571](../../../../evidence/SOURCES.md#e571).
