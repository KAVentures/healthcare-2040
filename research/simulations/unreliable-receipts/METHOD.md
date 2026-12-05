# Finite verification under transient and persistent observation faults

## Domain and objective

Three abstract digital effects are represented by bits of actual mask X, with values 0–7. A nonempty support S of actual masks represents uncertainty at the verification boundary. For any nonempty required mask R, define g(X)=1 if every required bit is present, and 0 otherwise. A digital completion classification is safe exactly when g has a constant value over the actual states still compatible with the observed history. It is not necessary to identify every nonrequired bit. The model classifies a fixed digital state; it does not prescribe clinical closure, retry or treatment.

For every nonempty subset of the eight possible masks (255 supports), every required mask (7), and budgets B=0–6, compare six architectures. Costs are fictional units: ordinary bit queries cost 1, an independently truthful bit query costs 2. There is no probability distribution, changing actual state, resource contention, clinical deadline or patient-level outcome. An unclassifiable state is unresolved rather than assigned a guessed label. No negative classification means that a specific clinical action should be repeated.

## Observation relations

| Mode | Ordinary source | Additional source |
|---|---|---|
| Exact | Every selected bit read truthfully | None |
| Erasure | At most one query can return a distinguished erasure; otherwise truthful | None |
| Flip | At most one query can return a flipped bit; otherwise truthful | None |
| Persistent | Unknown fixed mask F in {0,1,2,4}; every read reports the corresponding bit of X XOR F | None |
| DualSource | Same persistent ordinary source | Truthful independent bit read, cost 2 |
| TrustedOnly | Not used | Truthful independent bit read, cost 2 |

The transient erasure or flip budget is hidden in the latent state and is consumed only if the corresponding fault occurs. Erasure has an observable distinct label, whereas a flipped bit is indistinguishable from an ordinary reading. In the persistent mode the fault is fixed across all ordinary queries, including repeated queries. The independent source is assumed exact and unaffected by the modeled persistent source error; this is a strong stipulated capability, not a guarantee of real-world independence. The cheap source can have a stable error even when it reports the same value repeatedly.

Initial supports enumerate all allowed fault states for the architecture. A latent state is the actual mask plus its remaining transient budget or its fixed fault mask index. The controller sees only observation labels, not the latent state. The earlier workflow or receipt that generated S is not simulated; any possible receipt-compatible actual masks must be supplied by an independently justified external model.

## Exact policy recursion

For a compatible latent set K and remaining budget b, return a classification if g is constant over its actual projections. Otherwise enumerate permitted queries with cost at most b. A query induces a nonempty successor latent set for each possible observation label, using the exact observation relation and budget update. The query wins if every observation branch has a winning continuation with remaining budget b minus its cost. A mixed belief wins if some query wins. Budget decreases strictly along each action; induction proves exactness for deterministic adaptive policies within the declared finite model. Every selected query depends on observations, not the true hidden state.

The bitset solver caches each latent-set and budget pair for a fixed required mask and architecture. All successful policies are replayed through every observation branch, checking query availability, budget, successor beliefs and classification constancy. The separate explicit-tuple reference enumerates fault transitions and observations directly on a selected subgrid. It shares the declared observation semantics and is not independent scientific replication.

## Theorem 1: persistent-source indistinguishability

Let H0={x XOR f: x in S, g(x)=0, f in the fixed fault support} and H1 the analogous set for g(x)=1. Using only ordinary reads, guaranteed classification with any finite budget is possible exactly when H0 and H1 are disjoint.

Necessity: if the sets overlap, choose a pair of different goal classes with identical complete corrupted vector. Every possible ordinary query returns the same bit in both latent histories. By induction on adaptive decisions, the observation transcript and selected queries coincide in both histories. Any eventual binary answer is wrong in one history. Repetition and adaptivity do not resolve this indistinguishability.

Sufficiency: query each of the three ordinary bits once. The complete corrupted vector lies in exactly one of the two signature sets, so its goal class is determined. A budget of three suffices whenever the sets are disjoint; no finite ordinary-read budget suffices when they overlap. If S already has constant g, no query is needed. The algorithm checks this equivalence for every target/support pair at budgets 3–6.

