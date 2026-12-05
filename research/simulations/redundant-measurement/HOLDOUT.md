# Frozen policies outside their stipulated observation design

This is an additional synthetic stress audit, not a statistically independent held-out dataset. The pathway bank is recomputed. The seven paired tests expand the observation-scenario possibility relation without changing the underlying pathway outcomes or scenario oracle.

For each fixed design, optimize on the narrower channel. Freeze the early mask and all final decisions for known labels. For a previously unseen label, choose the all-scenario feasible final mask under the same early commitment and branch budget that minimizes worst regret, absolute loss, cost and final mask. If no such option exists, classify the affected edges as blocked. Do not treat a block as a successful decision or silently substitute no investment. Known labels use their frozen branch even if they now admit new scenarios; a gate violation is recorded. Reoptimize the expanded channel separately as a hindsight design comparator, not an available oracle for a live deployment.

The fallback here uses complete modeled knowledge of the scenario bank. A real team might not know the relevant uncertainty set, have authority to commit resources or have enough time to evaluate options. The experiment is deliberately favorable to the fallback and does not prove that it is always feasible.

| Quantity | Count |
|---|---:|
| Matched designs | 576 |
| Paired stress configurations | 4,032 |
| Optimizations | 5,760 |
| Candidate edge visits | 33,653,662 |
| Direct optimizer selected-edge checks | 543,744 |
| Frozen-policy test scenario edges | 2,202,624 |
| Edges with previously unseen labels | 912,384 |
| Blocked edges | 0 |
| Gate violations | 0 |
| Valid frozen policies | 4,032 |
| Relation checks | 8,064 |
| Channel inclusion checks | 224 |

| Narrow → expanded | Strictly worse frozen regret (of 576) | Maximum valid penalty |
|---|---:|---:|
| Single perfect → single erasure | 112 | 680 |
| Dual one erasure → dual one error | 116 | 680 |
| Dual one error → dual selective common | 4 | 69 |
| Dual one error → dual universal common | 4 | 69 |
| Triple one error → triple two error | 204 | 6,051 |
| Triple one error → triple selective common | 112 | 680 |
| Triple one error → triple universal common | 112 | 680 |

Total: 664 strictly suboptimal frozen policies, all feasible under the stipulated gates. None had blocked edges or gate violations. Every pair had unseen labels in all 576 designs. All-scenario same-early fallback existed in all tested settings. No theorem guarantees its existence for other banks. Valid frozen policies never beat the reoptimized expanded objective in primary regret; all 4,032 such comparisons passed. The narrower optimum was no worse than the expanded optimum, also verified for every pair.

## Reproduction and safeguards

Run `node holdout.mjs` to regenerate the summary and 4,032-row CSV. The calculations ran directly in the authoring runtime; the file-writing wrapper and CI were not independently run. The executable is intentionally self-contained and duplicates the model primitives so the audit does not trigger main file generation on import. Future refactoring should centralize those primitives and retain cross-checks.

The CSV uses blank frozen regret and penalty when feasibility fails; no such failures occurred here. Count both unknown labels and the affected scenario edges. Do not use the absence of violations in a fictional bank to certify clinical safety. Before real evaluation, separately review omitted common wrong readings, simultaneous infrastructure loss, stale but plausible values, evolving definitions, and newly encountered hospital constraints.
