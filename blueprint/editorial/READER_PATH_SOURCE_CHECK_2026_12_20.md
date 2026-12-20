# Reader-path source check — 20 December 2026

AI-assisted check of the sources cited in the reader path: the central argument, the three core editions and the US policy companion. This is not independent human review and assigns no certainty grades. Checks used published abstracts, publisher and registry pages, official agency pages and reputable secondary reports reachable from the web. Full texts behind paywalls and some PubMed records could not be opened; those cases are recorded as access limitations.

## Scope

- 101 cited items: 30 source-register entries and about 70 inline links. Some are the same paper cited twice.
- **Checked:** every item that carries a specific figure, date or legal status.
- **Not checked:** pointer citations that only send the reader to a resource, with no figure attached (for example "use the CMS Physician Fee Schedule", the WHO and IMDRF guidance documents, the Japan, Maharashtra and Kenya programme pages, and HRSA shortage-area data).

## Corrections made in this revision

| Item | Problem | Change |
|---|---|---|
| CMS national health expenditure (US companion, core and extended) | Cited 2024 figures ($5.3 trillion, $15,474 per person, 18% of GDP, out-of-pocket 11%). The CMS fact sheet now reports 2025 data. | Updated to 2025: $5.7 trillion, $16,667 per person, 18.5% of GDP; private insurance 31%, Medicare 21%, Medicaid 18%, out-of-pocket 10%. The extended companion's budget-share example keeps its labelled 2024 price-year denominator. |
| E110, AI colonoscopy "38 RCTs with GRADE assessment" | The title matches a conference poster abstract (116P); the PubMed record could not be opened to confirm whether a full paper exists. | Policy core and EXPECTED_EFFECTS.md now also cite a peer-reviewed 2025 meta-analysis (Gastrointest Endosc; RR 1.20, 95% CI 1.14–1.27; no significant advanced-adenoma gain, PMID 39216648). E110 is kept but labelled in the full chapter. |
| E006, Kenyan trial (earlier in this branch) | Core editions quoted only the adjusted OR. | Raw rates 2.2% vs 2.0% added. |

## Confirmed

| Source | Figures checked |
|---|---|
| E107 ACCESS | 81/81 vs 22% completion; 16/25 follow-up within six months |
| E006 Kenyan trial | 9,691 enrolled; 102/4,693 vs 94/4,654; adjusted OR 0.77 (0.55–1.08) |
| E121 WHO–World Bank UHC report | 4.6 billion not fully covered in 2023 |
| E234 LungIMPACT | median time to CT 53 days in both arms; ratio 0.97 (0.93–1.02) |
| KFF May 2026 poll | 29% monthly AI use, 2,480 adults, up from 17% |
| E003 Rotenstein | 8,581 clinicians; 13.4 EHR and 16.0 documentation minutes per 8 patient hours; +0.49 visits/week |
| E037 Afshar | 66 practitioners; −0.36 hours/day on notes |
| E026 MASAI | interval cancers 1.55 vs 1.76 per 1,000; ratio 0.88 (0.65–1.18) |
| E468 MASAI workload | 44% fewer readings (44.2% not re-derived) |
| E852 multicountry trial | 249 physicians; +18.0 (12.7–23.2) Kenya, +10.7 Indonesia, +7.2 Netherlands; control without internet |
| E187 AI-ECG | 15,965 patients; 3.6% vs 4.3%; HR 0.83 (0.70–0.99) |
| E441 Epic Sepsis Model v1 | AUROC 0.63 |
| E853 Epic Sepsis Model v2 | PPV 0.13–0.26 |
| E090 Goh 2025 + correction | 92 physicians; +6.5 (2.7–10.2); +119.3 s (17.4–221.2); 178 vs 197 cases |
| E089 Pakistan trial | 58 completing physicians; 71.4% vs 42.6% |
| E265 Schmidt et al. | 36% clear AI preference; 44% among 51 high-quality studies |
| E260 HealthAdminBench | 135 tasks; 36.3% end-to-end; 82.8% subtask |
| E258 PhysicianBench | 62% of 16 and 73% of 22 action-execution failures were "wrote in note, not placed" |
| E177 Cochrane hospital at home | six-month mortality RR 0.88 (0.68–1.13) |
| Bangladesh TB CAD | specificity 74.3% (qXR) and 72.9% (CAD4TB) at 90% sensitivity |
| Thailand retinopathy | 7,651 patients; sensitivity 91.4%, specificity 95.4% |
| Maternity ultrasound | MAE 3.2 vs 3.0 days; difference 0.2 (−0.1 to 0.5), equivalent (manuscript's more precise values consistent) |
| CY 2027 Physician Fee Schedule final rule | released 4 November 2026, published 9 November, effective 1 January 2027 |
| OIG 2022 MA prior authorization | 13% of sampled denials met Medicare coverage rules; 250 denials, 15 organizations, June 2019 |
| WISeR | 1 January 2026 to 31 December 2031; six states; Original Medicare |
| FDA CDS guidance | issued 6 January and reissued 29 January 2026 |
| Section 1557 partial vacatur notice | OCR notice of the Tennessee v. Kennedy vacatur; Federal Register 2 June 2026; core protections remain |
| HRSA health centers | more than 32.7 million patients in 2025 |
| Medicaid hold-harmless period | announced 13 November 2026; through 30 June 2027; notice due 11 December; 30 states and DC opted in as of 11 December |

## Not verified (access or availability)

| Source | Reason |
|---|---|
| E039 Qazi, NEJM AI | Design confirmed (44 AI-literacy-trained physicians); the −14.0-point estimate was not visible in reachable sources |
| E089 adjusted difference | +27.5 (22.8–32.2) not visible; means confirmed |
| E292 Anthony et al. | PubMed blocked; direction consistent with other meta-analyses |
| South African CAD4TB evaluation | Study confirmed below the WHO 70% specificity target at 90% sensitivity; the exact 44.9% figure was not visible |
| India community retinopathy study | Not reached |
| E038 Goh 2024, E236 LOOP | Consistent with the published abstracts as known; not re-fetched in this session |
| HRSA rural hospital closures (152, 2010–2025) | Page not reached |
| CPT 92229 $46.76 figure; CMS-0062-P; PCCP guidance dates; EO 14365 | Not re-checked |
| Ohio and Indiana hold-harmless decisions (AP, 12 December) | AP report not reached. November reports said Ohio, Indiana and Kentucky would not use the option, so Ohio's reported reversal needs checking before release |

## Remaining blockers

Independent human source review of the scoped candidate is still required, including full-text checks of the items above that could not be reached.

## Merge review — 20 December 2026

A separate AI-assisted editorial pass confirmed the new CMS 2025 figures directly against the [CMS fact sheet](https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/nhe-fact-sheet), and the Makar et al. overall adenoma detection RR 1.20 (95% CI 1.14–1.27) against the [published article](https://doi.org/10.1016/j.gie.2024.08.033), whose supplementary figure 8 gives an advanced adenoma detection RR of 1.08 (95% CI 0.95–1.22). The direct, more readable voice is retained, with selected material qualifications restored (noninferiority vs identical outcomes, uncertain vs no benefit, erroneous vs error-free advice, scenario vs forecast, and plausible rather than demonstrated novelty). Overlapping meta-analyses are not independent replications. No independent review or clinical authorization follows.
