# Synthetic verification and fault-matrix results

| Quantity | Count |
|---|---:|
| Synthetic designs independently enumerated | 512 |
| Complete assignments in direct enumeration | 34132 |
| Successor certificates checked | 2048 |
| Verified trie nodes in successor certificates | 6974 |
| Verified cut leaves in successor certificates | 5472 |
| Exact successor certificates | 1561 |
| Interval monotonicity checks | 2048 |
| Simulated publication/recovery fault cases | 40960 |
| Rejected attempted publications | 28672 |
| Cases recovering previous proof | 28672 |
| Cases recovering new proof | 6144 |
| Cases correctly returning unavailable | 6144 |

Every executed assertion passed. Each successor interval was checked against direct exhaustive enumeration of the true optimization maximum. The proof checker recomputed cut coverage and bounds; all accepted old/new recovery states matched the expected revision. Unavailable outcomes are intentional fail-closed responses, not failed tests.

The fault matrix evaluates twenty scenarios for each successor state. Rows share underlying designs and are not independent clinical observations or real crash tests. The in-memory store stipulates atomic publication. There is no measured database durability, real I/O latency, or empirical clinical-effect evidence. The executed calculations do not establish completeness of the fault model. Independent scientific review, actual storage fault testing, Node filesystem wrapper execution and clinical validation remain pending.
