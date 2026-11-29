# Capability upgrades and change control

A modular health AI system should be designed to absorb improvements without requiring an entire hospital to reinvent its integration. This proposed framework draws inspiration from established lifecycle management and predetermined change control practices (E099). It is not itself a legally approved PCCP.

## Version manifest

Record model identifier and release, deployment configuration, prompt/policy versions, retrieval sources and versions, tools, structured output contract, terminology mappings, identity and access policy, workflow integration, monitoring rules, human review process, and approved task/action envelope. Include cryptographic identifiers where available, dates and provider change notifications.

## Classify the proposed change

| Change | Questions |
|---|---|
| Cosmetic interface | Can users misunderstand action status, urgency or responsibility? Is accessibility affected? |
| Model or reasoning configuration | Does reliability, latency, confidence, tool use or error severity change? |
| Retrieval update | Does source quality, coverage, freshness, citation or access scope change? |
| Monitor update | Which error classes are affected? Does common-mode failure or false-alarm burden change? |
| Data mapping | Could units, codes, identity, timing or missing information change meaning? |
| Workflow/authorization | Does the action, patient group, autonomy, consequence or legal scope change? |
| Infrastructure/provider | Are data handling, availability, cost, recovery or contract conditions different? |

Materiality depends on consequence and evidence; a model change is not automatically small. Review the applicable regulatory and institutional requirements. Do not treat this table as a legal classification.

## Regression and delta evaluation

Preserve a fixed regression set to detect deterioration and a refreshed holdout to reduce benchmark saturation/contamination. Include realistic error classes and affected subgroups. Compare against currently approved configuration, not just historical baseline. Measure whole workflow changes, not isolated model accuracy. Where clinically material, add prospective local evidence and independent review. Retain unfavorable results.

## Rollout, rollback and continuity

Keep deployment versions identifiable, control access, test compatibility, maintain fallback and explicit transition conditions. Record deviations and monitor early rollout with an appropriate scope. An old version is not always a safe fallback if data schemas or workflows changed; validate rollback compatibility and reconciliation. Stop when critical assumptions fail.

## Review and documentation

List unchanged evidence reused, changed assumptions, affected tests, new findings, uncertainty, local approval, implementation dates, and next review. Explain whether and why a narrower delta assessment is sufficient. Do not bypass tests merely to keep pace with frontier releases. Speed comes from reusable methods and infrastructure.
