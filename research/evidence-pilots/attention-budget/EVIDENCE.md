# Targeted primary evidence extraction

Search date: 3 December 2026. Targeted searches: primary alert repetition and clinician acceptance; hard-stop alert randomized unintended consequences; hard-stop systematic review; ICU-tailored alerts randomized trial. Indexed publisher, PubMed and PMC text consulted; direct PubMed opens for three studies were blocked or empty. No comprehensive search, independent clinical appraisal or complete supplement extraction. Inclusion: relevant clinical workflow research with distinguishable outcomes and source identity. Exclusion: marketing, purely simulated effects, unverified statistics. No pooled effect.

| Claim | Design | Finding | Limitation |
|---|---|---|---|
| C245 | retrospective cohort | Among 112 primary-care clinicians, median within-clinician repeat proportions were 26.2% (IQR 16.5–35.1) for best-practice advisories and 31.8% (25.6–38.2) for drug interaction/allergy alerts.[^hc-e548] | Main-text Results and Table 1 context; abstract reverses the approximate alert categories. Repeats may be relevant; not measured false positives. |
| C246 | retrospective cohort | Acceptance of best-practice reminders was associated with lower acceptance as reminders per encounter and repeat proportion increased; the reported relative decreases were about 30% per additional reminder and 10% per five percentage point increase in repeat proportion.[^hc-e548] | Discussion and Results; association not causation or effect of generalized workload. Drug-alert floor effects; no demonstrated desensitization pattern. |
| C247 | randomized controlled trial | The desired order-response endpoint occurred after 111/194 intervention alerts and 20/148 control alerts. The trial ended early after four treatment-delay events in the intervention arm.[^hc-e549] | Primary abstract Results; alerts rather than unique patients, no comparative harm rate inferred. Adjusted odds ratio coding not resolved here. |
| C248 | systematic review | In the systematic review of 32 studies, 16 reported process outcomes alone and 11 described adverse events or unintended consequences.[^hc-e550] | Counts of studies, not patient risk; overlaps primary reports and reporting bias possible. |
| C249 | cluster randomized stepped-wedge trial | In nine Dutch ICUs, a tailored decision-support intervention reduced the adjusted high-risk drug-combination administration endpoint by 12% (95% CI 5–18%); unadjusted per-patient means per 1,000 administrations were 26.2 (SD 53.4; n=5,534) versus 35.6 (65.0; n=4,353).[^hc-e551] | Primary indexed abstract Findings; adjusted relative decrease distinct from crude means. No patient harm or AI effect established. |

## Evidence reconciliation

The ambulatory article's abstract and main text use opposite approximate category assignments for repeat proportions. Use the explicitly labeled main-text medians rather than silently harmonizing them.[^hc-e548] Do not treat repeated warnings as automatically unnecessary or acceptance as appropriate action.

The near-hard-stop trial's order-response numerator and denominator refer to alerts, not unique patients. Retain the early stopping signal without estimating a per-patient comparative adverse event rate. The reported adjusted odds ratio is not reproduced because outcome coding requires inspection.[^hc-e549]

The systematic review includes heterogeneous endpoints and possibly the preceding trial; confirm overlap before any synthesis. Eleven reports describing adverse events is not an eleven-of-thirty-two risk of harm in patients.[^hc-e550]

The ICU trial's adjusted relative change and crude means are not interchangeable. The study targeted high-risk combinations in a specific ICU context; its endpoint is medication administration, not independently adjudicated clinical injury. Transport requires local interaction definitions, baseline alerting, monitoring and response capacity.[^hc-e551]

## Independent review requirements

Retrieve complete primary reports and appendices; check allocation, exposure timing, adjusted-model specification, denominators, missing outcomes, contamination, harms, selective reporting and interaction-list transportability. Record trial-family and review overlap. For evidence of AI specifically, search separately for prospective model-based prioritization versus optimized deterministic control. Do not assign causal effect to an AI layer based on these older rule-based studies.

## References

[^hc-e548]: Ancker JS, Edwards A, Nosal S, Hauser D, Mauer E, Kaushal R. Effects of workload, work complexity, and repeated alerts on alert fatigue in a clinical decision support system. BMC Med Inform Decis Mak. 2017;17:36. https://doi.org/10.1186/s12911-017-0430-8 ; https://pubmed.ncbi.nlm.nih.gov/28395667/ [Source record E548](../../../evidence/SOURCES.md#e548).

[^hc-e549]: Strom BL, Schinnar R, Aberra F, Bilker W, Hennessy S, Leonard CE, Pifer E. Unintended effects of a computerized physician order entry nearly hard-stop alert to prevent a drug interaction: a randomized controlled trial. Arch Intern Med. 2010;170:1578–1583. https://doi.org/10.1001/archinternmed.2010.324 ; https://pubmed.ncbi.nlm.nih.gov/20876410/ [Source record E549](../../../evidence/SOURCES.md#e549).

[^hc-e550]: Powers EM et al. Efficacy and unintended consequences of hard-stop alerts in electronic health record systems: a systematic review. J Am Med Inform Assoc. 2018;25:1556–1566. https://doi.org/10.1093/jamia/ocy112 ; https://pubmed.ncbi.nlm.nih.gov/30239810/ [Source record E550](../../../evidence/SOURCES.md#e550).

[^hc-e551]: Bakker T, Klopotowska JE, Dongelmans DA et al. The effect of computerised decision support alerts tailored to intensive care on the administration of high-risk drug combinations, and their monitoring: a cluster randomised stepped-wedge trial. Lancet. 2024;403:439–449. https://doi.org/10.1016/S0140-6736(23)02465-0 ; https://pubmed.ncbi.nlm.nih.gov/38262430/ [Source record E551](../../../evidence/SOURCES.md#e551).
