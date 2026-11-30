# Rapid reviewed upgrades

The aim is to benefit from improving models without making the health system repeat unrelated implementation work or accept uncontrolled changes. The FDA PCCP guidance (E288) is US device-specific prior art; this proposal is not itself a regulatory submission or authorization.

## Change packet

Record the current and proposed configuration, exact component differences, intended use, affected inputs and outputs, clinical consequences, dependencies, expected improvement and known uncertainty. Specify changes that remain within assessed scope and changes requiring new approval or evidence. Identify applicable legal processes and accountable reviewers.

## Evidence reuse

A fixed deterministic interface test may remain relevant when a reasoning model changes, but a change can alter the frequency, timing or type of calls to that interface. Reuse evidence only with documented dependency analysis and independent review. Prior successful performance does not automatically transfer to a new model version.

| Change | Candidate evidence to refresh |
|---|---|
| Model, prompt or decoding | Paired clinical quality, severity, abstention, latency, cost and new failures |
| Retrieval or source | Provenance, freshness, fidelity, missingness, conflicting evidence |
| Tool or integration | Permissions, identity, state, duplicates, actual completion and recovery |
| Verification | Conditional correction and introduced error, common failures, review load |
| Population or purpose | Applicability, meaningful outcomes, subgroup and regulatory scope |
| Receiving service | Actual capacity, timeliness, clinical authority and continuity |

## Release process

Use offline evaluation, independent appraisal, applicable authorization, appropriate prospective evaluation, versioned release, monitoring and rollback. Record reasons for rejection, scope changes and observed outcomes. Maintain validated alternative configurations. A model provider's silent update cannot be assumed equivalent; check exact deployment and contractual change notification. Reconcile uncertain actions after a restriction or rollback.

Measure time to an appropriate evidence-based decision, not simply time to production. Faster review that misses important errors is not progress. Conversely, repeated reviews of unchanged artifacts can consume resources needed for more important evidence.
