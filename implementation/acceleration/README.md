# Accelerating toward AI-native healthcare

Proposed strategy for #2–4 and #18. This is a readiness-driven programme rather than a forecast. See [review 05](../../research/evidence-reviews/2026-autonomy-and-acceleration.md).

## Thesis

The slowest part of the transition should not automatically be the organizational approval cycle. If AI capabilities, verification and integration improve rapidly, health systems should have reusable infrastructure enabling timely, independent assessment and appropriately faster adoption.

At the same time, no technology should inherit clinical authority just because a model generation has improved. Evidence must attach to the exact workflow, context and action.

## Five parallel workstreams

| Workstream | Build once or reuse | Update when |
|---|---|---|
| Evidence | Outcome definitions, task taxonomy, study protocols, local evaluation network | New evidence, model/task change or newly discovered harm |
| Data | Authorized interoperability, identity, terminology, provenance | Data/profile or access changes |
| Workflow | Persistent ownership, action contract, escalation, recovery | Process, receiving capacity or clinical requirements change |
| Assurance | Independent checks, monitoring, incident management, regression fixtures | New failures, drift or component change |
| Economics | Baseline costs, capacity, alternative interventions, benefits register | Material price, adoption or resource changes |

## Two-speed programme

**Infrastructure:** build stable, vendor-neutral components, workforce competencies, patient participation and shared evaluation. Do not wait for an ideal future model to do this.

**Capability adoption:** evaluate each material new model/system configuration against the appropriate intended-use test suite. Reuse valid unchanged evidence with documented rationale, repeat affected tests, and escalate the evaluation intensity when new clinical authority, population, or consequences are introduced. A model upgrade is not a routine procurement decision if it changes safety-relevant behavior.

## Conditional scenarios

- Fast: useful models and monitors improve rapidly, with independent prospective evidence supporting higher coverage and more actions. Scale validated tasks sooner; invest in receiving capacity and shared infrastructure.
- Uneven: technical reasoning and administration improve quickly, but certain high-consequence actions remain difficult. Permit heterogeneous autonomy levels; avoid tying the whole system to its hardest task.
- Slow: residual error, real-world integration or economic barriers remain substantial. Prioritize proven assistive work and conventional service improvements. Preserve modularity and re-evaluate.

Do not assign a probability to these scenarios without a documented forecasting protocol. Do not promise that AI is safe by a fixed year.

## Measure transition speed without incentivizing shortcuts

Track elapsed time from candidate discovery to offline evaluation, from offline evaluation to local prospective evidence, from evidence to decision, and from decision to validated scale. Record reason for delay: evidence, safety, law, procurement, integration, receiving capacity, training, financing, or other. Speed is meaningful only together with decision quality, safety, equity and actual benefit.

Assess the cost of delayed beneficial adoption against risks of premature adoption. A delay analysis should use plausible effect estimates, explicit uncertainty and opportunity costs, not assume a proposed intervention works. This makes safety an enabling engineering and clinical capability rather than a purely defensive process.

See [readiness gates](READINESS_GATES.md), [change control](CHANGE_CONTROL.md), [evaluation infrastructure](EVALUATION_NETWORK.md), [scenario protocol](../../research/protocols/capability-trajectory.md), and [assurance models](../../research/simulations/assurance/README.md).
