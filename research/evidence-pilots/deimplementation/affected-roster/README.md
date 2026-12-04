# Affected-obligation ascertainment and partial identification of recovery

4 December 2026. Research-only continuation of [human fallback capacity](../reconciliation-capacity/README.md), [independent verification](../audit-dependency/README.md) and [authority partitions](../authority-partition/README.md).

The denominator is the original eligible obligation, not a notification, patient contact, referral attempt or successful review. Recovery cannot be certified from the known list alone. A Dutch retrospective record-review study found limited overlap between record-reviewed adverse events and four reporting systems.[^hc-e602] The two-list literature identifies assumptions about linkage, closure, dependence and heterogeneity.[^hc-e603][^hc-e604]

This package derives deterministic bounds on missed eligible obligations in a separately bounded universe, sensitivity to uncertain list linkage and dependence, and a one-sided finite-population audit bound for a fixed independently verified off-list frame. All numerical inputs are invented.

- [Evidence appraisal](EVIDENCE.md)
- [Estimands](ESTIMANDS.md)
- [Partial identification](BOUNDS.md)
- [Dependence sensitivity](DEPENDENCE.md)
- [Linkage uncertainty](LINKAGE.md)
- [Off-list independent audit](AUDIT.md)
- [Combining evidence](COMBINATION.md)
- [Coverage and recovery](RECOVERY.md)
- [Workflow inventory](WORKFLOWS.md)
- [Local implementation](IMPLEMENTATION.md)
- [Prospective protocol](PROTOCOL.md)
- [Independent release gates](DECISION.md)
- [Access and equity](ACCESS.md)
- [Worked examples](EXAMPLES.md)
- [Field records](FIELDS.md)
- [Audience guidance](AUDIENCES.md)
- [Results](RESULTS.md)
- [Verification](VERIFICATION.md)
- [Model](model.mjs) and [test suite](test_model.mjs)

No actual clinical effect, patient records, clinical priority policy or deployment authorization.

## References

[^hc-e602]: Christiaans-Dingelhoff I, Smits M, Zwaan L, Lubberding S, van der Wal G, Wagner C. To what extent are adverse events found in patient records reported by patients and healthcare professionals via complaints, claims and incident reports? BMC Health Serv Res. 2011;11:49. https://doi.org/10.1186/1472-6963-11-49 ; https://pubmed.ncbi.nlm.nih.gov/21356056/ [E602](../../../../evidence/SOURCES.md#e602).
[^hc-e603]: International Working Group for Disease Monitoring and Forecasting. Capture-recapture and multiple-record systems estimation I: History and theoretical development. Am J Epidemiol. 1995;142(10):1047–1058. https://pubmed.ncbi.nlm.nih.gov/7485050/ [E603](../../../../evidence/SOURCES.md#e603).
[^hc-e604]: Brenner H. Use and limitations of the capture-recapture method in disease monitoring with two dependent sources. Epidemiology. 1995;6(1):42–48. https://doi.org/10.1097/00001648-199501000-00009 ; https://pubmed.ncbi.nlm.nih.gov/7888444/ [E604](../../../../evidence/SOURCES.md#e604).
