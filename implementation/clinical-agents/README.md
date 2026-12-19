# Medical intelligence as a coordinated service

Proposed reference architecture for #3, #18 and #19, not an operational clinical system or authorization. The aim is to exploit advances in reasoning, multimodal assessment, tool use and verification without making a model the source of its own authority. Read [review 18](../../research/evidence-reviews/2026-clinical-agents.md).

A future healthcare system could provide a general reasoning service accessible from many authorized workflows. It should have the ability to seek information, recognize gaps, consider alternatives, and prepare useful actions. This does not require independent agents for every specialty or a single centralized patient database.

## Functional separation

| Component | Purpose | Evaluation |
|---|---|---|
| Context service | Verified identity, time, provenance and relevant observations | Missingness, conflicts and cross-patient isolation |
| Reasoning service | Candidate interpretation, questions, uncertainty and evidence | Material error, omission, appropriate information gathering |
| Verification service | Independent source and logic checks; alternative assessments | Conditional correction, induced error, common modes |
| Policy gateway | Determine permitted action and required authorization | Deny-by-default, actual authorization and version validity |
| Executor | Bounded authorized task with a verifiable postcondition | Actual state, duplication, timeout and recovery |
| Coordination service | Ownership, escalation and continuity | Response capacity, acknowledgment, complete pathway |
| Learning service | Monitor outcomes, report failures and propose updates | Independently reviewed improvement and regression |

These functions may use different software, models or people. A deterministic rule can outperform an LLM on a narrow integrity task. A more capable model may outperform a complicated ensemble on some reasoning tasks. Choose architecture by evidence and operational suitability, not the number of agents.

## Progression

2026–2028: build reusable sandbox, scope enforcement, representative evaluation, versioned source and action records, and bounded support. Study advanced agents offline while implementing validated uses.

2029–2032: consider integrated AI-first preparation and verified execution of defined tasks when prospective evidence, local scope and resources support it. Compare alternatives including less human duplication where justified.

2033–2036: evaluate composed clinical workflows, independent verification, handoffs and patient outcomes across services. Prevent permissions from expanding through composition.

2037–2040: expand proven configurations and retire inferior ones. The horizon is aspirational; evidence may permit much earlier progression or require restriction.

## Coordinated virtual teams and rapid model succession

Prepare for capability gains that arrive outside the four planning periods. When several agent functions become feasible simultaneously, compare composed teams with simpler architectures rather than assuming that coordination improves outcomes. Assign a named owner to each clinical obligation, enforce permissions independently of model output, bound resources and termination, check actual execution and reconcile incomplete work after failure. Measure correlated errors, latency, correction value and full-service costs.

Evaluate successor versions in isolation, record material changes and test the combined pathway before modifying live scope. No deployed agent may authorize itself, silently change policy or approve its own successor. See the [discontinuous-progress framework](../../blueprint/shared-foundation/ACCELERATED_AI_FUTURES.md) for release triggers and stress cases.

## Design modules

- [Reasoning and verification](REASONING_AND_VERIFICATION.md)
- [Action and postcondition contract](ACTION_CONTRACT.md)
- [Security and resilience](SECURITY_AND_RESILIENCE.md)
- [Evaluation laboratory](EVALUATION_LAB.md)
- [Deployment and learning](LEARNING_AND_RELEASE.md)
- [Architecture selection](ARCHITECTURE_SELECTION.md)

The [synthetic workflow contract](../../research/simulations/agent-contract/README.md) is a software research artifact. It is not an EHR integration, clinical decision tool or validated medical device.
