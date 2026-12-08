# HIV care: sustained treatment, privacy and meaningful service outcomes

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.**

8 December 2026. Targeted evidence extraction and design synthesis, not a systematic review, independent appraisal or treatment guidance. [Implementation companion](../../implementation/workforce/HIV_TREATMENT_CONTINUITY.md). C527–C534 extend the prior C177 rural-care observation; E350 is rechecked rather than duplicated.

## Evidence and retrieval

WHO's dated November update estimates around 9 million people living with HIV were not receiving ART in 2025. This is a global access gap, not an estimate of people who would benefit from AI. [^hc-e798] Targeted searches located original trials and official sources. The full VITAL and South African messaging articles were inspected in PMC; the two Kenyan trials were checked against primary PubMed abstracts. No systematic screening, formal bias grading or independent appraisal was performed.

| Evidence | Decision-relevant result | Boundary |
|---|---|---|
| VITAL (C528) | 77.9% versus 74.3% reached engagement plus documented suppression below 50 copies/mL at 24 months; adjusted OR 1.18 (0.95–1.46) met 0.8 noninferiority criterion | Not superior; combined dispensing, decision support, messages and telemedicine; control already digital |
| VITAL (C529–C531) | Missing viral load 18.1% versus 22.4%; lower disengagement, uncertain mortality, rare documented regimen modification among participants meeting failure criteria | Same trial, secondary outcomes, changing criteria, incomplete records |
| WelTel Kenya1 (C532) | Improved suppression using weekly nurse-linked messages among adults starting ART | Conventional human-mediated communication, historical regimen and threshold |
| WelTel Retain (C533) | No demonstrated improvement in first-year retention; intervention-related domestic dispute reported | Distinct trial, not replication of the virologic endpoint; confidentiality matters |
| South African trial (C534) | Two-way tailored messages did not improve 45-day return versus one-way messages | Active comparator and routine tracing; replies not equivalent to care |

The VITAL findings derive from its primary tables and discussion. [^hc-e350] The two WelTel studies test different outcomes and populations. [^hc-e799][^hc-e800] The South African trial reports both intention-to-treat and delivery-restricted results; the latter conditions on a postrandomization event. [^hc-e801]

## Interpret noninferiority correctly

The primary VITAL comparison is of a service bundle, not an algorithm. Its margin is on the odds-ratio scale; the study describes the corresponding absolute difference as about 4.5 percentage points at observed event rates. The interval excludes the specified margin but includes no difference. That is evidence for the study's noninferiority hypothesis, not proof of superiority, equal outcomes, universally safe deployment or reduced resource use. The per-protocol interval also clears the margin; eligibility for that analysis depended on result availability. Check small-cluster inference, baseline imbalance and protocol amendments independently. [^hc-e350]

The outcome combines engagement and a documented laboratory result. Missing viral load is not confirmed viremia. Report completion and biological status separately; compare measured and unmeasured groups, ascertain transfers, and use prespecified missing-outcome sensitivity analyses. VITAL's secondary reduction in disengagement should not be promoted into a proven survival effect. Treatment changes were rare among those meeting the study's evolving failure criteria, but the article cannot establish that every individual needed a particular regimen change. The clinical response pathway needs separate assessment.

## Implications for a future AI-native service

Prioritize affordable medicines, laboratory access, patient-chosen dispensing arrangements and accountable review of results. An AI tool might help reconcile records, draft communications or surface unresolved tasks, but these trials do not estimate the added effect of generative AI. Compare such a tool against a functioning rule-based workflow and human support with comparable resources. Do not equate messages sent, replies, laboratory tests ordered or referrals recorded with ongoing treatment and documented outcomes.

Privacy is a clinical safety property. Shared phones, changing numbers, language, contact preferences and stigma can affect whether a message is appropriate. A reported domestic dispute in WelTel Retain illustrates a concrete potential harm, not a universal event rate. [^hc-e800] Make patient choice and a non-digital route part of the intervention; do not make automated outreach more intrusive merely because it is cheap.

