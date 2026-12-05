# Prepared hospital investment menus under shared resource constraints

5 December 2026. Research contribution to #5, #6, #8, #13, #18 and #20. Extends the [bounded-menu experiment](../limited-investment-playbooks/README.md) conceptually rather than reusing its pathway results. Finite preselected recourse is an established robust-optimization topic.[^hc-e630] Scenario-based minimax regret is an established combinatorial optimization criterion.[^hc-e631] The new finite abstraction asks whether the number of prepared alternatives alone can conceal preparation burdens.

- [Mathematical formulation](METHOD.md)
- [Executed results](RESULTS.md)
- [Prospective protocol and local worksheet](PROTOCOL.md)
- [Audience-specific implications](AUDIENCES.md)
- [Executable experiment](model.mjs) and [full stratified summary](summary.json)

The study compares count-only menus, shared setup resources, and duplicate setup accounting. It uses six fictional scenarios, six candidate final alternatives, four observation labels, and explicitly overlapping compatible scenarios. Every realized choice must pass its scenario gates and branch budget. The set of prepared alternatives must also pass its preparation budget. The count-only formulation is an optimistic relaxation of the shared-resource formulation, which is an optimistic relaxation of the no-sharing formulation for these nonnegative costs. These relationships are mathematical, not empirical.

This is a fresh, deliberately small synthetic mechanism bank; it does not validate hospital-flow dynamics, infer real implementation prices, or reproduce a published algorithm. No clinical deployment, treatment choice, staffing change or purchase is authorized.

## References

[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [E630](../../../evidence/SOURCES.md#e630). Indexed record; full-text appraisal pending.

[^hc-e631]: Aissi H, Bazgan C, Vanderpooten D. Min–max and min–max regret versions of combinatorial optimization problems: A survey. European Journal of Operational Research. 2009;197(2):427–438. https://doi.org/10.1016/j.ejor.2008.09.012. [E631](../../../evidence/SOURCES.md#e631). Publisher indexed abstract and bibliographic record checked 5 December 2026; no independent appraisal.
