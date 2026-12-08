# Three-edition reading routes and targeted endpoint recheck

6 December 2026 | Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance. This is a bounded editorial and source-support check, not independent peer review, systematic review, formal grading of certainty or final publication approval.

## Why this increment matters

The manuscripts have expanded into a large reference collection. The opening ten numbered chapters still provide the narrative for each audience. Preserve detailed research but allow readers to distinguish the core argument from supporting material. The new navigation links do not shorten, delete or hide any research. Actual reader testing, accessible rendering and final editorial consolidation remain required.

A second issue is that the strongest clinical case for acceleration depends on comparing like endpoints. A successful screening pathway, a diagnostic reasoning score and a real-world treatment outcome are three different questions. Do not rank their effect sizes as though they measure the same benefit.

## Targeted evidence recheck

| Claim and source | What was verified | What remains unresolved |
|---|---|---|
| C029 / E107: ACCESS | Indexed primary abstract: 164 participants aged 8–21 randomized at an academic pediatric diabetes center. Completion 100% of intervention group (n=81; 95% CI 95.5–100%) and 22% of conventional referral/education group (n=83; 95% CI 14.2–32.4%). Publisher-indexed bibliographic identity confirmed.[^hc-e107] | Direct publisher and PubMed page access blocked. Detailed follow-through denominator, downstream treatment, longer-term visual outcomes, external validity and independent appraisal not established here. |
| C013 / E038: diagnostic reasoning | Direct PubMed abstract: 50 physicians, up to six vignettes in 60 minutes; randomized access to LLM plus conventional resources versus conventional resources. Primary adjusted difference +2 percentage points (95% CI −4 to +8). Standalone LLM comparison exploratory, +16 points versus conventional-resource group (95% CI +2 to +30).[^hc-e038] | Not a patient trial or randomized comparison of autonomous service against clinicians. Full-text critical appraisal, task-level bias and transfer to clinical outcomes pending. |
| C006 / E006: primary care | Indexed primary abstract and publisher methods/results: pragmatic cluster-randomized study across 16 Kenyan primary care facilities; expert-adjudicated 14-day treatment-failure composite; no statistically significant reduction reported.[^hc-e006] | Direct primary HTML access blocked. Re-extraction of the adjusted model, complete denominators, missing outcomes, cluster allocation and detailed adverse-event estimates deferred. A nonsignificant result is not proof of equivalence or universal safety. |

## Translation into the three editions

- Policymakers: retain quantified ACCESS result but specify age and uncertainty; clarify randomized versus exploratory comparisons in the diagnostic reasoning study. Use actual patient outcomes and resource accounting in procurement decisions.
- Professionals: explicitly distinguish assisted clinical-vignette reasoning from independent real-world practice; identify the population and comparator for screening. Evaluate the pathway as well as the model.
- Public: clarify the age range of ACCESS participants. Continue explaining why favorable access outcomes and unchanged clinical outcomes can coexist in different studies.

These studies motivate different next actions. The screening study supports examining a particular access-barrier mechanism in an appropriate local pathway. The reasoning study supports testing workflow and interface designs rather than assuming that access alone improves decisions. The primary-care trial supports serious comparative outcome evaluation, including null results. None alone supports routine unrestricted clinical autonomy.

## Proposed local comparative evaluation matrix

| Question | Appropriate comparator | Primary evaluation | Separate balancing measures |
|---|---|---|---|
| Can an eligible screening service reduce unmet need? | Existing referral and education; strengthened conventional access where feasible | Appropriate screening completed among eligible patients | Imageability, false findings, referral capacity, follow-through and visual outcomes |
| Can assistance improve reasoning? | Existing resources and an optimized conventional workflow | Prespecified reasoning assessment in controlled tasks, then clinical evaluation | Review time, harmful advice acceptance, disagreement, actual patient outcomes |
| Can support improve primary-care outcomes? | Routine service with comparable implementation attention | Prespecified meaningful patient outcome, including uncertainty and missingness | Safety, reattendance, resource use, access, subgroup outcomes |
| Can an alternative architecture preserve benefits when versions change? | Current approved version and conventional fallback | Version-specific clinical and operational outcomes | Unresolved obligations, downtime, access and transition cost |

Do not choose a comparator solely because it is weak. Do not silently substitute task metrics when a primary patient endpoint is null. A positive service result does not eliminate the need for local authorization and evaluation.

## Structural reference audit

Executed on the three working manuscripts fetched at Git base `c18efa8513ef5f2a2ca29576c1770e35cf0549ac` with the changes in this increment applied in memory. A lexical scan counted named Markdown footnote definitions and compared them against non-definition usages. It did not assess the scientific validity of all cited claims or validate a rendered publication.

| Edition | Distinct definitions | Unresolved labels | Duplicate definitions | Unused labels |
|---|---:|---:|---:|---:|
| Policymakers | 261 | 0 | 0 | 0 |
| Professionals | 138 | 0 | 0 | 0 |
| Public | 111 | 0 | 0 | 0 |

The ten core chapter anchors in each manuscript were constructed from existing unique numbered headings. GitHub rendering and reader accessibility were not independently tested. A source may be syntactically valid yet fail to support a sentence. This check is not a comprehensive citation-completeness audit.

## References

[^hc-e006]: Agweyu A et al. Generative AI-enabled clinical decision support system in primary care: a pragmatic, cluster-randomized trial. Nature Medicine. 2026;32:3032–3039. https://doi.org/10.1038/s41591-026-04503-6. [Canonical E006](../../evidence/SOURCES.md#e006). Publisher-indexed primary abstract and methods/results passages checked 2026-12-06; direct publisher, PubMed and PMC access blocked. Independent full-text appraisal pending.

[^hc-e038]: Goh E et al. Large Language Model Influence on Diagnostic Reasoning: A Randomized Clinical Trial. JAMA Network Open. 2024;7(10):e2440969. https://doi.org/10.1001/jamanetworkopen.2024.40969. [Canonical E038](../../evidence/SOURCES.md#e038). PubMed bibliographic record and abstract directly opened and checked 2026-12-06. Independent full-text appraisal pending.

[^hc-e107]: Autonomous artificial intelligence increases screening and follow-up for diabetic retinopathy in youth: the ACCESS randomized control trial. Nature Communications. 2024;15:421. https://doi.org/10.1038/s41467-023-44676-z. [Canonical E107](../../evidence/SOURCES.md#e107). Indexed primary abstract and publisher metadata checked 2026-12-06; direct PubMed and publisher opening blocked. Independent full-text appraisal pending.


## Subsequent primary full-text retrieval — 8 December 2026

The ACCESS entry above records the historical 6 December access limitation. See [the full-text recheck](ACCESS_FULL_TEXT_RECHECK_2026_12_08.md) for the corrected primary analysis denominator, secondary follow-through and cross-edition updates. Independent appraisal remains pending.

See the [subsequent core anchor recheck](CORE_ANCHOR_RECHECK_2026_12_08.md) for restored access to the primary Kenyan abstract and diagnostic-vignette full HTML, precise denominators and time-analysis discrepancy. Historical access statements above are retained as historical.
