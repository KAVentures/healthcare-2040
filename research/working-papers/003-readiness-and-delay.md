# WP003 — Readiness-gated dynamic investment and the cost of delay

**Status:** AI-assisted working note, 30 November 2026. No clinical advice, empirical estimates or novelty claim. Builds on established implementation-aware economic evaluation and value-of-information concepts (E147).

## 1. Dynamic decision problem

At each period, a health system can invest in prerequisites, evaluate candidate interventions, implement already eligible tasks, or defer. Each decision consumes money, staff time and organizational capacity. Investments can create future options: an interoperability adapter, a local evaluation network or a shared workflow contract may not improve current throughput directly but can enable later interventions.

Represent a state by installed prerequisites, evidence state, resource capacities, remaining budget and time. A feasible action must satisfy prerequisite and local readiness conditions. Define a per-period value only after selecting the outcome and perspective; for the synthetic model it is the deterministic completion bound. The state transition is an assumption and must be empirically tested.

Do not optimize over clinically unauthorized actions. A favorable scenario does not make an intervention eligible. Evidence states may be uncertain; a model must not assume that paying for validation guarantees a successful safety result.

## 2. Why static rankings can fail

Let an infrastructure project P cost one unit and have no direct capacity gain. An intervention A costs one unit and has a positive gain only when P is already available. Let a standalone project B cost one unit and give a small immediate gain. With a two-period horizon and budget one per period, investing in P then A can produce a greater cumulative benefit than B followed by P if the later gain is sufficiently large. A rule ranking only immediate gains chooses B and cannot complete A by the horizon.

The mechanism is familiar from dynamic investment, option value and project scheduling. In healthcare, evaluate whether shared components are genuinely reusable and whether they lower later costs or time to safe adoption. If P is expensive, incompatible or unnecessary, its option value may be small or negative.

## 3. Conditional delay arithmetic

For a candidate already supported by appropriate evidence and authority, suppose expected incremental benefit is b_t units per period after implementation, compared with the best feasible alternative, and discount factor beta in (0,1]. Moving activation from period k to k+d loses

    sum_{t=k}^{k+d-1} beta^t * b_t

if all later costs and effects are otherwise unchanged. If earlier implementation adds cost, changes evidence, changes harm or affects future options, the expression is incomplete. Do not apply it to a hypothetical intervention as if benefit were established. Patient harm and access may have different measures and cannot always be reduced to a single monetary amount.

## 4. Value of information versus implementation

If true net value is uncertain, collecting information can prevent bad deployment and identify better options. A stylized decision model uses the expected value of a decision with better information minus the expected value of a decision under current information, less research costs and delay effects. The appropriate methods depend on design, adoption dynamics, uncertainty and opportunity costs. E147 reviews implementation-aware approaches.

Use independent research to resolve consequential uncertainty, and reduce duplicated evaluation when evidence is genuinely transferable. Do not treat all waiting as waste or all additional testing as beneficial. Compare actual delay reasons: missing clinical evidence, legal scope, unavailable receiving capacity, technical integration, procurement, budget or governance friction.

## 5. Finite-horizon computational model

The companion enumerator supports integer period activation, persistent capacity effects, explicit prerequisites, an externally specified earliest eligible period, annual budget, and a discount factor. The model treats readiness as an exogenous scenario, not an output of spending. Each action can be selected once. Prerequisites must be installed before the period in which a dependent project is selected. Evaluate cumulative capacity bounds; no safety, scheduling or clinical quality effects are inferred.

A robust strategy can compare alternative parameter scenarios and preserve a modular option to wait or switch. Actual adaptive decisions under uncertainty require a stochastic or other sequential decision formulation; the deterministic model is a starting point only.

## 6. Proposed evaluation

Compare settings with shared validated integration/evaluation infrastructure against otherwise comparable fragmented implementations. Measure time to decision, reuse, independent evidence quality, deployment outcome, actual costs, patient access, safety and equity. Account for baseline maturity and selection. Test whether faster validated adoption translates into patient benefit rather than merely higher software deployment counts. Publish failures and costs of infrastructure that did not pay off.
