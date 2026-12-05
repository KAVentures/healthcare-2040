# Bounded versioned digital workflow state exploration

## State and semantics

Two abstract digital effects A and B have an active generation label (zero means absent). There are two possible generations of authorized intent and two versions of dependency contract. Version 0 requires an active A of either generation whenever B is active. Version 1 requires A of the same generation as B. The initial workflow is authorized in generation 1, version 0, with no effects.

The state retains current authorization, generation, contract version, active labels, historical effect bits indexed by generation and step, deduplication bits, acknowledgement bits, current closure, diagnostic violation bits, bounded attempt counts and pending requests. Each pending request retains its version at dispatch; its generation and step are encoded in its slot. A send does not establish an effect.

Withdrawal can be followed by generation-2 reauthorization where enabled. A single contract revision can occur independently. Both reset closure at reauthorization or revision as appropriate. Revision changes the rule directly, without ensuring preexisting active state satisfies it: this intentionally models an unsafe migration boundary. Withdrawal leaves existing historical facts intact.

A new effect replaces the active generation label of the corresponding step; no actual clinical treatment is represented. Each step/generation may be sent once or twice. At delivery, requests may be dropped, rejected, applied or deduplicated. A lost receipt is represented by branching the delivery transition with the previous acknowledgement mask retained. No actual network, physical care or receiving system is contacted.

## Eight architectures

| Mode | Checks and identity |
|---|---|
| Snapshot | No receiving authority or version gate |
| CurrentAuthority | Checks whether some authorization is active |
| VersionFence | Also checks request generation and contract version against current values |
| EpochKey | Version fence; deduplicates by current generation and step |
| StableStepKey | Version fence; deduplicates by step alone across generations |
| GenerationKey | Version fence; deduplicates by request generation and step |
| GenerationGuard | GenerationKey plus current dependency checks for new mutations |
| GenerationGuardClosure | GenerationGuard plus actual generation equality and no pending requests at closure |

EpochKey and GenerationKey deliberately coincide in this model after the fence: equality of current and request generation is already checked. They are redundant positive controls, not two independent architectures. StableStepKey is deliberately too coarse: a new authorized generation may be a distinct semantic intent. A key indexed only by step can return a historical receipt without a corresponding effect in the new generation.

The key does not encode contract version or payload. This is legitimate only when the semantic operation remains the same across the modeled revision. The model does not resolve material payload change, semantic identity collisions or revised intent scope. A real contract must distinguish a new operation from a retry and reject mismatched parameters instead of silently reusing a key.[^hc-e639]

GenerationGuard checks new B against the currently active A and prevents a new A replacement that would conflict with B under version 1. This does not guarantee validity of the whole active state after revision itself. GenerationGuardClosure directly consults actual active labels and outstanding messages; this is a strong oracle, not a practical implementation or an independent outcome source.

## Predicates

Stale effect records a newly applied effect after authorization withdrawal or under the wrong generation. WrongVersion records an effect delivered under an older contract version. Duplicate records a repeated new mutation for the same generation-step. WrongReceipt records a deduplicated success for a generation-step without a historical effect for that generation-step. Broken records an effect-producing transition leaving an invalid dependency relation. InvalidCurrent tests the actual active state against the current contract, including invalidity introduced by revision rather than delivery. FalseClose records an aggregate closure at a time when both active labels are not current. ClosedNotCurrent tests whether the current state is closed but labels differ from the current generation.

Historical diagnostic bits are monotone. InvalidCurrent and ClosedNotCurrent are state predicates, not historical counters. Predicate counts overlap and are counts of unique reachable states per configuration, never probabilities.

## Exact search and boundaries

Breadth-first search enumerates all enabled transitions from each unique state signature. Finite attempts, one possible reauthorization and one possible revision bound the state graph. Withdrawal is possible once per active generation. The first reached witness for each predicate is replayed with the same transition semantics and checked against its stored endpoint. The code asserts monotonic historical masks, version and generation, and applicable fence, key and closure properties.

The generation/version fence prevents a new stale-generation or stale-version effect in this abstraction. A stable key spanning distinct authorized generations may suppress a legitimate new operation and issue a misleading receipt. A generation-scoped key prevents repeated application of the same modeled semantic operation but does not itself enforce dependencies. The dependency check prevents new effect-producing transitions from leaving an invalid dependency relation, yet a contract update can create invalidity without any receiving effect. The solution is not merely another dispatch check: contract migration needs its own validated state transition.

These bounded results do not prove general linearizability, liveness, clinical safety, perfect receipt truth, or behavior under independently stale receiver authorization. Actual clinical authorization and completed care are distinct from these digital labels. HTTP retry semantics and engineering identity guidance are relevant technical antecedents, not a medical retry rule.[^hc-e638][^hc-e639]

## References

[^hc-e638]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; June 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [canonical E638](../../../evidence/SOURCES.md#e638). Previously source-checked HTTP retry semantics; not clinical execution safety.
[^hc-e639]: Featonby M. Making retries safe with idempotent APIs. Amazon Builders' Library. https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/. [Canonical E639](../../../evidence/SOURCES.md#e639). Previously source-checked engineering discussion of semantic intent identity, late requests, and mismatched parameters; vendor experience.
[^hc-e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Previously source-checked application-specific compensation and concurrent-change guidance; not a clinical standard.

These are existing registered technical sources. Their retrieval and appraisal limits remain as documented in the canonical register. No new full-text or independent appraisal is claimed for this session. They do not supply model parameters or clinical effects.
