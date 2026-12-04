# Decision contract and noncertification semantics

For a registered upper gate G, classify a completed computational interval as follows.

| Condition | Computational interpretation | Clinical interpretation |
|---|---|---|
| U<=G | Every retained weighted score is at or below G | Conditional statistical gate can be supported if all design assumptions and separate clinical governance gates hold |
| L>G | A retained possible score exceeds G | This confidence region cannot certify the gate; not proof actual count exceeds G |
| L<=G<U | The computation has not resolved this gate | Return inconclusive or continue computation; do not silently pass |
| Invalid design, corrupt state or unsupported assumptions | No valid computational result | Withhold assurance and preserve ordinary care |

A point estimate of a maximum from incomplete search is a lower witness, not a conservative upper bound. Distinguish algorithmic uncertainty (U-L), reference uncertainty (outer envelope), statistical uncertainty (confidence region), and clinical uncertainty (endpoint relevance, severity, clinical outcomes). More compute can close the first gap only. It cannot repair the others.

Register total, weighted and group-specific objectives separately. A total-only pass does not imply each group is protected. If separate groups are unauditable, report that rather than letting an overall score hide them. Shared uncertainty can concentrate in one group. The result is not a patient-level instruction.

If a complete q-based table exists, use its certified U while running bounded search; intersect completed intervals only for identical roster, objective, mixture, coverage, error budget and observation state. If inputs change, earlier upper bounds cannot be reused without a new proof of containment. A later prefix may produce a wider region even with more observations; do not mechanically intersect different designs. The underlying confidence sets along one valid sequential design may be intersected with justification, but this implementation does not do that.

A production API should return design identity, algorithm version, bound kind, lower witness, upper value, exact flag, cutoff reason, last complete checkpoint, assumptions, resource metrics, and independent validation status. Never return only a success boolean. If a timeout arrives during a child expansion, the durable state must still cover the parent's subtree. If no completed valid checkpoint exists, the physical count bound is an available conservative fallback under known frame and objective; if the frame itself is unknown, even that whole-scope claim is unavailable.
