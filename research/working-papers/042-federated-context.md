# WP042 — Semantic path fidelity and source-aware federated context

30 November 2026. AI-assisted methodological working note using elementary finite-set relations and independently supplied synthetic references. No new mathematical theorem, interoperability standard, medical terminology mapping, clinical validation or legal authority is claimed.

## 1. Directional semantic representation

Let U be a finite universe of invented meaning-atoms, and let S_i be a nonempty subset of U representing an abstract concept at exchange stage i. This is a deliberately simplified reference model. Actual medical concepts, negation, contextual conditions and code-system versions cannot generally be recovered as known finite sets of independent atoms.

For two consecutive stages, the reference relation is equality when S_i=S_(i+1), broader target when S_i is a proper subset of S_(i+1), narrower target when the reverse proper inclusion holds, overlap when the intersection is nonempty but neither set contains the other, and disjointness when the intersection is empty. These five categories partition the possible ordered pairs of nonempty sets. Reversing the direction exchanges broader and narrower, and preserves equality, overlap and disjointness.

The declared relationship is a distinct observation. An incorrect declaration can be detected against an independent reference, whereas an unknown declaration supplies no proof of equivalence. A source-to-target mapping need not be reversible. The categories are conceptual analogues, not a substitute for the version-specific FHIR ConceptMap vocabulary.

## 2. Path fidelity

For a path S_0,...,S_k, define R as the intersection of all S_i and V as their union. The original atoms continuously retained are R (since R is already contained in S_0). The atoms lost at least once are S_0 minus R, and the atoms added at least once are V minus S_0. Consequently

    |R| + |S_0 minus R| = |S_0|
    |V| = |S_0| + |V minus S_0|.

These are disjoint-union cardinality identities. They are not probabilities of clinical harm. Endpoint loss and addition instead measure S_0 minus S_k and S_k minus S_0; both can be empty even when intermediate sets differ from S_0.

If strict equality holds at each edge, every stage equals S_0 by induction. Conversely, an equal endpoint does not imply edgewise equality: for distinct nonempty sets A and B, the path A,B,A has equal endpoints but at least one changed edge. The finite audit requires both edgewise equality and independently correct known declarations for a strict exact-transport pass. This strict criterion is not a prohibition on appropriately reviewed generalization. A real translation may preserve additional context outside its displayed code; the toy path records only supplied representations.

## 3. Exhaustive finite illustration

For |U|=4 there are 2^4-1=15 possible nonempty sets. Open paths with three stages enumerate 15^3=3,375 possibilities. Closed paths with four stages S_0,S_1,S_2,S_0 also enumerate 15^3 possibilities. Exactly 15 of these closed paths have every representation equal, because choosing S_0 determines every remaining stage under edgewise equality. The remaining 3,360 exhibit at least one intermediate change despite endpoint equality. This is a counting result under exhaustive construction, not an estimate of actual translation error frequency or a sampling distribution.

The [semantic path audit](../simulations/semantic-path-audit/README.md) publishes the two complete enumerations and named negative cases. Its 24,818 executed assertions include an independent set-array relation comparator and closed-path identities. A round-trip code comparison alone is insufficient to establish exact transport across every intermediate service.

## 4. Source-aware completeness

Let I be the independently specified set of requested sources, P subset I the sources permitted under an externally supplied reference scope, T_i the independently known reference content of source i, and O_i the usable returned content. In the toy audit a response contributes usable content only if it is permitted and bears the stipulated current version. A missing, restricted, stale or unknown source contributes an empty observed set, but the reason remains explicit.

Let C_i indicate that a source declared a complete or explicitly empty current permitted response. Independently verified source completeness is the conjunction of C_i and O_i=T_i. A whole-request completeness pass requires this conjunction for every i in I. A separate permitted-scope metric requires it for all i in P and P to be nonempty. This latter metric does not excuse a response outside P; scope violations are counted separately.

Define T=union over I of T_i, and O=union over I of O_i. Whole-request verified completeness implies O=T, because equality at every source implies equality of their unions. The converse fails: two sources can contain the same abstract item, and receiving it from one while the other is unavailable produces the correct union without source-level completeness. Provenance and actual correction responsibility may matter even when the visible content duplicates.

Naive emptiness is O=empty. Verified whole-request emptiness additionally requires whole-request verified completeness and T=empty. Therefore naive emptiness does not establish a negative reference finding. A nonempty reference set can coexist with an empty usable result because of missing or stale responses. Even when the reference is actually empty, an unavailable source leaves emptiness unverified. These distinctions concern the defined request scope only, not the complete patient record or clinical absence.

## 5. Factorial source audit

The [federated context coverage audit](../simulations/federated-context-coverage/README.md) defines six invented reference patterns. For each, eight independently crossed response modes for three sources and two scope patterns produce 8^3*2=1,024 requests and 3,072 source records. Across profiles the dataset has 6,144 requests and 18,432 source records. The construction intentionally includes externally impermissible responses to exercise negative cases; it neither grants nor enforces real access.

For the redundant-content profile, 230 of 1,024 constructed requests have an exact content union despite lacking strict whole-request source completeness. In the empty-reference profile, 727 of 1,024 requests yield an empty usable union without verified whole-request emptiness. These are counts of the deliberately crossed fixture modes, not measured clinical failure rates or comparative probabilities.

The audit separates claimed completeness from independent reference completeness. It executes 31,499 assertions including exhaustive single-source set comparisons, factorial invariants and targeted negative cases. The reference sets, version freshness and permission flags are supplied independently by construction. Real-world receivers do not automatically know these facts.

## 6. Application and limitations

A durable clinical-context interface should distinguish the intended task, permitted scope, authoritative sources, retrieved versions, transformations, explicitly unavailable categories and candidate outputs. Shared semantics do not establish clinical authorization. A new model consuming a portable manifest still requires independent evaluation of its actual configuration and task.

Neither laboratory connects to an EHR, verifies real identity, authenticates permissions, implements FHIR conformance, determines medical meaning or measures clinical outcomes. No patient data are used. Actual implementation requires independently reviewed code-system mappings, clinical relevance, source integrity, legal authority, security, privacy, correction and actual receiving services. Compare stronger ordinary exchange and appropriate alternatives. The research hypotheses remain untested empirically.
