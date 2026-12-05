# Expected-state guarded receiving architecture

The second calculation changes the allowable command semantics only, using exactly the same fixture bank, time limits, failure budgets and comparators. An action now specifies an expected current mask E and target Z. The receiver checks the actual mask at the moment of operation. If A differs from E, it rejects the request without applying any change. This consumes one slot, leaves the failure budget unchanged, and truthfully reports a mismatch. The report excludes E but need not reveal the actual mask. Every possible rejected current state must be feasible during the slot. If A=E, the same arity, success, interruption and resource gates as in the absolute-target model apply.

Only expected masks in the current belief are enumerated, because a command guaranteed to be rejected conveys no new information and is equivalent to holding under the declared semantics. A successful expected-state command produces Z; a rejected command yields the belief excluding E; and a partial interruption on the matched state yields either an exact resulting mask or the corresponding coarse belief. These outcomes are distinguished even when their possible resulting masks overlap. A receiver must actually implement the stipulated precondition and truthful response for this comparison to apply. A client-side stale read is not an equivalent guard.

No actual compare-and-swap API, linearizable external transaction, version counter, clinical authority check or idempotency implementation is provided. Matching the abstract mask is also not a complete real-world precondition. Stable identity and intent semantics are separate from state equality, particularly after reauthorization or partial effects. Vendor retry guidance motivates explicitly validating actual semantics and mismatched parameters.[^e639]

## Why observation can matter here

An absolute target command can converge distinct possible starting states to the same target if its permitted changes and outcome gates hold for all of them. A guarded command may instead be rejected on some states, consuming a limited slot and requiring further action. Exact observation identifies the expected mask immediately. A query supplies that information only after spending a slot. The second fixture bank uses the guarded architecture to test whether these differing information and action semantics change robust feasibility.

The matching requirement is neither inherently safer nor inherently worse in an actual system: the models define different receiving contracts. The absolute target command itself is a strong assumption. One cannot infer that a real remote receiver can force arbitrary state convergence, that rejected operations are harmless, or that partial effects can be reversed. Actual application-specific compensation requires separate evidence.[^e644]

## Formal inclusion

The proof of the belief recursion in METHOD applies without change when action branches include rejection. The state variable includes the known failure budget; rejection does not reduce it, whereas interruption does. The direct reference checks rejected branches explicitly. Within the guarded mode family, all six comparator inclusions remain valid for the same reasons. The experiment deliberately makes no theorem of monotone inclusion between guarded and absolute-command architectures: a guarded rejection can protect an otherwise inadmissible command on a mismatched state, while also consuming scarce time.

The recorded case where verification restores feasibility is a finite counterexample to treating observation as always irrelevant. It is not a measured benefit of verifying clinical records or a general result that a query is necessary or sufficient in healthcare.

## References

[^e648]: Chatterjee K, Doyen L, Henzinger TA, Raskin JF. Algorithms for Omega-Regular Games with Imperfect Information. Logical Methods in Computer Science. 2007;3(3):4. https://doi.org/10.2168/LMCS-3(3:4)2007. [Canonical E648](../../../evidence/SOURCES.md#e648). Official journal bibliographic record and abstract and Berkeley technical report abstract checked 2026-12-05; no full-text or independent appraisal.
[^e646]: Iyengar GN. Robust Dynamic Programming. Mathematics of Operations Research. 2005;30(2):257–280. https://doi.org/10.1287/moor.1040.0129. [Canonical E646](../../../evidence/SOURCES.md#e646). Previously source-checked abstract-level methodological context.
[^e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Previously source-checked vendor engineering context, not a clinical standard.
[^e639]: Featonby M. Making retries safe with idempotent APIs. Amazon Builders' Library. https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/. [Canonical E639](../../../evidence/SOURCES.md#e639). Previously source-checked vendor engineering context.

The sources motivate mathematical or technical distinctions, not the artificial parameters, safety of any actual receiving operation or clinical efficacy. Independent appraisal remains pending.
