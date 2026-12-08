# Hepatitis C: decentralized treatment and verified viral clearance

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.**

8 December 2026. Targeted extraction, not a systematic review, independent appraisal or clinical guideline. [Implementation companion](../../implementation/workforce/HEPATITIS_C_COMPLETED_CARE.md). Claims C543–C549, sources E806–E809.

## Question and search

Can moving diagnosis and treatment into accessible services improve meaningful outcomes, and what comparator must an AI-assisted service exceed? Targeted web searches for hepatitis C facilitated telemedicine randomized trial, rural peer-assisted telemedicine, mobile telemedicine viral clearance, WHO simplified delivery. Three distinct randomized cohorts and one dated official policy selected. No exhaustive database search, protocol registration, duplicate independent screening or pooled effect.

WHO supports decentralized and integrated testing and treatment, trained non-specialist teams, point-of-care RNA testing and reflex RNA testing.[^hc-e806] This is a policy anchor, not an outcome estimate.

## Comparative extraction

| Trial | Allocated | Initiation | Observed viral outcome | Important qualification |
|---|---|---|---|---|
| New York, 12 clusters [^hc-e807] | 290 vs 312 | 268 vs 126 | 246 vs 106 observed SVR | Imputed ITT: 90.3% vs 39.4%; log OR 2.9 (95% CI 2.0–3.5), adjusted for clustering/time |
| Oregon, seven counties [^hc-e808] | 100 vs 103 | 85 vs 13 | 63 vs 16 clearance; RR 4.06 (2.52–6.52) | Both arms received peer-supported pretreatment labs; spontaneous clearance included |
| New England, three counties [^hc-e809] | 75 vs 75 | 43 vs 20; RR 2.15 (1.41–3.28) | 28 vs 14 clearance; RR 2.00 (1.15–3.49) | Both groups received van-based harm-reduction services; 24 vs 16 clearance observations missing |

## Denominators and counterevidence

New York: the observed outcome difference is about 50.9 percentage points using randomized denominators (derived), not the adjusted log odds ratio. The model-based result uses multiple imputation; do not describe the 262 and 123 imputed counts as observed tests. The Results prose contains a discrepant 30.4% alongside 106 comparator cures; Table 2 and abstract give 106/312 (34.0%). Do not silently substitute the prose number.[^hc-e807]

Oregon: among initiators, clearance was 63/85 versus 10/13, with wide uncertainty; six referral-arm noninitiators cleared spontaneously. Recorded completion was 46/100 versus 9/103; therefore initiation, completion and clearance are not strictly nested in this dataset. Missing clearance data were 10/100 and 19/103; sensitivity analyses reported by authors remained positive. Abstract and table report varying initiation percentages, so retain counts. The trial does not separate reinfection from treatment failure. [^hc-e808]

New England: reported abstention from sharing injection equipment did not differ detectably (RR 0.95, 95% CI 0.68–1.32). The treatment-selected clearance comparison is not randomized. Missingness is substantial and unequal; lack of blinding matters for self-reported behavior. Insurance, language, clinical exclusions and selected geography restrict transport. [^hc-e809]

## Independent arithmetic sensitivity (not a reanalysis)

For a binary outcome with n randomized, y confirmed positive and m unobserved, the no-assumption proportion lies in [y/n,(y+m)/n] if remaining observations are confirmed negative. The difference bounds are [yA/nA−(yB+mB)/nB,(yA+mA)/nA−yB/nB]. For New England, this gives [−2/75,38/75], or roughly −2.7 to +50.7 percentage points: extreme outcome assignments permit reversal, despite a positive reported conservative ITT RR. This is a descriptive identification interval, not a confidence interval or a competing estimate adjusted for missingness or clustering. For Oregon the analogous bounds are 63/100−35/103 to 73/100−16/103, approximately +29.0 to +57.5 points, using reported missing counts. These calculations do not replace the authors' models or address measurement error.[^hc-e808][^hc-e809]

## Interpretation and next review

The intervention bundle and local comparator differ across trials; pooling here would falsely imply identical populations and estimands. The strongest common hypothesis is that bringing treatment to a service the patient can actually access can improve population-level clearance. No study here isolates AI, proves community-level elimination, or estimates an AI-attributable cost saving. An independent reviewer should retrieve supplements, assess stepped-wedge recruitment and missingness, confirm allocation and ascertainment procedures, multiplicity, financial conflicts and local transportability. Compare enhanced human service, simple workflow automation and AI-assisted coordination prospectively; include harms, patient choice and full downstream costs.

## Active-comparator and diagnostic-logistics update

Eckhardt and colleagues evaluated colocated conventional care against facilitated referral: 55/82 versus 19/83 achieved SVR12 within one year. Two participants allocated to accessible care were excluded from the reported analysis. The derived absolute difference is 44.2 percentage points; that is not an adjusted effect, nor evidence that colocated treatment is superior to telemedicine.[^hc-e810]

