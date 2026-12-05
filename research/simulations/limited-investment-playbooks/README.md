# Limited operational playbooks for staged hospital investment

5 December 2026. Research contribution to #5, #6, #8, #13, #18 and #20. Extends [action-dependent measurement](../action-dependent-measurement/README.md) by restricting how many distinct final portfolios can be prepared before the later observation. Finite adaptability in robust integer optimization is an established research topic.[^hc-e630] Our observation-cell partition formulation is a finite discrete specialization with partial observation and action-dependent compatibility; no novelty or replication of the cited algorithm is claimed.

- [Mathematical formulation and exact algorithm](METHOD.md)
- [Executed results and limits](RESULTS.md)
- [Prospective operational protocol](PROTOCOL.md)
- [Reproduction and verification](REPRODUCE.md)
- [Executable model](model.mjs) and [summary](summary.json)

The study reuses the 31,104 fictional pathway rows, rather than producing new hospital simulations. It evaluates 36,864 matched settings under four menu caps, giving 147,456 cap-specific decisions. The cap is an abstract bound on distinct final masks, not measured staff capacity, real procurement cost or clinical authorization. No patient data, observed health outcomes or actual economic estimates.

## References

[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [E630](../../../evidence/SOURCES.md#e630). Publisher indexed abstract and bibliographic record consulted 5 December 2026; no full-text appraisal claimed.
