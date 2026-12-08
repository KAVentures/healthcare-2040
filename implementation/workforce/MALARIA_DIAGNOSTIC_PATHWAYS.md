# Malaria diagnostic pathways and accountable treatment

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.**

8 December 2026. Proposed implementation framework; not clinical treatment instructions. [Evidence review](../../research/evidence-reviews/2026-malaria-diagnostic-pathways.md).

## 1. Commission a complete service

WHO reports a substantial burden and resistance threats, alongside preventive progress. [^hc-e802] Preserve effective prevention, community access, medicine supply and qualified care. Do not divert resources to AI merely because automation is technically feasible.

| Comparator | Service configuration | Evaluation |
|---|---|---|
| A | Existing care with protected necessary services | Baseline access and outcomes |
| B | Strengthened conventional testing, clinical review and medicine availability | Non-AI pathway improvement |
| C | B plus locally validated automated microscopy for a defined use | Incremental benefit against a functioning comparator |
| D | C plus bounded workflow assistance for unresolved results and stock management | Separate coordination contribution |

Cochrane evidence supports conventional community testing over clinical diagnosis for appropriate prescribing but identifies antibiotic-use counterevidence. [^hc-e803] Do not withhold appropriate testing or care for research comparisons. A negative result is not a diagnosis of a different illness. Local qualified leaders determine applicable escalation, testing, treatment and referral requirements.

## 2. Clinical and laboratory ownership

| Stage | Owner | Required record and fallback |
|---|---|---|
| Prevention | Public health programme | Delivery, eligibility and supply; no substitution of detection for prevention |
| First contact | Qualified local care team | Clinical concern, urgency, identity and accessibility; bypass technology for urgent needs |
| Specimen | Laboratory or authorized community worker | Collection and quality, identity, test type and actual result; invalid remains unresolved |
| Automated read | Approved laboratory configuration | Version, image quality, output and limitations; no inferred species or density |
| Review | Qualified clinical and laboratory team | Discordance, relevant other diagnoses and approved plan; named fallback |
| Treatment linkage | Clinical team and pharmacy | Appropriate treatment available, actual receipt and clinical responsibility |
| Follow-up | Named receiving service | Unresolved obligations, worsening illness and referral completion |
| Surveillance | Public health team | Aggregate denominators, reporting completeness and resistance monitoring under local rules |

EasyScan site variation and miLab's species and density limitations justify separate gates for each intended function. [^hc-e804][^hc-e805] No autonomous drug selection, severity classification or discharge based solely on a device score.

## 3. Technical design

Keep specimen identifiers, timestamps, quality flags, raw authorized images, software build, configuration, intended population and clinical interpretation separate. A missing or unreadable image is not a negative result. Maintain role-based access, audit, offline queues, acknowledgement and duplicate reconciliation. Verify reagent, stain, consumable and power availability; test maintenance and vendor exit. Preserve the conventional pathway during device failure.

Use versioned quality controls and local reference samples spanning positive, negative, low-density, mixed and artefact-rich specimens. Separately evaluate operator review, detection, species, density and processing time. Never assume a later model or specimen type inherits prior validation. Ensure urgent clinical evaluation is not delayed while resolving a device result. Clinical and laboratory experts define thresholds, review criteria and scope under local rules.

## 4. Illustrative capacity sensitivity

Synthetic example only: 2,000 tests per month, 20% reference-positive, assumed sensitivity 90%. With specificity 85%, expect 360 true positives, 40 false negatives, 240 false positives and 1,360 true negatives. Positive predictive value is 60%. With specificity 52% at the same assumed sensitivity, expect 768 false positives and 1,128 total positives; positive predictive value is approximately 31.9%. These are constructed scenarios, not performance estimates from E804, whose strata have different sensitivities and populations.

If an approved service requires 10 minutes of additional review per positive result, the scenarios require 100 and 188 qualified hours, respectively, before reviewing invalids, negatives of clinical concern, actual treatment and ordinary workload. A 150-hour allocation cannot support the second scenario under these assumptions. Do not silently relax clinical requirements to fit a budget; investigate specimen quality, comparator performance, staffing and narrower validated scope.

## 5. Economics, equity and evaluation

