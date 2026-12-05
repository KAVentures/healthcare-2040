# Static reservation and execution-time validity

## Declared problem

There are three fictional service obligations, each with a unique bit in a three-bit mask. Obligation i has nonnegative integer demand d_i in two distinct resource dimensions, a positive artificial weight w_i and an indicator of whether its abstract authorization expires before execution. Background demand b is fixed before the decision. For selected mask M, total demand is D(M)=b+Σ_{i∈M}d_i and score is Σ_{i∈M}w_i. The weights are invented, not clinical priorities or patient utilities.

At admission the available capacity is nominal capacity minus a fixed fictional ordinary-service reserve. Possible execution capacity vectors are nominal, first-dimension loss, second-dimension loss, and optionally combined loss. Every capacity constraint is componentwise, with no transfer between dimensions. The exclusive support has three vectors and the common support has four. When the loss is zero, some records are identical; operation counts include these repeated records. No probability is assigned to the support.

The expiry indicator is generated in the fixture, but neither admission policy uses it. At execution it is available to the renewed check. This intentionally separates an admission snapshot from an execution-valid authorization. In an actual decision, known expiry should be considered earlier rather than hidden from the planner. There is no model of the clinical reason for expiry.

## Policies

| Mode | Admission rule | Execution rule |
|---|---|---|
| Snapshot | Maximize weight under nominal capacity | Retain selected mask |
| Box | Maximize weight under componentwise minima | Retain selected mask |
| Support | Maximize weight subject to every listed capacity vector | Retain selected mask |
| Recheck | Snapshot admission | Maximize feasible unexpired subset of admitted mask |
| SupportRecheck | Support admission | Maximize feasible unexpired subset of admitted mask |

Every admission enumerates all eight masks, with smaller mask as a deterministic tie-breaker. If background alone cannot fit the admission constraint, no mask is returned. This is separate from selecting the empty mask as a feasible decision. At execution an invalid fixed mask receives zero execution credit and the complete original roster is marked pending. This is conservative abstract accounting, not an instruction to abandon a clinical obligation or a claim that no real work could occur. A renewed subset may not add an obligation outside the original admitted set. The model intentionally does not allow reallocation to new work at execution; a future experiment could compare that architecture explicitly.

The score and resource checks do not replace hard clinical eligibility, qualified capacity, independently confirmed completion, or an actual authorization system. The model assumes an unexpired mask has no other eligibility requirements.

## Componentwise equality theorem

Let C be a nonempty finite set of capacity vectors. Write c*_k=min_{c∈C} c_k. For any fixed demand vector D, the requirement

    for every c∈C and every dimension k: D_k ≤ c_k

is equivalent to

    for every dimension k: D_k ≤ c*_k.

Necessity follows by choosing a minimizing capacity vector for each dimension. Sufficiency follows because c*_k≤c_k for every vector. The minimizing vectors for different dimensions need not be the same state.

Consequently, a fixed reservation subject to separate universal resource bounds is exactly described by the componentwise minima. No independence assumption, Cartesian support or simultaneous minimum-capacity event is needed. Under identical weight, tie-breaking, background, preparation and eligibility constraints, box and support return the same mask, including identical infeasibility.

This theorem does not apply to state-dependent demand, shared alternative resources, state-contingent admission, nonseparable risk limits, temporal coupling, or objectives depending on the probability or cost of particular states. It is not a claim that exclusive and common outages are equivalent for arbitrary recourse problems. It explains why exact finite-support representation adds no static benefit in this restricted first experiment.

## Expiry and renewed admission

A capacity-feasible mask can become authorization-invalid if any selected obligation expires. Capacity reservation alone cannot prove authorization validity. In the model renewed admission evaluates both the actual capacity vector and expiry indicator. Every nonempty or empty selected mask must still pass the real capacity check, including background demand; if none fits, report invalidity rather than credit fictitious work.

For a valid executed mask X, the pending mask is U\X, where U is the full original roster. For an invalid mask, X=∅. These disjoint sets cover U and the executed set is contained in the admitted mask. This preserves obligation conservation and prevents silent substitution. It is not evidence that real care is completed; execution credit is abstract.

A separate sensitivity lowers both capacities by one additional unit after the robust-recheck decision. The decision is held frozen and re-evaluated. This is outside the original support and illustrates that a check is only valid for its stated time, capacity and authorization boundary. The experiment does not implement a distributed lease, transaction, fencing token, or reservation-backed physical resource guarantee.

## Exactness and verification

Eight-mask enumeration covers the entire declared decision set. Direct reference recomputes demand, weight and capacity inequalities without the production selection functions on 288 selected matched contexts (five modes each). Every attempted execution checks the obligation partition and subset relation; valid executions are also checked against actual capacity and expiry. Each robust fixed reservation is checked against every included capacity vector even if the expiry condition fails.

The proof is elementary; the methodological literature concerns uncertainty and robust recourse more generally.[^hc-e578][^hc-e630] None of these computations establishes an actual service reserve or the safety of a healthcare admission architecture.

## References

[^hc-e578]: Bertsimas D, Sim M. The Price of Robustness. Operations Research. 2004;52(1):35–53. https://doi.org/10.1287/opre.1030.0065. [Canonical E578](../../../evidence/SOURCES.md#e578). Publisher-indexed bibliographic record and abstract context rechecked 2026-12-05; independent critical appraisal pending.

[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [Canonical E630](../../../evidence/SOURCES.md#e630). Publisher-indexed bibliographic identity rechecked 2026-12-05; independent critical appraisal pending.

These references concern mathematical robust optimization, not clinical outcomes, actual staffing requirements, authorization, project parameter estimates, or an independent validation of these experiments.
