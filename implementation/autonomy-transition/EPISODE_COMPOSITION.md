# Composing delegated tasks into reliable care episodes

A successful task does not imply a successful clinical trajectory. Information can be correct in one component but misapplied by another, or a handoff can fail after a correct recommendation.

## Composition contract

For every step define input context, allowed action, dependencies, verification, required authority, accountable owner, output and completion, and exceptions. Record the version and actual execution state. An accepted downstream request is not clinical completion.

At the episode level, examine incompatible decisions, outdated context after new observations, repeated calls, stale permissions, unresolved escalations, correlated errors, and errors introduced by verification. Different independently evaluated components may still share a common failure source.

## Evidence design

Evaluate realistic sequential episodes with staged information and appropriate reference standards. Measure completion and clinical outcomes, cumulative harms, review load, resource use, delay, access, recovery and subgroup effects. Distinguish natural prevalence and deliberately constructed stress cases. Where prospective evaluation is appropriate, obtain independent review and local authorization.

Use union bounds and dependence sensitivity from the existing assurance work to reason about illustrative risk, not to manufacture clinical safety probabilities. Report exposure and consequences; a small action-level error rate may still be important in long workflows. Do not multiply marginal accuracies as if they were independent without evidence.

## Operational continuity

Limit the permitted action envelope and prevent the model from expanding its own permissions. Ensure acknowledgment, timeouts, version guards, duplicate prevention, escalation ownership and safe reconciliation. Test receiving capacity under peak demand and service outage. Keep patient choice and access to appropriate human help. Clinical action authorization remains separate from technical success.
