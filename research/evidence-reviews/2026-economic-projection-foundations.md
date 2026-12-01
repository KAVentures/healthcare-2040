# Economic projections through 2040: what can and cannot be inferred

30 November 2026. Targeted review of official HTML and the existing evidence ledger. No national AI-adjusted fiscal forecast or independently appraised workforce model.

## Three different accounting questions

National health expenditure, public health spending and the operating expenditure of a service are not interchangeable. National accounts include multiple payers and service classes. Government or compulsory insurance spending has a narrower financing perimeter. An individual provider's cash budget can be affected by transfers that are not societal resource savings. The new simulation therefore begins at a fictional, explicitly defined service perimeter and cannot be multiplied by national expenditure.

The OECD 2025 model (E118, C033 and C125) projects public-source current expenditure using age groups and drivers including income, productivity, demography and technology. Its average real per-capita annual growth is 2.6% in the 2024–2045 base case, 2.3% with cost control and 2.7% under cost pressure. The base already includes a relative productivity improvement assumption of up to 10% by 2045. Do not layer an independently assumed AI productivity gain on top of it without resolving overlap. The 2024 report's 2040 base projection (C034/C079, overlapping source families) is a different vintage. Its 8.6%-of-GDP endpoint is not the earlier point of the 2025 projection's 8.4% in 2045. [^hc-e118][^hc-e119][^hc-e229][^hc-e230]

The November 2026 European report (E301) reproduces the 2024 Ageing Report baseline: public LTC expenditure increases from 1.7% to 2.6% of EU GDP between 2022 and 2070. This includes medical and social components of LTC, with important cross-country differences in formal and informal care. Current coverage and healthy-ageing assumptions matter. We do not quote the public healthcare endpoint because the chapter and executive summary differ in their rounded value; the underlying table requires reconciliation. [^hc-e301]

## A concrete Swedish reference point

Socialstyrelsen's announcement of 15 June 2026 (E219) describes staffing projections developed from 2023 staffing and organization. The 2040 figures are roughly 9,500–10,900 district nurses, 5,000–6,900 occupational therapists, 7,900–8,700 physiotherapists and 3,600–3,800 psychologists. An alternative mental-health staffing scenario reaches about 4,800 psychologists. These are counts of people, not necessarily full-time equivalents. The agency explicitly excludes future changes that cannot be measured in the existing evidence, including technology, working methods and responsibilities. [^hc-e219]

These figures are a reason to compare alternative service arrangements, not to subtract an AI automation percentage from the profession counts. Determine what work is clinically needed, which work can be reliably changed, what remains physically and professionally necessary, how adoption varies, and whether released time is actually usable. Measure recruitment, exits, hours and service capacity independently.

Sweden's SEK 719 billion current health expenditure in 2024 (C070/E216) and regional net healthcare cost of SEK 348.711 billion (C071/E217) have different perimeters. Neither is the base of an AI savings calculation. A defensible Sweden-specific projection needs a reconciled price year, population, actual staffing and costs by service, outcomes and explicit macroeconomic assumptions. [^hc-e216][^hc-e217]

## A projection research architecture

1. Reconstruct the ordinary-service baseline: demographics, appropriate need, arrivals, unmet need outside the list, work, exits, entrants, staffed physical resources, activity, expenditure and outcomes.
2. Model technological change as a task-specific scenario rather than a single national productivity coefficient. Distinguish readiness from actual adoption, and model review and rework.
3. Translate work requirements into capacity conditional on real staff and physical resources. Preserve unmet demand and age of unresolved cohorts.
4. Calculate actual funded availability and variable costs separately. Add transition, maintenance, assurance and receiving costs. Report cost per completion and total expenditure independently.
5. Where appropriate, attach independently estimated clinical outcome contrasts to a defined cohort and time horizon. If they do not exist, use visibly hypothetical sensitivity parameters or leave health outcomes unestimated.
6. Compare ordinary care improvement, rapid and uneven technology, constrained progress, and complementary capacity investment. Preserve the possibility that access expands while expenditure grows.

The new [projection laboratory](../simulations/projection-2040/README.md) implements a deliberately narrow annual model with fictional parameters. It is not a calibrated model of any country, health profession or disease. A larger computational model must first earn its empirical inputs; generating additional rows does not improve the evidence.

## Source boundaries

E118, E219 and E301 HTML opened; official SCB 2024 health-account summary rechecked through indexed text. No PDF examined, no Swedish report tables extracted, no clinical effect estimated, no national causal inference. Independent source and methods review pending. C125–C127 register projection statements rather than observed future outcomes. [^hc-e118][^hc-e219][^hc-e301]

## References

Source identities are reproduced from the canonical evidence register. Existing access and appraisal limitations are unchanged; this structural migration is not a new appraisal or a complete audit of uncited prose.

[^hc-e118]: OECD, Health at a Glance 2025: Health spending projections. https://www.oecd.org/en/publications/health-at-a-glance-2025_8f9e3f98-en/full-report/health-spending-projections_d3702f1a.html [Source record E118](../../evidence/SOURCES.md#e118).

[^hc-e119]: OECD, Fiscal Sustainability of Health Systems (2024): Long-term projections. https://www.oecd.org/en/publications/fiscal-sustainability-of-health-systems_880f3195-en/full-report/component-6.html [Source record E119](../../evidence/SOURCES.md#e119).

[^hc-e216]: Statistics Sweden. System of Health Accounts 2024, statistical release 31 March 2026. https://www.scb.se/en/finding-statistics/statistics-by-subject-area/national-accounts/national-accounts/system-of-health-accounts-sha/pong/statistical-news/system-of-health-accounts-2024/ [Source record E216](../../evidence/SOURCES.md#e216).

[^hc-e217]: Statistics Sweden. Costs by activity for regions, 2020–2024, corrected 28 April 2026. https://www.scb.se/hitta-statistik/statistik-efter-amne/offentlig-ekonomi/finanser-for-den-kommunala-sektorn/rakenskapssammandrag-for-kommuner-och-regioner/pong/tabell-och-diagram/kommun--och-regionsektorn-2024/kostnader-per-verksamhetsomrade-for-regioner-20202024-korrigerad-2026-04-28/ [Source record E217](../../evidence/SOURCES.md#e217).

[^hc-e219]: Socialstyrelsen. Prognosbaserade riktvärden för bemanning i primärvården 2040. https://www.socialstyrelsen.se/aktuellt/prognosbaserade-riktvarden-for-bemanning-i-primarvarden-2040/ [Source record E219](../../evidence/SOURCES.md#e219).

[^hc-e229]: OECD. Fiscal Sustainability of Health Systems: How to Finance More Resilient Health Systems When Money Is Tight? (2024). https://doi.org/10.1787/880f3195-en [Source record E229](../../evidence/SOURCES.md#e229).

[^hc-e230]: OECD. Long-term projections: Different paths to fiscal sustainability of health systems (2024). https://www.oecd.org/en/publications/fiscal-sustainability-of-health-systems_880f3195-en/full-report/component-6.html [Source record E230](../../evidence/SOURCES.md#e230).

[^hc-e301]: OECD/European Commission. Public expenditure projections for health and long-term care. Health at a Glance: Europe 2026, 25 November 2026. https://www.oecd.org/en/publications/health-at-a-glance-europe-2026_64707ff8-en/full-report/public-expenditure-projections-for-health-and-long-term-care_1867f208.html [Source record E301](../../evidence/SOURCES.md#e301).
