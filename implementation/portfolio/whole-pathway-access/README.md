# Whole-pathway access: turn usable capacity into completed care

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Research and implementation proposal, not a staffing recommendation, clinical triage policy, waiting-time standard, forecast or deployment authorization.

The [team capacity assurance package](../../workforce/team-capacity-assurance/README.md) examines whether qualified roles and shifts can accommodate a proposed workload. The [commissioning dossier](../commissioning-dossier/README.md) distinguishes implementation success from clinical outcomes. This companion asks whether the service actually converts usable capacity into timely appropriate care across multiple stages, rather than moving work into a different queue.

Historical conventional waiting-time interventions have heterogeneous and limited evidence: a 2015 Cochrane review of eight studies judged evidence low to very low and could not reach firm conclusions, although some access and referral redesign approaches showed promise.[^e698] NHS England provides service demand-and-capacity planning methods; its core model is expressly designed for relatively simple elective pathways.[^e035] OECD distinguishes waiting measures for people still on a list from measures tied to treatment, and identifies differences in the recorded starting point across systems.[^e161] These are relevant contexts, not measured benefits of AI.

- [Operational access and capacity playbook](PLAYBOOK.md)
- [Measurement and comparative evaluation protocol](MEASUREMENT.md)
- [Finite-horizon tandem queue model and results](MODEL.md), [executable](model.mjs) and [results](summary.json)
- [Incomplete completion-time evidence method](UNCERTAIN_TIME.md), [executable](uncertain-time.mjs) and [results](uncertain-time-summary.json)
- [Blank commissioning and access review record](REVIEW_RECORD.md)

The computational experiments use fictional finite cohorts and exact enumeration. No model contains a clinical prioritization rule, patient-specific advice, actual waiting-time data, staffing assumptions or efficacy estimates. Real prioritization and clinical escalation remain with appropriately authorized professionals.

## References

[^e698]: Ballini L, Negro A, Maltoni S, Vignatelli L, Flodgren G, Simera I, Holmes J, Grilli R. Interventions to reduce waiting times for elective procedures. Cochrane Database Syst Rev. 2015;(2):CD005610. https://doi.org/10.1002/14651858.CD005610.pub2. [Canonical E698](../../../evidence/SOURCES.md#e698). Official Cochrane full abstract, plain-language summary and PubMed abstract checked 2026-12-06. Eight heterogeneous studies, low to very low certainty, search through November 2013; no general or AI-specific effect established. Independent full-text appraisal pending.
[^e035]: NHS England. Demand and capacity models; demand and capacity core model. https://www.england.nhs.uk/ourwork/demand-and-capacity/service-level-demand-and-capacity-planning/models/ ; https://www.england.nhs.uk/ourwork/demand-and-capacity/service-level-demand-and-capacity-planning/models/demand-and-capacity-core-model/. [Canonical E035](../../../evidence/SOURCES.md#e035). Official core-model HTML description opened 2026-12-06; planning methodology for simple elective pathways, not efficacy evidence or a universal standard. Model workbook not examined.
[^e161]: OECD. Health at a Glance 2025: Waiting times. https://www.oecd.org/en/publications/health-at-a-glance-2025_8f9e3f98-en/full-report/waiting-times_3a1021fa.html. [Canonical E161](../../../evidence/SOURCES.md#e161). Official chapter and indexed definition/comparability text checked 2026-12-06; differing time origins and waiting-list versus treatment measures. Descriptive comparative context, not a causal AI effect.
[^e656]: Manski CF. Partial identification with missing data: concepts and findings. Int J Approx Reason. 2005;39(2–3):151–165. https://doi.org/10.1016/j.ijar.2004.10.006. [Canonical E656](../../../evidence/SOURCES.md#e656). Previously source-checked methodological background, not independent validation of these calculations.

Independent methodological and clinical review remains pending. These sources do not provide the fictional model inputs, clinical thresholds or a local authorization.
