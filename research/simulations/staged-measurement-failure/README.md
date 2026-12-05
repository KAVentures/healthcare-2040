# Staged hospital investment when measurement fails

5 December 2026 · Research only · Continuation of [staged hospital investment](../staged-hospital-investment/README.md) (PR #118).

**Question:** Can a hospital justify paying for information if the signal may be unavailable exactly when the system is under strain? This finite experiment adds an explicit missing-signal branch, scenario-dependent errors, and a globally lexicographic optimization criterion. It retains the predecessor's fictional pathway parameters and is not an independent hospital simulation or clinical validation.

- [Mathematical formulation and proof](DECISION.md)
- [Executed results and reproduction](RESULTS.md)
- [Prospective implementation protocol](PROTOCOL.md)
- [Three audience briefs](AUDIENCES.md)
- [Executable model](model.mjs), [summary](summary.json), [paired data](policy-results.csv)

## Takeaway

Perfect measurements reduced worst-case regret relative to the equal-cost blind comparator in 196 of 576 fictional designs. Neither stipulated selective failure channel improved this criterion in any design. This is a property of the specified uncertainty sets and fictional pathway bank, not a finding about actual measurement reliability or the value of real-world hospital analytics. A common fallback possible in every scenario forces equality with a blind policy under the robust objective; selective failure has no such general guarantee.

No human participants, patient data, observed costs, clinical endpoints, recommended staffing levels, or deployment approvals. Independent review remains outstanding.

## Methodological lineage

The inherited two-stage framework and its limitations are documented in the [predecessor](../staged-hospital-investment/DECISION.md). Its existing methodological reference is E627.[^hc-e627] This contribution makes no novelty claim and does not reproduce that paper's method.

## References

[^hc-e627]: Ben-Tal A, Goryashko A, Guslitzer E, Nemirovski A. Adjustable robust solutions of uncertain linear programs. Mathematical Programming. 2004;99:351–376. https://doi.org/10.1007/s10107-003-0454-y. [E627](../../../evidence/SOURCES.md#e627). Inherited bibliographic record; not newly appraised in this session.