Trickey and colleagues synthesized 45 observational studies (64 arms). In the direct comparison subsets, testing uptake was uncertain (four studies; RR 1.11, 95% CI 0.89–1.38), whereas treatment uptake favored point-of-care testing (ten studies; RR 1.32, 95% CI 1.06–1.64). The review authors assessed certainty as low. Do not combine these different denominators, infer a cure effect or treat the related WHO annex as independent corroboration.[^hc-e811]

The corrected service comparison has at least four plausible arms: strengthened facilitated referral, colocated clinical care, facilitated telemedicine, and the same accessible service with bounded AI assistance. Point-of-care versus centralized specimen processing can be studied separately where both meet local clinical standards. Select comparisons according to local capacity, equipoise, patient preferences and feasible recruitment. Use an all-eligible service outcome as well as a prespecified randomized analysis, with adverse-event surveillance and documented ascertainment. No cross-trial causal comparison or independent appraisal is claimed.

## References

[^hc-e806]: World Health Organization. Updated recommendations on simplified service delivery and diagnostics for hepatitis C infection. Policy brief, 24 June 2022. ISBN 978-92-4-005269-7. https://www.who.int/publications/i/item/9789240052697 [Canonical E806](../../evidence/SOURCES.md#e806). Official HTML summary inspected 2026-12-08; PDF not inspected. Dated policy, not causal evidence.

[^hc-e807]: Talal AH, Markatou M, Liu A, et al. Integrated Hepatitis C–Opioid Use Disorder Care Through Facilitated Telemedicine: A Randomized Trial. JAMA. 2024;331(16):1369–1378. https://doi.org/10.1001/jama.2024.2452 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC10993166/ [Canonical E807](../../evidence/SOURCES.md#e807). Primary HTML abstract, Methods, Table 2 and model results inspected 2026-12-08. NCT02933970; 12-cluster stepped-wedge trial; observed versus multiply imputed outcomes distinct. Lead author disclosed commercial research support; supplementary methods and independent appraisal pending.

[^hc-e808]: Seaman A, Cook R, Leichtling G, et al. Peer-Assisted Telemedicine for Hepatitis C in People Who Use Drugs: A Randomized Controlled Trial. Clin Infect Dis. 2025. https://doi.org/10.1093/cid/ciae520 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11912958/ [Canonical E808](../../evidence/SOURCES.md#e808). Primary HTML abstract, Table 2, outcomes, discussion and conflicts inspected 2026-12-08. NCT04798521; 203 randomized; pretreatment labs before randomization. Numerators preferred over inconsistent displayed initiation percentages. Clearance includes spontaneous clearance. Independent appraisal pending.

[^hc-e809]: Friedmann PD, et al. Mobile Telemedicine for Treating Chronic Hepatitis C Among Rural People Who Inject Drugs: A Randomized Clinical Trial. JAMA Netw Open. 2026;9(1):e2555125. https://doi.org/10.1001/jamanetworkopen.2025.55125 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12836132/ [Canonical E809](../../evidence/SOURCES.md#e809). Primary HTML abstract, Methods, Results and Discussion inspected 2026-12-08; NCT05466331. Open-label, 150 randomized; missing outcomes treated as negative in conservative ITT; active comparator. Three primary outcomes; multiplicity and supplements await independent appraisal.

[^hc-e810]: Eckhardt B, Mateu-Gelabert P, Aponte-Melendez Y, et al. Accessible Hepatitis C Care for People Who Inject Drugs: A Randomized Clinical Trial. JAMA Intern Med. 2022;182(5):494–502. https://doi.org/10.1001/jamainternmed.2022.0170 ; https://pubmed.ncbi.nlm.nih.gov/35285851/ [Canonical E810](../../evidence/SOURCES.md#e810). Indexed primary journal and PMC text and PubMed abstract checked 2026-12-08; direct retrieval challenged. 167 randomized, two exclusions in accessible-care arm; reported ITT 82 versus 83. Conventional colocated care, not AI; full independent appraisal pending.

[^hc-e811]: Trickey A, Fajardo E, Alemu D, Artenie AA, Easterbrook P. Impact of hepatitis C virus point-of-care RNA viral load testing compared with laboratory-based testing on uptake of RNA testing and treatment, and turnaround times: a systematic review and meta-analysis. Lancet Gastroenterol Hepatol. 2023;8(3):253–270. https://doi.org/10.1016/S2468-1253(22)00346-6 ; https://pubmed.ncbi.nlm.nih.gov/36706775/ [Canonical E811](../../evidence/SOURCES.md#e811). Indexed primary PMC and PubMed text and University of Bristol abstract checked 2026-12-08; direct full text not inspected. 45 observational studies, 64 arms; direct comparisons are smaller subsets. Review-reported low certainty. WHO annex is related evidence, not an independent review.
