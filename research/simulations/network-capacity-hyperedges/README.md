# Whole-network capacity hyperedges and protected-service recourse

**Status:** fictional finite-mechanism research; no actual clinical outcome, economic effect, staffing recommendation, regulatory approval or clinical deployment.

This study extends [concurrent prepared menus](../concurrent-prepared-menus/README.md) from two simultaneously acting services to three. A capacity check applied to every pair can still permit the network to overcommit shared resources. This is a mathematical possibility, not a measured frequency in actual healthcare systems.

The experiment compares four deterministic policy objectives: pairwise relaxation, full simultaneous network feasibility, network feasibility with protected ordinary-service resources, and lexicographic worst-site protection followed by aggregate minimax regret. It separates resource feasibility from an invented performance objective. The shared preparation and regret formulations have methodological antecedents in robust two-stage optimization and minimax-regret literature.[^hc-e630][^hc-e631]

## Research package

- [Formal model and proofs](METHOD.md)
- [Executed results](RESULTS.md)
- [Network coordination contract](COORDINATION.md)
- [Prospective evaluation protocol](PROTOCOL.md)
- [Failure and recovery worksheet](FAILURE_REGISTER.md)
- [Audience briefs](AUDIENCES.md)
- [Executable model](model.mjs) and [summary](summary.json)
- Row-level results: [seeds 0–7](contexts-0.csv), [8–15](contexts-1.csv), [16–23](contexts-2.csv), [24–31](contexts-3.csv)

The four CSV files retain every matched context and all four selected objective values. They are deterministic generated research outputs, not additional handwritten code or clinical observations. No patient information is included.

## Reproduction

Run `node model.mjs reproduced` in this directory. The script writes the summary and four CSV files to the named directory. Compare those files with the committed artifacts. The calculation function was executed during authoring; the Node file-writing wrapper and repository CI were not independently executed or awaited. Independent clinical, economic, statistical and mathematical review remains pending.

## References

[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [Canonical E630](../../../evidence/SOURCES.md#e630). Publisher bibliographic identity rechecked 5 December 2026; independent critical appraisal pending.

[^hc-e631]: Aissi H, Bazgan C, Vanderpooten D. Min–max and min–max regret versions of combinatorial optimization problems: A survey. European Journal of Operational Research. 2009;197(2):427–438. https://doi.org/10.1016/j.ejor.2008.09.012. [Canonical E631](../../../evidence/SOURCES.md#e631). Publisher bibliographic identity and indexed abstract rechecked 5 December 2026; independent critical appraisal pending.
