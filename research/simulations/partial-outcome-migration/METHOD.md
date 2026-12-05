# Finite-horizon recovery under partial effects and observation uncertainty

## Model and fixture domain

Four numbered abstract items each have two positive integer demand components and two positive integer service-coverage proxy components. Generate old and proposed dependency DAGs using a deterministic integer generator; the new graph can use the same or reversed topological order. Each item demand and proxy component is 1–3. This is a toy digital state abstraction, not a staffing, medical service or patient-level model.

For each of 256 seeds and two orientations, consider every old-valid new-invalid initial mask X. Locks L are either empty or a deterministic subset of X, and forbidden additions F either empty or a deterministic subset of its complement. For each slack s=1,2,3, shock h=0,2 and arity k=1,2, form three time slots with capacity D(X)+s in both components, reduced by h in the first component in slot 1. Coverage floors are max(0,V(X)-s) componentwise. The extended horizon adds a fourth slot with the same bounds as slot 2. Coincident lock or prohibition choices remain matched context evaluations.

A feasible mask respects old prerequisite closure, contains L, excludes F, and respects each resource and coverage component for the current slot. The final mask must also be new-closed. No explicit activation operation, activation failure, or behavior under the new contract is modeled. All terminal states have passed the previous slot gate.

## Operations and observation

An absolute target command specifies mask Z. For every possible current mask A it changes at most k bits. A fully successful command reaches Z, and its observation is truthful success. If interruption budget b=1 remains and A differs from Z, the support permits either success or interruption. Under stutter-only interruption the state remains A. Under partial interruption the actual state becomes A XOR C for any proper subset C of A XOR Z, including the empty subset. The budget decreases by one and the slot is consumed. At b=0 there are no further interrupted outcomes. If A=Z, the command succeeds without consuming the failure budget.

The action is admissible only if every possible result under every compatible current mask meets the current-slot constraints. For overlap sensitivity, also require D(A union Z) to fit current capacity. The latter is a specified peak-demand proxy and does not model actual transition substeps, continuous clinical coverage, or temporary resources. On successful commands, the starting mask need not be feasible in that slot if all supported outcomes are feasible. In particular, if interruption is possible, its stutter outcome does require starting-state feasibility.

The hold action keeps the actual state and gives no new observation; all possible states must be currently feasible. The query action, available only in query comparators, also consumes one slot, holds actual state, and reveals it exactly without error or other modeled cost. No unobserved external mutations occur. Neither action can fail by assumption.

With exact observations, an interrupted command reveals its actual resulting mask; with coarse observations, the controller sees only an interruption report and knows the set of resulting masks. All histories on the interruption branch have spent the same unit of failure budget. There are no false success messages or ambiguous interruption-budget observations. This is a deliberately bounded information structure.

## Policy and recursion

A controller information state is (t,B,b), where B is a nonempty set of possible actual masks and b is the known remaining failure budget. It selects a single action for that information state, not a separate action using the hidden actual state. Each action induces nonempty observation branches with successor beliefs and budget. On exact observation, branches distinguish every possible resulting mask; on coarse interruption, all possible interrupted results are grouped. A successful command leads to the singleton belief containing Z.

At the deadline, a belief is winning if every possible actual mask is new-closed. For earlier slots, a belief wins exactly when at least one admissible action has winning successors on every observation branch. The memoized recursion enumerates all allowable commands, hold, and optional query. Induction on remaining slots proves exactness for deterministic policies in the declared finite model: a policy must choose one common action at its current information state and have a continuation for every observation branch; conversely such a choice and branch-specific continuations form a policy. The union of reachable outcomes is sufficient here because future behavior depends only on actual mask, time and known budget. No hidden persistent fault correlation is omitted from the model's declared state. With other dependencies, a larger hidden state or richer history would be required.

Observation-based strategies and robust recursion have established methodological antecedents.[^e648][^e646] This finite proof is self-contained and does not assert novelty relative to those fields.

## Comparators

| Mode | Interruption | Observation | Query | Slots |
|---|---|---|---|---:|
| Nominal | None | Exact | No | 3 |
| StutterExact | Stutter only | Exact | No | 3 |
| PartialExact | Any proper subset | Exact | No | 3 |
| PartialCoarse | Any proper subset | Coarse | No | 3 |
| PartialQuery | Any proper subset | Coarse | Exact query | 3 |
| ExtendedQuery | Any proper subset | Coarse | Exact query | 4 |
| OverlapQuery | Any proper subset | Coarse | Exact query | 3, union demand |

The inclusions follow from reducing the failure support, giving additional information, permitting query, removing a stronger demand gate, or adding a hold at the final identical capacity. Exact observation can reproduce a query policy by spending that slot holding and choosing the continuation corresponding to its already known mask; exact observation policies may use history and the finite game recursion supplies an equivalent winning policy. PartialCoarse is included in PartialQuery, which is included in PartialExact. No ordering between different receiving architectures is asserted.

Every winning witness is replayed through its complete observation tree, checking branches, information states and terminal goals. A direct reference uses explicit state sets, recomputes resource gates and enumerates partial results by comparing differences instead of the primary submask routine. It shares fixture and comparator definitions; it is not independent scientific replication.

## References

[^e648]: Chatterjee K, Doyen L, Henzinger TA, Raskin JF. Algorithms for Omega-Regular Games with Imperfect Information. Logical Methods in Computer Science. 2007;3(3):4. https://doi.org/10.2168/LMCS-3(3:4)2007. [Canonical E648](../../../evidence/SOURCES.md#e648). Official journal bibliographic record and abstract and Berkeley technical report abstract checked 2026-12-05; no full-text or independent appraisal.
[^e646]: Iyengar GN. Robust Dynamic Programming. Mathematics of Operations Research. 2005;30(2):257–280. https://doi.org/10.1287/moor.1040.0129. [Canonical E646](../../../evidence/SOURCES.md#e646). Previously source-checked abstract-level methodological context.
[^e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../../evidence/SOURCES.md#e644). Previously source-checked vendor engineering context, not a clinical standard.
[^e639]: Featonby M. Making retries safe with idempotent APIs. Amazon Builders' Library. https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/. [Canonical E639](../../../evidence/SOURCES.md#e639). Previously source-checked vendor engineering context.

The sources motivate mathematical or technical distinctions, not the artificial parameters, safety of any actual receiving operation or clinical efficacy. Independent appraisal remains pending.
