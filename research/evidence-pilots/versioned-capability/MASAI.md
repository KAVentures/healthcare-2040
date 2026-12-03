# MASAI: an endpoint ladder for actual clinical deployment evidence

Bounded indexed-primary extraction, 3 December 2026. A specific human-plus-AI mammography screening workflow in Sweden, not a general-purpose LLM or autonomous treatment intervention. Direct full-text opening of the primary 2026 article failed. No independent appraisal or current clinical recommendation.

## Trial-family reconciliation

The 2023 prespecified safety analysis [^e467], 2025 screening-performance analysis [^e468] and 2026 interval-cancer report [^e026] are reports from the same randomized MASAI study. The 2023 analysis covered an earlier enrolled subset. Do not sum sample sizes or meta-analyze these publications as independent trials.

| Report | Endpoint domain | Interpretation |
|---|---|---|
| 2023 | Early screening performance and reading workload | Interim safety analysis; not later interval-cancer endpoint |
| 2025 | Full-cohort screening detection, recalls, workload | Intermediate screening and resource indicators |
| 2026 | Interval-cancer incidence and sensitivity/specificity | Protocol-defined primary endpoint and secondary accuracy outcomes |

Recruitment 12 April 2021–7 December 2022; randomized 53,052 intervention and 52,882 control (105,934 total), 19 excluded. The 2025 analysis included 53,043 and 52,872 respectively. [^e468][^e026]

## Separate outcome extraction

| Outcome | AI-supported | Standard double reading | Source |
|---|---:|---:|---|
| Detected cancers | 338 | 262 | 2025 [^e468] |
| Recalls | 1,110 | 1,027 | 2025 [^e468] |
| Screening detection per 1,000 (rounded) | 6.4 | 5.0 | 2025 [^e468] |
| Number of screen readings | 61,248 | 109,692 | 2025 [^e468] |
| Interval cancers per 1,000 | 1.55 | 1.76 | 2026 [^e026] |
| Sensitivity | 80.5% | 73.8% | 2026 [^e026] |
| Specificity | 98.5% | 98.5% | 2026 [^e026] |

Reported interval-cancer ratio 0.88 (95% CI 0.65–1.18), meeting the prespecified 1.20 noninferiority margin; superiority was not established. The sensitivity comparison had P=0.031. The reported reading workload reduction in the 2025 report was 44.2%. [^e026][^e468] Neither a reduction in readings nor a higher detection rate alone establishes improved mortality, lifetime benefit, overdiagnosis balance, or cash savings.

## Research transfer to Healthcare 2040

This is a valuable example of a task-specific workflow evaluated against an actual ordinary clinical comparator, with follow-up beyond initial detection. It does not justify replacing a clinician with a general-purpose model or using the same threshold for another screening programme. Local equipment, actual product release, reading process, screening criteria, interval definitions, patient populations, downstream diagnostics, treatment, clinical authority and quality assurance must be verified.

A proposed study of implementation should separate reading workload from actual radiologist time, review, consensus work, recalls, diagnostic resources, downstream treatment and patient outcomes. Account for additional detected lesions and diagnostic work, not simply the number of fewer reads. See [prospective protocol](PROTOCOL.md).

## References

[^e467]: Lång et al. Artificial intelligence-supported screen reading versus standard double reading in the Mammography Screening with Artificial Intelligence trial (MASAI): a clinical safety analysis. Lancet Oncology (2023). https://doi.org/10.1016/S1470-2045(23)00298-X ; https://pubmed.ncbi.nlm.nih.gov/37541274/ [E467](../../../evidence/SOURCES.md#e467).
[^e468]: Hernström et al. Screening performance and characteristics of breast cancer detected in the Mammography Screening with Artificial Intelligence trial (MASAI). Lancet Digital Health (2025). https://doi.org/10.1016/S2589-7500(24)00267-X ; https://pubmed.ncbi.nlm.nih.gov/39904652/ [E468](../../../evidence/SOURCES.md#e468).
[^e026]: Gommers et al. Interval cancer, sensitivity, and specificity comparing AI-supported mammography screening with standard double reading without AI in the MASAI study. Lancet (2026). https://doi.org/10.1016/S0140-6736(25)02464-X ; https://pubmed.ncbi.nlm.nih.gov/41620232/ [E026](../../../evidence/SOURCES.md#e026).

References describe one trial family. Full appraisal and correction status remain outstanding.