An independently truthful source breaks this particular observational equivalence, but a real second system may copy the first source, share linkage errors or depend on the same clinical documentation. The model does not establish that any actual source is trustworthy. Diagnosability research supplies conceptual background rather than validation of this static theorem.[^e649]

## Theorem 2: one detectable erasure

Let d be the minimum worst-case number of truthful ordinary bit queries needed to classify a mixed initial support. Under the declared one-erasure support, the minimum worst-case query budget is d+1. If g is already constant, both budgets are zero.

Upper bound: execute a truthful winning tree; if a query is erased, repeat that query once. At most one erasure occurs, so the repeat is truthful and the additional cost is at most one. Lower bound: an adversary erases the first query of any policy on a mixed support. That label provides no information about X, consumes one query, and leaves the entire original support with all later readings truthful. At least d further queries are necessary in the worst case. The code checks the shifted feasibility relation in every target/support/budget context.

The result depends on a detectable, state-independent erasure, one allowed occurrence and equal query cost. It does not apply to an undetected flip, informative missingness, repeated loss or persistent source error.

## Comparator relations and limits

A truthful unit-cost source can simulate erasure/flip policies by using truthful branches; it can also reproduce mixed-source policies by spending at most their cost and following truthful-source branches. DualSource contains both Persistent and TrustedOnly by allowing either type of query. For each architecture, success at a lower budget implies success at a higher budget. These statements compare idealized capabilities and do not rank actual clinical systems.

Persistent error and one transient flip are not equivalent uncertainty mechanisms. A single hidden fixed bit error can remain indefinitely; a transient error budget may eventually be exhausted. The observed dual-source equality with trusted-only in the finite cost-2 grid is a negative result, not a theorem that cheap corroboration never helps. The model omits false report generation, dynamic migration, partially applied clinical actions, actual observation costs, correlated errors in the purportedly independent source, uncertain authority and real patient outcomes.

## References

[^e649]: Sampath M, Sengupta R, Lafortune S, Sinnamohideen K, Teneketzis D. Diagnosability of discrete-event systems. IEEE Transactions on Automatic Control. 1995;40(9):1555–1575. https://doi.org/10.1109/9.412626. [Canonical E649](../../../evidence/SOURCES.md#e649). Institutional abstract and publisher-indexed metadata checked 2026-12-05; direct IEEE page blocked; no full-text appraisal.
[^e650]: Dalal AK, Pesterev BM, Eibensteiner K, Newmark LP, Samal L, Rothschild JM. Linking acknowledgement to action: closing the loop on non-urgent, clinically significant test results in the electronic health record. J Am Med Inform Assoc. 2015;22(4):905–908. https://doi.org/10.1093/jamia/ocv007. [Canonical E650](../../../evidence/SOURCES.md#e650). PubMed record and abstract checked 2026-12-05; historical single-network study, no full-text appraisal or AI-effect estimate.
[^e651]: Centers for Disease Control and Prevention. Core Elements of Hospital Diagnostic Excellence (DxEx). https://www.cdc.gov/patient-safety/hcp/hospital-dx-excellence/. [Canonical E651](../../../evidence/SOURCES.md#e651). Official Patient, Family, and Caregiver Engagement; Actions B; and Measurement C sections checked 2026-12-05. US guidance, not a local legal standard.
[^e648]: Chatterjee K, Doyen L, Henzinger TA, Raskin JF. Algorithms for Omega-Regular Games with Imperfect Information. Logical Methods in Computer Science. 2007;3(3):4. https://doi.org/10.2168/LMCS-3(3:4)2007. [Canonical E648](../../../evidence/SOURCES.md#e648). Previously source-checked abstract-level methodological context.

Independent critical appraisal remains pending. The references motivate technical distinctions and clinical evaluation questions; they do not supply the parameters or validate the conclusions as clinical outcomes.
