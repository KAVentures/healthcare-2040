# Exact route and cut enumeration

Represent a root subset by a bit mask. A path is a set of roots sufficient for a target under the specified Boolean graph. Root nodes have one singleton path; unknown nodes have none. OR takes the union of input path sets. AND forms every union of one path from each input. After each step remove duplicates and supersets of another path; these supersets are unnecessary because any failure set preserving the smaller path preserves the corresponding sufficiency condition.

A target survives a root failure set F exactly when some minimal path P has empty intersection with F. It fails when F intersects every path. Enumerate root masks satisfying that hitting condition and retain inclusion-minimal masks. If no path exists, the empty set is a cut: the target is unresolved before any modeled failure. This does not imply a real patient adverse event.

Historical fault-tree methodology uses minimal combinations sufficient for a specified top event, while noting that model boundaries and identified contributors limit completeness.[^hc-e613] The current model is an independently derived monotone Boolean exercise, not a reproduction of that procedure or an assertion of current compliance.

## Exactness

Induct over topological node order. Root and unknown cases are immediate. For OR, any available input suffices. For AND, each input has a surviving path; their union also survives. Conversely a surviving union implies every input has a surviving path. Removing supersets preserves the existence of a surviving path. The hitting condition follows by negating existence of a surviving path. Removing supersets from the hitting sets preserves all failures because the failure predicate is monotone.

A path cap or intermediate cap raises an exception; it does not yield incomplete assurance. The root limit allows complete failure-mask enumeration. No asymptotic or production performance claim.

## References

[^hc-e613]: NASA. NASA Procedures and Guidelines for Mishap Reporting, Investigating, and Recordkeeping, NPR 8621.1, Appendix I-3.5, Fault Tree Analysis. Effective 2 June 2000; cancelled 11 February 2004. Historical methodological reference only. https://nodis3.gsfc.nasa.gov/displayCA.cfm?Internal_ID=N_PR_8621_0001_&page_name=AppdxI35 [E613](../../../../evidence/SOURCES.md#e613).
