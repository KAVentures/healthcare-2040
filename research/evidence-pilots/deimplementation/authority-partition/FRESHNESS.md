# Expiry is a policy, not proof of correctness

The synthetic time-to-live (TTL) is the interval from initial snapshot capture to use, with acceptance only when age is strictly below the threshold. This choice is explicit; a real service must identify whether age is measured from source event time, verification time, receipt time or another authority-defined point. Resetting age at receipt can hide earlier delay.

Three invented thresholds (2, 5 and 10 units) are crossed with the same timing grid. They are not clinical deadlines. The analysis reports fresh acceptance/blocking and stale acceptance separately for TTL-only and remote-check-plus-TTL policies.

## Clock and timing assumptions

All clock values in the experiment share a deterministic integer timeline. Real systems may have clock skew, uncertainty, jumps, delayed processing and incompatible source timestamps. A real implementation needs independently validated time semantics and must account for uncertainty when a time-based rule matters. A signed timestamp or a successful remote check does not itself establish that an independently changing clinical fact is current at use.

## Decision boundaries

Do not select a TTL from the synthetic grid and deploy it. A clinical deadline must reflect actual indication, severity, context and locally approved workflow. A freshness policy needs its own review of false blocks, overdue review, access barriers, recovery capacity and actual clinical consequences. A shorter TTL that increases unresolved work may worsen service even when it reduces stale automatic effects.