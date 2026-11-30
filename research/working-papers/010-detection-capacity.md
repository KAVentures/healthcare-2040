# WP010 — Detection, prevalence and the capacity ceiling

AI-assisted unreviewed working note, 30 November 2026. Elementary probability and fluid capacity accounting; no novelty claim or clinical threshold. This paper isolates one mechanism, not a screening recommendation.

## 1. Expected positive tests

Let N eligible people be offered a defined service, a the uptake fraction, p the prevalence of a reference-defined target among participants, s sensitivity and c specificity. Assume one gradable test per participant and valid reference classification. Expected true positives T=N a p s and false positives F=N a(1-p)(1-c). Expected positive tests R=T+F.

Positive predictive value, conditional on R>0, equals T/R. Increasing uptake scales both T and F under fixed participant prevalence and test properties. Actual participation can change prevalence and performance; those are empirical questions.

## 2. Confirmation as a resource

Assume one equal-cost confirmation slot is required for every positive result, and K slots are available to this service in the period. If K>=R, all expected positive work can be served in this fluid model. If K<R, it cannot. Assume, purely for a mathematical comparison, confirmation is allocated proportionally across true and false positive cases, without clinical priority or additional information. Then fraction served is q=min(1,K/R) and confirmed true positives are Tq.

This proportional allocation is not a proposed clinical priority rule. True target status is ordinarily unknown before confirmation, care requires clinical prioritization, and actual cases have heterogeneous needs and costs.

## 3. Saturation result

Under K<R and fixed p,s,c, positive expected true and false counts are both proportional to N a. Substituting gives

    T q = K T/R = K [p s / (p s + (1-p)(1-c))].

Thus increasing uptake does not increase expected confirmed true positives once fixed confirmation capacity is saturated, under proportional allocation and unchanged participant mix. Unresolved positives increase. This is a stylized upper-service mechanism, not a causal result in actual screening.

Improving specificity while holding sensitivity fixed decreases false positives and increases the fraction of available confirmation devoted to true positives in the saturated proportional model. It does not establish that an operating point with such a change exists. Changing sensitivity can also change the burden and clinical consequences of missed cases. Real evaluation must use meaningful harms and outcomes.

## 4. Without proportional allocation

If H=min(K,R) positive cases are served, the number of true positives served U lies between max(0,H-F) and min(T,H) in the fluid accounting model. Both endpoints are attainable by different allocations of cases with known reference types. These are mathematical bounds, not evidence that the actual service can identify or prioritize true cases.

## 5. Example

Take N=100,000, a=.5, p=.01, s=.9 and c=.95. Expected T=450, F=2,475 and R=2,925. With K=2,000, expected proportional confirmations of true positives are approximately 307.7. Doubling uptake doubles R to 5,850 and T to 900 but yields the same proportional confirmed true positives under fixed K. If specificity instead rises to .99 while all else is fixed at doubled uptake, R=1,890 and all positive cases can be served under the simplified capacity bound.

Every number is invented. A confirmed true positive is not necessarily a clinically consequential disease, a benefit, or an appropriate treatment. Additional capacity may be needed for normal results, symptoms, ungradable tests, repeat workups and treatment. No estimate of overdiagnosis or clinical harm follows.

## 6. Research

Test real changes in uptake, case mix, operating characteristics, confirmatory capacity, wait, clinical priority, appropriate treatment, patient outcomes and harms. Compare conventional access improvements and AI-enabled designs. Evaluate overdiagnosis and lead-time bias with suitable disease-specific methods. The companion simulation is for research education, not individual patient or service allocation.
