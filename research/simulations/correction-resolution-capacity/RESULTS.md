# Constructed results

These are exact counts of enumerated configurations under the specified model; not empirical frequencies, uncertainty intervals, clinical outcomes or policy recommendations.

- 1800 configurations; 54000 period rows.
- 600 matched scheduling comparisons with identical demand, capacity, scope, outage and delay. Earliest due time improves the timely count over arrival order in 171 comparisons and worsens it in 189. Largest weight improves the timely weight over arrival order in 395 comparisons and worsens it in 76. Equality accounts for the remaining cases. Weighted and unweighted objectives are different; neither is a clinical benefit metric.
- In the burst/asymmetric/outage example, local-only arrival order completes 17 of 28 obligations within their synthetic windows; reciprocal zero-delay alternative completes 24 of 28. Total completions are 28 and 28, respectively. Total conditional wait is 146 versus 69 ticks. The only changed configuration factor is stipulated scope.

All modeled obligations resolve by the end of the 30-tick horizon; the main contrast is timing, not persistent end-of-horizon backlog. A longer disruption or sustained demand can alter this; these results do not establish resilience under those conditions. The grid intentionally includes equivalent local-only delay cells. Do not treat rows as independent trials or calculate confidence intervals from their counts. No actual clinical benefit is inferred.
