# Configuration, scope, suspension and reinstatement

## Identify changes

A service configuration includes relevant model versions, retrieval, tool permissions, prompts where material, data interfaces, validation, dependencies, receiving staff, escalation and monitoring. A change in one component may alter the complete service even if the vendor name is unchanged. Record the versioned dependency graph and actual affected scopes.

## Impact review

For each material change, determine the evidence affected, clinical action scope, operational dependencies and legally required review. Compare ordinary updates that do not alter the intended function with changes requiring renewed validation. Do not assume every patch requires a full clinical trial; do not assume unchanged APIs guarantee unchanged behavior. Justify the level of reassessment with independent evidence and applicable requirements.

## Suspension

When a scope is suspended, make its state visible to appropriate services and prevent further unauthorized use through actual controls. Determine what work is pending, attempted, unknown or confirmed. Arrange appropriate clinical continuity. Do not blindly retry uncertain actions. Preserve evidence and investigate; communicate as appropriate.

## Reinstatement

The authority that is legally empowered to reinstate must review the exact corrected configuration, evidence, receiving service and recovery. Expiry or revocation is not reversed by editing a record or restoring a server. A new approved record may be necessary. Clinical decisions remain under established clinical authority.

## Research tests

Use synthetic configurations to study stale grants, partial revocation, expired evidence, new versions, wrong site, wrong action, missing review and dependency failure. The [scope audit](scope-audit/README.md) only evaluates current declared records at a cutoff. It cannot authenticate authority or guarantee enforcement at execution. An actual implementation must independently address atomic enforcement, cache invalidation, clock skew and concurrent changes.
