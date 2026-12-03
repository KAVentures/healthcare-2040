# Multisource patient safety surveillance: from detected signals to verified prevention

Research increment, 4 December 2026. A proposed implementation and evaluation package, not a validated clinical system or authorization to deploy one.

The ability of an AI-native health system to identify its own failures must improve alongside its clinical capability. Increasing the number of incident reports, however, may reflect easier detection rather than increasing harm; fewer reports may reflect suppressed reporting rather than improved care. Safety surveillance should not confuse incident discovery, independent adjudication, immediate restoration, preventive action and patient outcome.

The selected evidence spans patient interviews, Swedish hospital record review, systematic comparisons of incident reporting and trigger tools, a randomized patient-feedback programme, and a narrow LLM-based EMS detection evaluation.[^hc-e562][^hc-e563][^hc-e564][^hc-e565][^hc-e566][^hc-e567][^hc-e568] The evidence supports testing complementary measurement mechanisms; it does not establish that a broad AI surveillance system prevents harm.

## Deliverables

- [Evidence and extraction](EVIDENCE.md); [structured claims](extraction.json)
- [Prospective comparative protocol](PROTOCOL.md); [estimands and verification](ESTIMANDS.md)
- [Operational service contract](CONTRACT.md); [privacy and reporting culture](PATIENT_AND_STAFF.md)
- [Implementation roadmap](IMPLEMENTATION.md); [response and corrective actions](RESPONSE.md)
- [Swedish pilot adaptation](SWEDEN_PILOT.md); [economic evaluation](ECONOMICS.md)
- [Field records](FIELD_RECORD.md); [review and falsification](REVIEW.md)
- [Worked cases](SCENARIOS.md); [synthetic measurement and workload model](MODEL.md), [code](model.mjs), [tests](test_model.mjs), [summary](summary.json)

This complements [closed-loop handoffs](../closed-loop-handoffs/README.md), [attention budgets](../attention-budget/README.md) and [clustered verification](../deimplementation/clustered-verification/README.md). Local clinical leadership, data protection, patient partners and independent review must approve the actual scope, indications, deadlines and safety thresholds.

## References

[^hc-e562]: Weissman JS, Schneider EC, Weingart SN et al. Comparing patient-reported hospital adverse events with medical record review: do patients know something that hospitals do not? Ann Intern Med. 2008;149:100–108. https://doi.org/10.7326/0003-4819-149-2-200807150-00006 ; https://pubmed.ncbi.nlm.nih.gov/18626049/ [Source record E562](../../../evidence/SOURCES.md#e562).

[^hc-e563]: Rutberg H, Borgstedt Risberg M, Sjödahl R, Nordqvist P, Valter L, Nilsson L. Characterisations of adverse events detected in a university hospital: a 4-year study using the Global Trigger Tool method. BMJ Open. 2014;4:e004879. https://doi.org/10.1136/bmjopen-2014-004879 ; https://pubmed.ncbi.nlm.nih.gov/24871538/ [Source record E563](../../../evidence/SOURCES.md#e563).

[^hc-e564]: Hibbert PD, Molloy CJ, Schultz TJ, Carson-Stevens A, Braithwaite J. Comparing rates of adverse events detected in incident reporting and the Global Trigger Tool: a systematic review. Int J Qual Health Care. 2023;35:mzad056. https://doi.org/10.1093/intqhc/mzad056 ; https://pubmed.ncbi.nlm.nih.gov/37440353/ [Source record E564](../../../evidence/SOURCES.md#e564).

[^hc-e565]: Lawton R, O'Hara JK, Sheard L et al. Can patient involvement improve patient safety? A cluster randomised control trial of the Patient Reporting and Action for a Safe Environment (PRASE) intervention. BMJ Qual Saf. 2017;26:622–631. https://doi.org/10.1136/bmjqs-2016-005570 ; https://pubmed.ncbi.nlm.nih.gov/28159854/ [Source record E565](../../../evidence/SOURCES.md#e565).

[^hc-e566]: Musy SN, Ausserhofer D, Schwendimann R, Rothen HU, Jeitziner MM, Rutjes AWS, Simon M. Trigger Tool–Based Automated Adverse Event Detection in Electronic Health Records: Systematic Review. J Med Internet Res. 2018;20:e198. https://doi.org/10.2196/jmir.9901 ; https://pubmed.ncbi.nlm.nih.gov/29848467/ [Source record E566](../../../evidence/SOURCES.md#e566).

[^hc-e567]: Gutiérrez-Mendoza LM, Manias E, Nicholson P. Predictive values of trigger tools for identifying adverse events in hospitalized patients using a medical record review: a systematic review. Int J Qual Health Care. 2025;37:mzaf119. https://doi.org/10.1093/intqhc/mzaf119 ; https://pubmed.ncbi.nlm.nih.gov/41206520/ [Source record E567](../../../evidence/SOURCES.md#e567).

[^hc-e568]: Trujillo D, Wang D, Bahr N, Yi-Jin Hsieh T, Cho B, Meckler G et al. A medically grounded LLM agent–based tool to detect patient safety events in medical records. PLOS Digit Health. 2026;5:e0001174. https://doi.org/10.1371/journal.pdig.0001174 ; https://pubmed.ncbi.nlm.nih.gov/42752617/ [Source record E568](../../../evidence/SOURCES.md#e568).
