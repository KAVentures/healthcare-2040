# WP015 — Selective delegation, exception capacity and all-case outcomes

30 November 2026. AI-assisted methodological note; elementary probability and capacity accounting, not mathematical novelty or a clinical allocation rule.

## 1. Model

Let N>0 eligible episodes in a fixed period be partitioned into accepted fraction a and deferred fraction 1−a. Let accepted episodes have conditional probability p of a prespecified unfavorable endpoint. Let H available equal response slots serve at most M=min(H,N(1−a)) deferred episodes. Define conditional unfavorable probabilities q among served deferred and u among unserved deferred. Assume these branch probabilities are supplied and fixed for the candidate. Every episode has one outcome opportunity.

The all-case expected unfavorable rate is

    R = a p + (M/N) q + (1−a−M/N) u.

This follows from partitioning the cohort; no independence assumption is needed. The counts may be fractional as expectations. A service that does not reach someone is not automatically harmful; u must be measured, including alternative care. In a real study selection changes the composition of each branch, so p,q,u need not stay fixed.

## 2. Saturation

Put h=H/N. If 1−a<=h, all deferred episodes are served and R=a p+(1−a)q. If 1−a>h, R=a p+h q+(1−a−h)u.

For fixed p,q,u,a, increasing h by delta while the response branch remains saturated changes R by delta(q−u). If q<u, response expansion reduces the unfavorable rate; if q>u, it increases it under the assumed conditional model. This is accounting, not a causal estimate of clinical response.

If response is saturated and the conditional rates were unchanged as a changes, dR/da=p−u. With full response, dR/da=p−q. However real selective policies change accepted and deferred case mix, and can change response workload. These derivatives are conditional examples, not prescriptions for acceptance or staffing.

## 3. A conditional capacity requirement

For a fixed candidate with q<u and nonzero deferred population, the minimum normalized served share required to satisfy an abstract all-case target R<=r is

    m_required = max(0, [a p+(1−a)u−r]/[u−q]).

A feasible response share must satisfy m_required<=1−a and m_required<=h. Proof: rewrite the risk as a p+(1−a)u−m(u−q) and rearrange. If q=u, response capacity does not change this endpoint under the assumptions. If q>u, increased response worsens the modeled endpoint, and the inequality reverses; the prototype refuses to calculate a minimum for that case.

The target is invented for methodological exploration. It is not an acceptable clinical error or harm threshold. Separate severe events, clinical eligibility and actual response must be established independently.

## 4. Counterexample

Take N=10,000. Candidate A accepts 80%, p=.02, q=.04 and u=.15. With H=2,000, R=.024. Candidate B accepts 50%, p=.01, q=.04 and u=.15. With the same H, R=.058. The accepted branch improved while the all-case rate worsened because the receiving service saturated. If H increases to 5,000, R=.025. Even complete response does not imply B is superior on this invented endpoint.

These values are synthetic and not estimates of clinical risks. No inference about a real patient's eligibility or priority follows.

## 5. Empirical study

Prespecify candidate and comparator; assess natural errors, complete cohort outcomes, patient preferences, actual service capacity and timeliness, subgroup effects and severity. Evaluate referral workload and alternative care. Do not select thresholds on the confirmatory test set. Preserve adverse results and nonadoption. Use a clinically justified decision criterion and independently assessed uncertainty. The mathematical identity cannot establish causality or clinical acceptability.
