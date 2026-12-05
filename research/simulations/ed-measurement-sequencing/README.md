# Robust measurement-before-investment in a fictional hospital pathway

5 December 2026. Research contribution to #5 (investment sequencing), #6 (productivity), #8 (hospital operations), #13 (transportability), #18 (safety), and #20 (economics). Extends the [daily hospital flow](../hospital-flow/README.md) and [portfolio](../portfolio/README.md) laboratories by asking whether measuring an uncertain constraint before selecting an investment can justify its cost and implementation delay.

Emergency crowding has interdependent input, throughput and output components.[^hc-e625] The throughput intervention literature includes non-AI operational alternatives with heterogeneous results.[^hc-e624] Evidence on boarding and clinical outcomes is context-specific; a review of critically ill U.S. patients did not establish a statistically significant mortality increase in its pooled comparison.[^hc-e626] These sources motivate pathway-level evaluation and caution about clinical extrapolation. They do not calibrate this invented model.

- [Pathway and resource model](MODEL.md)
- [Robust decisions and information](DECISION.md)
- [Synthetic assumptions and measurement signals](ASSUMPTIONS.md)
- [Results and worked cases](RESULTS.md)
- [Paired information-value decomposition](INFORMATION.md), [diagnostic script](information.mjs) and [summary](information-summary.json)
- [Field study design](PROTOCOL.md)
- [Economic and equity safeguards](SAFEGUARDS.md)
- [Independent verification](VALIDATION.md)
- [Reproduction and data dictionary](REPRODUCE.md)
- [Executable model](model.mjs), [summary](summary.json), [pathway results](pathway-results.csv), [policy results](policy-results.csv)

All inputs are invented integer units, not measured demand, actual staffing or patient data. The score is a stipulated stock-exposure proxy, not a patient waiting-time estimate, QALY, monetary value, harm probability or medical threshold. The model does not recommend clinical priority, admission, discharge or deployment.

## References

[^hc-e624]: Grant KL, Bayley CJ, Premji Z, Lang E, Innes G. Throughput interventions to reduce emergency department crowding: A systematic review. CJEM. 2020;22(6):864–874. https://doi.org/10.1017/cem.2020.426. [E624](../../../evidence/SOURCES.md#e624).

[^hc-e625]: Asplin BR et al. A conceptual model of emergency department crowding. Ann Emerg Med. 2003;42(2):173–180. https://doi.org/10.1067/mem.2003.302. [E625](../../../evidence/SOURCES.md#e625).

[^hc-e626]: Outcomes of boarding critically ill patients in U.S. EDs: A systematic review and meta-analysis. PMID 41151219. https://pubmed.ncbi.nlm.nih.gov/41151219/. [E626](../../../evidence/SOURCES.md#e626).
