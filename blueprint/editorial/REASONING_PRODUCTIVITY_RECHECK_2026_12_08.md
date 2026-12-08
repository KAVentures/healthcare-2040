# Core recheck: reasoning quality, clinician time and realized capacity

**Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance.** 8 December 2026. Targeted extraction and proposed evaluation design, not independent review or clinical authorization.

## Findings and retrieval scope

C026 concerns the 2025 management-reasoning trial (NCT06208423), not the separate 50-physician diagnostic-reasoning trial (C013, C576). The primary publisher's indexed abstract and University of Minnesota institutional reproduction agree: 92 physicians were randomized, the rubric improvement was 6.5 percentage points (95% CI 2.7–10.2), and the secondary difference in time was +119.3 seconds (95% CI 17.4–221.2). The comparison with standalone GPT-4 was −0.9 points (95% CI −9.0 to 7.2), not proof of equivalence or superiority of autonomous practice. The vignettes are simulated, and the scoring rules and full study analyses still require independent appraisal. A publisher correction is indexed under PMID 39962288; the indexed publisher text concerns contribution footnotes, but the complete correction and direct full article were inaccessible. The source should be checked against the current version before release.[^hc-e090]

C003 and C005 concern the same observational scribe cohort, not two independent studies. The indexed primary publisher and PubMed records agree on 8,581 clinicians, including 1,809 adopters, across five centers. The difference-in-differences analysis reported 13.4 fewer EHR minutes (95% CI 9.1–17.7) and 16.0 fewer documentation minutes (95% CI 13.7–18.3) per eight scheduled patient hours, and 0.49 additional weekly visits (95% CI 0.17–0.81). Outside-work-hours EHR time did not show a significant change. Documentation time overlaps total EHR time; do not sum them, or divide weekly visits by minutes normalized to a scheduled eight hours to infer a conversion rate. Adoption and use intensity were not randomly assigned. Full publisher and PMC access were blocked; causal assumptions, event-study diagnostics, site effects, subgroup analyses and published correspondence require independent appraisal.[^hc-e003]

## Proposed commissioning design

A service should compare an approved AI workflow against a credible conventional alternative. A useful evaluation should not assume that faster work, better rubric scores or more visits are interchangeable.

| Decision domain | Predefined measure | Interpretation boundary |
|---|---|---|
| Reasoning quality | Material decision errors, omissions, appropriate uncertainty, blinded independent adjudication | Vignette scores do not establish clinical benefit |
| Time | Entire episode, including preparation, verification, correction, coordination and deferred work | Distinguish paid hours, unpaid work and staff roles |
| Care capacity | Appropriate completed episodes per eligible population, waits and abandonment | Do not equate visits with completed care |
| Staff experience | Validated workload and wellbeing measures, retention and work outside hours | A short-term time measure does not establish wellbeing |
| Patient experience | Comprehension, meaningful involvement, safety, access and care continuity | Do not infer experience from uptake |
| Economics | Implementation, licensing, review, escalation and receiving service costs; opportunity costs | Time released is not necessarily a cash saving |

### Illustrative capacity conversion, not a forecast

Consider a fictional clinic that releases 100 clinician-hours over a defined period after accounting for review and corrections. If 30 hours are used for better conversations, 20 for staff recovery and education, and 50 for additional visits, only the last 50 are offered to the capacity pathway. If appropriate visits require a clinician and another scarce resource, that other resource may cap completion. A simple example: 50 clinician-hours at 30 minutes per visit could support 100 additional encounters, but if the receiving team can support only 60, the pathway is capped at 60 before other constraints. These numbers are illustrative assumptions, not study estimates, and do not imply that the remaining hours are wasted. Avoid double-counting the same hours in productivity, cost savings and patient-benefit projections.

### Decision rules

Predefine the primary clinical outcome, plausible meaningful effect, acceptable harm threshold and resource opportunity cost. A slower workflow may justify adoption if the additional benefit and capacity implications warrant it. A faster workflow that worsens safety or transfers unmanageable work should not be scaled simply on a time metric. Monitor the distribution of effort, rather than only the mean, and explicitly evaluate complex cases and underserved groups. Any permitted clinical scope requires applicable authorization, local evidence and a responsible receiving service.

The new passages in all three manuscripts are grounded in E003 and E090. The canonical ledger now records secondary time and standalone comparison as C577 and nonadditive total EHR and outside-hours observations as C578. Both have independent-review assignments and generated release packets. No independent appraisal or new causal clinical estimate is asserted.

## References

[^hc-e090]: Goh E, Gallo RJ, Strong E, et al. GPT-4 assistance for improvement of physician performance on patient care tasks: a randomized controlled trial. Nat Med. 2025;31:1233–1238. https://doi.org/10.1038/s41591-024-03456-y ; https://pubmed.ncbi.nlm.nih.gov/39910272/ ; https://experts.umn.edu/en/publications/gpt-4-assistance-for-improvement-of-physician-performance-on-pati/ ; correction https://doi.org/10.1038/s41591-025-03586-x [Source record E090](../../evidence/SOURCES.md#e090). Institutional reproduction of primary abstract directly opened; publisher-indexed primary results and direct PubMed correction metadata checked.

[^hc-e003]: Rotenstein LS, Holmgren AJ, Thombley R, et al. Changes in Clinician Time Expenditure and Visit Quantity With Adoption of Artificial Intelligence–Powered Scribes: A Multisite Study. JAMA. 2026;335(16):1408–1417. https://doi.org/10.1001/jama.2026.2253 ; https://pubmed.ncbi.nlm.nih.gov/41920565/ [Source record E003](../../evidence/SOURCES.md#e003). Indexed primary publisher and PubMed findings checked; direct full text blocked.
