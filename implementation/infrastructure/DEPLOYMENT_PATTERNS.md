# Choosing local, regional or cloud intelligence

A decision framework, not a vendor recommendation. Different workloads may use different deployment models. The same model family may behave differently under quantization, tools, retrieval, latency constraints and local configurations; evaluate the exact deployed system.

| Pattern | Possible advantages | Trade-offs and validation |
|---|---|---|
| Approved hosted model | Fast access to capable models, managed infrastructure | Contract and legal scope, data handling, egress, model changes, network dependence, cost |
| Local inference | Control of compute and certain data flows, potential offline operation | Hardware, maintenance, model capacity, reliability, security updates, local skills and validation |
| Regional shared inference | Reuse infrastructure, evaluation and integration | Shared governance, allocation, failure concentration, access boundaries |
| Hybrid routing | Match task to appropriate model, cost, latency and privacy constraints | Complexity, routing safety, reproducibility, fallback and versions |
| Deterministic service | Predictable bounded operations, low cost in defined cases | Less flexible, rules may be outdated, still needs validation and maintenance |

## Evaluate the end-to-end service

Define task, consequence, required capabilities and data. Compare actual quality, clinically material failures, latency distribution, capacity under peak load, uptime, integration, monitoring, cost and legal obligations. Include humans and simpler software where suitable. Do not select solely on benchmark leaderboard, model size, vendor branding or advertised token price.

Calculate full cost: infrastructure or subscription, compute, retries, retrieval, validation, human review, security, downtime, upgrades, maintenance, exit and downstream work. Determine whether local operation requires reliable staffing and updates, and whether hosted operation can meet applicable contractual and data protection requirements. Test failover rather than assume it works.

## Preserve optionality

Use versioned adapters and explicit contracts where feasible. Avoid encoding workflow policy only in a provider-specific prompt. Separate authorization and approved actions from model implementation. Maintain comparable evaluation fixtures and a material-change register so a more capable system can be adopted quickly once independently evaluated.

## Resource-constrained settings

Prioritize local needs, offline and language accessibility, safe degradation, affordable maintenance and responsible local ownership. A smaller or offline model may be preferable for a well-defined task if it meets requirements. More powerful remote expertise may be appropriate where connectivity and lawful processing permit. Do not sacrifice necessary referral and treatment capacity for speculative digital spending.