## Remaining independent review tasks

Obtain trial protocols and analysis plans; verify VITAL endpoint amendments, 18-cluster inference, competing outcomes, missingness and the discrepancy between the alternate-threshold CI and reported superiority p-value in Table 2. Do not promote the alternate threshold as a definitive positive finding. Assess secondary multiplicity and care-process ascertainment, and review cost and provider time evidence separately. Obtain full Kenyan trial reports, examine disclosures, attrition and historical treatment context. Review South African delivery failures, eligibility, language and potential harm ascertainment. Validate all local recommendations against actual national guidelines and resource constraints; no current clinical authorization is implied.

## References

[^hc-e350]: Tschumi N, Lerotholi M, Kopo M, et al. Integrating clinical decision support and mobile health for differentiated HIV service delivery in Lesotho (VITAL): a cluster-randomised non-inferiority trial. eClinicalMedicine. 2026;94:103850. https://pubmed.ncbi.nlm.nih.gov/42005925/ ; https://doi.org/10.1016/j.eclinm.2026.103850 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13084333/ [Canonical E350](../../evidence/SOURCES.md#e350). Full primary PMC HTML, Methods, Tables 2–3 and Discussion inspected 2026-12-08; supersedes abstract-only access note, not independent appraisal. NCT04527874; 18 clinics, modified ITT, bundle versus enhanced digital documentation. Missing results, guideline changes, cluster imbalance and secondary multiplicity require appraisal.

[^hc-e798]: World Health Organization. WHO calls for equitable access to HIV services and innovations to end AIDS. 30 November 2026. https://www.who.int/news/item/30-11-2026-who-calls-for-equitable-access-to-hiv-services-and-innovations-to-end-aids [Canonical E798](../../evidence/SOURCES.md#e798). Official dated HTML inspected 2026-12-08. Rounded global 2025 estimates, not measured individual outcomes or forecast of AI benefit.

[^hc-e799]: Lester RT, Ritvo P, Mills EJ, et al. Effects of a mobile phone short message service on antiretroviral treatment adherence in Kenya (WelTel Kenya1): a randomised trial. Lancet. 2010;376(9755):1838–1845. https://doi.org/10.1016/S0140-6736(10)61997-6 ; https://pubmed.ncbi.nlm.nih.gov/21071074/ [Canonical E799](../../evidence/SOURCES.md#e799). Primary PubMed abstract and bibliographic record checked 2026-12-08; NCT00830622. Adults starting ART; human nurse communication, not AI; full-text appraisal pending.

[^hc-e800]: van der Kop ML, Muhula S, Nagide PI, et al. Effect of an interactive text-messaging service on patient retention during the first year of HIV care in Kenya (WelTel Retain): an open-label, randomised parallel-group study. Lancet Public Health. 2018;3(3):e143–e152. https://doi.org/10.1016/S2468-2667(17)30239-6 ; https://pubmed.ncbi.nlm.nih.gov/29361433/ [Canonical E800](../../evidence/SOURCES.md#e800). Primary PubMed abstract, metadata and conflict statement checked 2026-12-08. NCT01630304; separate randomized trial from E799, different endpoint and population; co-investigator financial/professional interests disclosed.

[^hc-e801]: Njuguna C, Mistri P, Long L, et al. Behaviourally-Informed Two-Way Text Messaging to Improve Return to HIV Care in South Africa: Evidence from a Randomised Controlled Trial. AIDS Behav. 2025;29(11):3661–3672. https://doi.org/10.1007/s10461-025-04808-6 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12500771/ ; https://pubmed.ncbi.nlm.nih.gov/40643830/ [Canonical E801](../../evidence/SOURCES.md#e801). Primary PMC HTML abstract, methods and discussion inspected 2026-12-08. PACTR202202748760768; active one-way comparator, routine tracing in both groups, English messages and recorded phone eligibility. Published report, not separate replication of 2024 preprint.