Compare incremental cost per additional appropriately managed patient and meaningful outcomes. Include equipment, maintenance, consumables, quality assurance, training, electricity, transport, clinical review, alternative testing, medicines, referral and household costs. Keep prevention budgets, receiving capacity and non-digital access visible. Do not count diagnostic throughput or fewer microscope reads as savings without measuring released resources and resulting care.

Prospectively record all eligible contacts, completed and invalid tests, reference ascertainment, clinical interpretation, appropriate treatment, delays, antibiotic use, serious outcomes and access by site and population. Use matched resource comparators and prespecified missing-outcome sensitivity. Establish a separate clinical performance gate for species and density; do not use aggregate detection to waive either. Report harms and uncertainty, including missed disease and treatment of other illnesses.

## 6. Implementation sequence

Days 1–30: map actual bottlenecks, prevention commitments, current applicable guidance, patient/community input and local clinical ownership.

Days 31–60: verify device configuration and specimen workflow, maintenance, supply, conventional fallback, consent and comparator; run proposed downtime and quality-control drills.

Days 61–100: supervised limited pilot only after local approval; reconcile failed tests and referrals; review safety and workload.

Months 4–12: comparative outcomes, economic and equity evaluation, independent appraisal, and decision to narrow, stop or scale.

Toward 2040: integrate validated diagnostic tools into resilient locally governed services, while retaining prevention and treatment capacity. The ambition is fewer avoidable illnesses and deaths, not universal deployment of one device.

## References

[^hc-e802]: World Health Organization. New tools saved a million lives from malaria last year but progress under threat as drug resistance rises. 4 December 2025. https://www.who.int/news/item/04-12-2025-new-tools-saved-a-million-lives-from-malaria-last-year-but-progress-under-threat-as-drug-resistance-rises [Canonical E802](../../evidence/SOURCES.md#e802). Official HTML checked 2026-12-08; World malaria report 2025 estimates refer to 2024. The 2026 report was scheduled for 9 December 2026 and not yet available at extraction (https://www.who.int/teams/global-malaria-programme/reports/world-malaria-report-2026). No estimate of AI-attributable benefit.

[^hc-e803]: Adding rapid diagnostic tests to community-based programmes for treating malaria. Cochrane Database Syst Rev. 2022; CD009527. https://www.cochrane.org/evidence/CD009527_does-adding-rapid-diagnostic-tests-community-based-malaria-programmes-improve-treatment-people ; https://pubmed.ncbi.nlm.nih.gov/36073718/ [Canonical E803](../../evidence/SOURCES.md#e803). Official Cochrane full abstract inspected 2026-12-08; direct PubMed blocked. Search through 14 September 2021; eight studies. Review-reported outcome-specific certainty, not independent appraisal here. Conventional rapid testing, not AI.

[^hc-e804]: Field evaluation of the diagnostic performance of EasyScan GO: a digital malaria microscopy device based on machine-learning. Malar J. 2022;21:122. https://doi.org/10.1186/s12936-022-04146-1 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC9004086/ [Canonical E804](../../evidence/SOURCES.md#e804). Primary PMC HTML, results and discussion inspected 2026-12-08. Hold-out slides, site-level slide-quality variation, distinct detection/species/quantification measures; not a treatment-outcome trial. Full methods, funding and independent appraisal pending.

[^hc-e805]: Hawaria D, Ewnetu Y, Kamugisha H, et al. Artificial Intelligence–Supported Automated Microscopy for Malaria Diagnosis: A Multicenter Study. Clin Infect Dis. 2026. https://doi.org/10.1093/cid/ciag484 ; https://pubmed.ncbi.nlm.nih.gov/42814025/ [Canonical E805](../../evidence/SOURCES.md#e805). Primary PubMed and publisher HTML Methods, Tables 2–4, Discussion and funding inspected 2026-12-08. Three sites in Ethiopia and Ghana, 2,201 samples. Manufacturer Noul funded study and compensated expenses of one author; authors reported no conflicts. Table 2 and prose disagree on some P. vivax denominators and percentages; malformed intervals; no inferred correction. Mixed infections not directly reported, quantification underestimated; not powered for differences among diagnostic tools.
