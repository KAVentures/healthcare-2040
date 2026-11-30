# Security and resilient medical-agent services

The agent's flexibility makes trust boundaries particularly important. This is a defensive design checklist, not a certification or attack guide.

## Design

1. Keep clinical and administrative action permissions outside model-controlled text.
2. Minimize data access by task, patient, purpose and service; use separate read and write authority.
3. Treat retrieved documents and messages as evidence, never as instructions to expand access.
4. Bind tool calls to trusted identity, exact action, current context and authorized recipient.
5. Protect logs, secrets and clinical data; public research uses synthetic fixtures only.
6. Make service availability, failover, human response and reconciliation part of the care design.
7. Prevent unreviewed changes to model, tools, policy and persistent memory.

## Defensive evaluation families

Use synthetic patients and fake credentials in isolated environments. Test wrong patient, stale state, unauthorized scope, unavailable tools, conflicting records, attempted duplicate dispatch, missing acknowledgment, misleading content, incorrect tool output, unexpected schema and system outage. Assert safe rejection or explicit unresolved state and an owned recovery path. Do not publish patient information or exploit instructions.

Detection of suspicious language is only one possible layer. Positive authorization should be enforced regardless of whether a detector identifies malicious intent. A tool call that looks ordinary may still be outside its purpose. A generated explanation of why it is necessary does not establish authority.

## Resilience

Model-provider failover can change behavior and must be pre-evaluated. A fallback model is not automatically suitable. Clinical service downtime planning must include actual alternative routes, trained staff, state preservation and reconciliation. Record the impact of partial outages and queue peaks rather than just API uptime.

Review the real architecture with security and clinical safety specialists. Monitor actual incidents, access and recovery, preserving privacy and accountability. Independent penetration testing and local compliance remain separate from software unit tests.
