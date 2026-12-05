# Frozen adaptive decisions under expanded backup failures

The stress audit recomputes the same pathway bank and expands only the joint first/second observation relation. This is a deterministic stress exercise, not an independent external validation or a statistically held-out sample. The first-label scenario sets remain unchanged; this is explicitly verified. The second observation becomes unavailable or confidently wrong in additional compatible scenarios.

## Expanded mechanisms

1. Universal independent → universal shared: permit a second erasure following any first erasure.
2. Selective independent → selective shared: permit a second erasure following selective first erasure.
3. Universal independent → universal erasure corrupt: permit any second code after a first erasure.
4. Selective independent → selective erasure corrupt: same expansion where a first erasure is possible.
5. Coarse complement → coarse corrupt: where surge or group mix is present, admit flipped complementary bit or erasure.
6. Selective error independent → selective error corrupt: permit any second code after a first erasure or when surge/group mix is present.

For every expansion, every permitted original observation pair remains permitted. Adding possibilities is not a claim about their frequency.

## Policy transfer and repair

Fit the adaptive tree on the narrower relation, then freeze the early mask, each first-node mode, and every learned terminal decision. For an unseen second label, use a same-early, later-time terminal option satisfying the full scenario bank and the query-inclusive budget, if one exists. Select that fallback lexicographically by all-scenario regret, absolute loss, cost and mask. If no such option exists, classify the affected path as blocked rather than treating it as success. For a known second label, retain its original terminal decision, even if it is now compatible with more scenarios. Record gate violations directly.

This is a frozen-plus-fallback policy, not a fully frozen policy; the added fallback has unusually favorable access to the entire modeled bank. It cannot change the prior commitment, purchase decision or query delay. It may be less informative than a correct branch-specific update.

Next, independently reoptimize every terminal mask under the expanded relation while preserving the original early mask and first-node modes. This fixed-mode repair may revise known and unknown terminal leaves but cannot undo a prior query choice or its fee. Finally, optimize all decisions on the expanded relation as a global comparison. That last result is a design hindsight comparator, not something a live service can assume is always available.

For any valid frozen-plus-fallback policy, its three-coordinate objective is no better than the global expanded optimum. A feasible fixed-mode repair cannot be worse than the valid frozen policy, and cannot be better than the full reoptimization. All these relations are checked. If repair cannot be found, retain an explicit nonrepairable outcome.

## Executed audit

| Quantity | Count |
|---|---:|
| Matched designs | 1,920 |
| Paired stress rows | 11,520 |
| Optimizations | 19,200 |
| Candidate options examined | 4,240,128 |
| Candidate scenario-edge visits | 39,829,972 |
| Gate-rejected options | 903,180 |
| Cached list hits (corrected version) | 10,213,472 |
| Threshold passes | 879,696 |
| Direct optimizer selected-edge checks | 1,152,000 |
| Frozen terminal-edge checks | 898,624 |
| Direct fixed-mode repair edge checks | 898,624 |
| Unseen-label scenario edges | 85,408 |
| Blocked edges | 0 |
| Gate violations | 0 |
| Valid frozen-plus-fallback policies | 11,520 |
| Repairable fixed-mode policies | 11,520 |
| Nonrepairable policies | 0 |
| Objective relation checks | 46,080 |
| Scenario-specific inclusion checks | 192 |
| First-cell projection checks | 27 |

All completed assertions passed. A schema-labeling issue was discovered in the initially generated stress CSV: the channel label shadowed the numeric boarding-weight field. The model's actual design input used the numeric weight; nevertheless the output schema was corrected, all 11,520 rows regenerated, unique keys and numeric weight values checked, and aggregate comparisons confirmed unchanged. The cache fallback selection was also changed to sort a copy rather than mutate the cache. Counts above are from the corrected version.

## Primary regret results

Each expansion has 1,920 paired rows.

| Expansion | Query used in trained policy | Strictly suboptimal valid frozen policy | Strictly suboptimal fixed-mode repair | Max frozen penalty | Max fixed-mode penalty |
|---|---:|---:|---:|---:|---:|
| Universal → shared | 352 | 260 | 260 | 1,445 | 1,445 |
| Selective → shared | 352 | 260 | 260 | 1,445 | 1,445 |
| Universal → corrupt | 352 | 352 | 260 | 6,624 | 1,445 |
| Selective → corrupt | 352 | 352 | 260 | 6,624 | 1,445 |
| Coarse complement → corrupt | 348 | 348 | 284 | 3,972 | 1,492 |
| Selective error → corrupt | 352 | 352 | 260 | 6,624 | 1,445 |

There were 1,924 strictly suboptimal frozen-plus-fallback rows and 1,584 strictly suboptimal fixed-mode repair rows. All rows were feasible under the stipulated gates. In every row where the trained policy used verification, at least one second label was previously unseen in the expanded relation. No blocked edge or gate violation occurred here, but this is not a general guarantee of safe fallback existence or correct handling of newly wrong known labels.

The largest frozen penalty occurred under universal erasure corruption at initial day 1, lag 3, budget 7, tolerance 0, prefix gate off, weights 5/3, initial fee 0 and query fee 1. Training optimum 4,005; expanded optimum 4,971; frozen-plus-fallback regret 11,595; fixed-mode repair regret 6,416. Repairing leaves reduced regret substantially but did not recover the fully revised policy. These are selected extremes in proxy units.

## Interpretation

An explicit erasure is easier to distinguish from a legitimate measurement than a wrong value that uses a familiar label. A fallback for unseen labels alone cannot revise known decisions. The stress audit demonstrates the need to examine both unknown labels and expanded compatibility of old labels, and to separate revising terminal decisions from revising the earlier acquisition policy. The modeled absence of safety gate violations is not evidence that a real wrong reading is harmless.

The stress relation omits many actual sources of uncertainty: changing pathway capacity, unrecorded demand, patient-specific diagnosis and treatment, unavailable human review, new labels at the first observation, misestimated costs and delayed independent verification. Those remain open research tasks.
