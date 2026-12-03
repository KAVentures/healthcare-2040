# Bounded continuity evidence extraction

3 December 2026. Targeted searches for hospital downtime, neighboring emergency-department disruption, laboratory turnaround and safety-report analyses, and the official SAFER continuity resource. Not a systematic review. The 2023 and 2024 hospital reports were accessible through indexed primary excerpts; direct publisher and PMC opening failed. The laboratory report opened in full HTML, the incident study in PubMed abstract. The official guide resource and overview were identified through indexed HTML; its PDF contents were not reviewed.

## Regional spillover

E513 compares two EDs before and during a disruption affecting four neighboring hospitals in 2021. Mean daily ED volume changed from 218.4 to 251.4; visits leaving before assessment increased from 158 to 360 over the compared periods; median waiting-room duration rose from 21 to 31 minutes. These are associations within a historical setting. The aggregate outcomes have different denominators. [^e513]

E514 examines California hospital data from 2014–2020 using a two-stage difference-in-differences event-study design. In week two, the estimated changes at affected hospitals were -16.21% (95% CI -26.58 to -5.84) for ED visits and -16.62% (-31.28 to -2.00) for inpatient admissions. These are model-based estimates; do not treat them as raw counts or presume all displaced visits were received elsewhere. The studies do not isolate AI failure effects. [^e514]

## Laboratory completion versus actual delivery

E515 analyzes historical observations and interviews during electronic-record downtime. The authors report a 20-minute average increase (62%) in testing turnaround and a delay in 11 of 15 test types. Missing paper timestamps prevented measurement of actual result reporting. Both test-specific sample counts and published relative contrasts are stored in the extraction. Neither an analytical completion timestamp nor a printed result establishes a receiving clinician's access or action. [^e515]

## Incident-report selection

E516 identifies 76 downtime-related narratives within 80,381 safety reports; 37 concerned laboratory processes and 11 medication processes. Thirty-five described unavailable or unfollowed procedures and 21 described successful procedure execution. Report counts do not estimate clinical incidence: the denominator is safety reports rather than all patients or downtime exposures. The indexed figure caption identifies 79 categories; do not substitute that value for the 76 identified reports. [^e516]

## Official guidance context

The ASTP/ONC resource identifies contingency planning as a component of EHR resilience, including planned and unexpected loss of access. The landing page was updated May 6, 2026. This extraction did not appraise the detailed guide, applicability outside the United States or local legal compliance. [^e517]

## Review questions

Verify the full hospital articles, event-study denominators, model specification, uncertainty, time trends, diversion and actual outcomes. Review the laboratory measures and missingness, the full incident taxonomy, and current locally applicable contingency guidance. No rates are pooled or transported into the fictional model.

## References

[^e513]: Ransomware Attack Associated With Disruptions at Adjacent Emergency Departments in the US. JAMA Netw Open (2023). https://doi.org/10.1001/jamanetworkopen.2023.12270 [E513](../../../evidence/SOURCES.md#e513).
[^e514]: Ransomware Attacks, ED Visits and Inpatient Admissions in Targeted and Nearby Hospitals. JAMA. 2024;331:2129–2131. https://doi.org/10.1001/jama.2024.7752 [E514](../../../evidence/SOURCES.md#e514).
[^e515]: Larsen E et al. Continuing Patient Care during Electronic Health Record Downtime. Appl Clin Inform. 2019;10:495–504. https://doi.org/10.1055/s-0039-1692678 [E515](../../../evidence/SOURCES.md#e515).
[^e516]: Larsen E et al. Implications of electronic health record downtime: an analysis of patient safety event reports. JAMIA. 2018;25:187–191. https://doi.org/10.1093/jamia/ocx057 [E516](../../../evidence/SOURCES.md#e516).
[^e517]: ASTP/ONC. 2025 SAFER Guide: Contingency Planning. https://healthit.gov/resources/2025-safer-guide-contingency-planning/ [E517](../../../evidence/SOURCES.md#e517).
