# Healthcare 2040
## A guide for physicians, nurses and healthcare professionals

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

> **Scope.** This working guide describes a proposed future and principles for evaluating AI-enabled services. It is not a clinical guideline or authorization to change practice. Clinical decisions remain subject to professional responsibilities, local procedures and applicable law. Independent scientific appraisal and final author approval are pending. [Authorship](../../AUTHORSHIP.md) · [Extended professional edition](BOOK.md).

## 1. A better day at work

Imagine beginning a shift with a clear picture of the patients you are responsible for, their unresolved needs and the people who will take over when you leave. Records are accessible, relevant results are easy to find, and you spend less time repeating information. An assistant helps with routine work, and you can see exactly what it did. You still have the time and space to listen, examine, reason and make decisions with patients.

That is the objective of Healthcare 2040. The aim is better care and a better working environment, not the maximum possible use of technology. A more capable assistant can make some tasks easier while leaving the underlying problem untouched. If your department's main constraint is a shortage of staffed beds or follow-up appointments, improving documentation alone will not solve it.

Start with a real clinical or operational problem. Describe the affected patients, the work involved, and how the service currently performs. Ask which part could be simplified, which part needs specialist judgment, and which part depends on resources elsewhere. Some solutions will involve AI; others will be conventional service improvement.

### When clinical AI improves faster than institutions

Healthcare 2040 is not a proposal to wait until 2040. Several major AI capabilities could improve in a short period, even before 2030, although that does not establish that safe clinical autonomy will arrive on the same schedule. Your service should be able to test a new configuration promptly, learn from its failures and change practice only when evidence and lawful responsibility support it.

Instead of a single chatbot, future teams may work with coordinated reasoning, evidence appraisal, independent verification, authorized execution and follow-up services. A clinician may need to supervise an exception or assess a patient in person rather than repeat every cognitive step. Compare that workflow with a single model and ordinary clinical work; more agents or more review steps do not automatically improve safety. Confirm actual orders, results and handoffs, preserve competence and know how to recover care during an outage.

Patients may bring useful information from more capable external services, or ask about experimental treatments suggested by AI. Discuss the evidence without judgment, identify uncertainty, offer lawful trial or specialist pathways when appropriate, and avoid confusing computational plausibility with proven treatment. Faster discovery and patient access make professional assessment, physical care, independent verification and continuity more important, not less.

See the [accelerated AI futures framework](../shared-foundation/ACCELERATED_AI_FUTURES.md) for conditional scenarios and practical preparedness exercises.

## 2. What the evidence tells us

Medical AI covers different kinds of tools. An image detector, a language model that supports reasoning, and a system that executes orders have different failure modes. Assess the exact tool, patient group, task and workflow.

A randomized vignette study involving 50 physicians found an adjusted two-percentage-point improvement in diagnostic reasoning with language-model access (95% CI −4 to 8). A separate randomized management-vignette study of 92 physicians reported a 6.5-percentage-point improvement (95% CI 2.7–10.2) and 119.3 additional seconds per case (95% CI 17.4–221.2). Its [12 December 2026 author correction](https://doi.org/10.1038/s41591-026-04848-y) corrects the case counts to match Table 2, without describing any change to the estimates. Neither measured patient outcomes in live practice. [^hc-e038][^hc-e090]

A trial in AI-literacy-trained physicians compared error-free suggestions against a group exposed to deliberately erroneous suggestions in three of six cases. Composite reasoning accuracy was 14.0 percentage points lower in the error-exposed group (95% CI −18.9 to −9.1). This is evidence of automation bias under the tested conditions, not evidence that AI assistance generally worsens care compared with working without it. [^hc-e039]

Clinical trials can answer different questions. In Kenyan primary care, a pragmatic trial randomized clinical officers rather than facilities to generative-AI decision support or control and reported 14-day treatment failure in 2.2% of patients with AI support versus 2.0% without (adjusted odds ratio 0.77, 95% CI 0.55–1.08); superiority was not demonstrated, and the raw and adjusted comparisons point in different directions. [^hc-e006] LungIMPACT reported median time to CT of 53 days with and without AI chest X-ray prioritization. [^hc-e234]

There are also promising service results. In the ACCESS trial, 81 of 81 young participants in the point-of-care diabetic eye screening group completed screening, compared with 18 of 82 analyzed controls. Sixteen of the 25 intervention participants with abnormal results attended an eye-care-provider visit within six months. Screening improved markedly; the remaining follow-up gap still matters. [^hc-e107]

Read these outcomes on their own terms. A technically correct output, a completed service, and a health outcome are different achievements.

In Pakistan, 60 physicians were randomized and 58 completed a vignette trial after a 20-hour AI-literacy curriculum: mean diagnostic reasoning scores were 71.4% with GPT-4o access versus 42.6% with conventional resources, adjusted difference +27.5 percentage points (95% CI 22.8–32.2). [^hc-e089] A published multicountry randomized vignette trial of 249 physicians found clinical-performance differences of +18.0 points in Kenya (95% CI 12.7–23.2), +10.7 in Indonesia (5.7–15.7) and +7.2 in the Netherlands (3.7–10.7) with GPT-4o access versus unaided own knowledge (control participants had no internet or clinical guidelines, unlike the conventional-resources comparators above). [^hc-e852] These studies test access to assistance in specific simulated tasks, not the causal benefit of training itself, actual patient outcomes or a universal ranking by country income. The deliberate-error trial uses a different comparator; training does not eliminate automation bias.

### When the patient has already used AI

Consumer AI is part of the clinical encounter even where the institution has purchased nothing. In a US survey of 2,480 adults in May 2026, 29% reported using AI for health information at least monthly ([KFF, US Health Information and Trust tracking poll, May 7–31, 2026](https://www.kff.org/public-opinion/kff-tracking-poll-on-health-information-and-trust-use-of-social-media-and-ai-for-health-information-and-advice/)); this is not a global prevalence estimate. A randomized UK study recruited 1,298 adults in 2024 and collected 2,400 simulated-case responses. With the tested LLMs, condition identification was worse and disposition accuracy did not differ significantly from participants using their usual resources ([Bean et al., Nature Medicine 2026;32:609–615](https://doi.org/10.1038/s41591-025-04074-y); [publisher correction](https://doi.org/10.1038/s41591-026-04404-8)). [^hc-e781][^hc-e782]

Invite the patient to explain what prompted the consultation, what the tool suggested, what they did or delayed, and what concerns remain. With their permission review relevant portions or a patient-selected summary; distinguish symptom history, source documents and model hypotheses. Do not demand private chats, automatically dismiss a person's concerns or import unverified AI conclusions into the record as facts. Assess the patient's clinical situation independently and discuss the next appropriate step. If an AI interaction may have caused harm, use the relevant local incident or product-reporting route.

### What effects to expect in practice

In a multisite observational study, ambulatory scribe adopters used the EHR about 13 minutes less and spent about 16 minutes less on documentation per eight scheduled patient hours, with roughly half an additional weekly visit. These are overlapping time measures, not additive, and the magnitude may differ locally. [^hc-e003] A randomized stepped-wedge study also assessed work exhaustion and time spent on notes. [^hc-e037] Expect modest relief initially, not a transformed staffing requirement. Selected imaging workflows may offer larger task-specific gains: MASAI reported 44.2% fewer screen readings in the AI-supported workflow, and its later analysis met interval-cancer noninferiority versus standard double reading ([screening analysis](https://pubmed.ncbi.nlm.nih.gov/39904652/); [interval-cancer trial](https://pubmed.ncbi.nlm.nih.gov/41620232/)). This is a reading workload result, not a 44% reduction in radiologist staffing.

For reasoning, triage and consumer services, do not plan for patient-outcome improvement until the actual workflow demonstrates it. The [expected-effects chapter](../policymakers/CORE.md#4a-expected-effects-what-health-systems-should-plan-for) includes evidence, year-one assumptions and a conditional 2030/2040 limiting-qualified-worker time model. Its scenario numbers are planning sensitivities, not staffing targets. Measure time across the complete episode and protect receiving services, patient choice and independent competence.

The strongest outcomes are not limited to documentation: a 15,965-patient Taiwanese randomized AI-ECG alert trial found lower 90-day all-cause mortality (3.6% vs 4.3%, HR 0.83, 95% CI 0.70–0.99; [primary trial](https://pubmed.ncbi.nlm.nih.gov/38684860/)). Conversely, external validation of one sepsis prediction model missed 67% of sepsis cases while flagging 18% of hospitalizations ([Wong et al.](https://pubmed.ncbi.nlm.nih.gov/34152373/)). A 2026 prospective study of the locally fine-tuned updated Epic Sepsis Model across four US health systems (227,091 encounters) found better discrimination than v1 within the study (v2 encounter-level AUROC 0.82–0.92), but positive predictive value was only 13–26% at site-specific thresholds targeting 60% sensitivity. At a 12-hour prediction horizon, 21–35 alerts needed evaluation per true prediction. Early sepsis without an available first-hour CBC was excluded (9.8–30.1% of baseline sepsis cases across sites); no clinical outcome effect was evaluated. [^hc-e853] Evaluate the response and alert burden, not only model accuracy. The policy chapter uses first-contact service observations from several settings and explicitly separates recommendations for self-care from verified resolution without clinician involvement. Its worked time model tracks one limiting qualified cadre in first contact, not total hospital, specialist or multidisciplinary labor. Record patient travel time and out-of-pocket costs as well.

## 3. Use assistants to improve clinical work

A useful assistant should help you perform a defined task with reliable information and appropriate safeguards. Potential examples include assembling relevant history, organizing a draft note, locating evidence or preparing an explanation for a patient. A draft can be checked and revised. An order or treatment change can have immediate consequences and needs a different level of assurance.

When assessing a new workflow, establish the baseline, the assistant's scope, the information it can access and the evidence required before acting. Verify clinically significant information against appropriate authoritative sources. Preserve uncertainty and make it easy to identify discrepancies. Use only approved systems for patient information.

Treat source retrieval and execution as distinct. A convincing reference may fail to support a recommendation; a note saying an action was taken may not correspond to an actual order. Check the relevant record where consequences warrant it.

For documentation tools, use the evidence in chapter 2 as a starting point. The value for your service depends on accuracy, after-hours work, patient contact and how released time is used. Do not equate fewer clicks with better care.

## 4. What greater delegation could mean

As systems become more capable, some tasks may be performed with less direct human intervention. The appropriate scope depends on evidence about the exact configuration, the consequences of failure, legal authority, and the availability of escalation and recovery.

Human review should be purposeful. A clinician repeatedly approving outputs without adequate time, reliable evidence or meaningful ability to challenge them may provide weak protection. Conversely, automated checks may share errors with the system they assess. Evaluate the entire arrangement rather than assuming either humans or machines are infallible.

Consider the execution gap. In PhysicianBench, Figure 4 reports that 62% (10/16) of GPT-5.5 and 73% (16/22) of Claude Opus 4.6 classified action-execution failures involved writing the correct action in a note without placing the order. [^hc-e258] These were benchmark failures, not clinical incident rates. In a real service, require a reliable way to distinguish intention, execution and completion.

Escalation needs a named recipient, a realistic response interval and a plan for unavailable capacity. The pathway must continue when technology fails or a patient prefers human contact. Greater delegation should follow evidence and authorization, never a forecast about a model release.

## 5. Follow the patient's journey

The practical unit of improvement is the patient's need. A result becomes useful when it leads to an appropriate next step. For a referral or abnormal finding, ask whether the receiving team has accepted responsibility, whether the patient can attend, and whether the relevant outcome can be established.

A useful service distinguishes among a completed appropriate action, an informed decision not to proceed, a pending action and an unresolved or unknown outcome. A patient who chooses not to undergo a procedure should not be treated as a failed administrative task. Someone who cannot access necessary care should not disappear from the denominator.

The LOOP trial illustrates why more detection is not automatically better: implantable rhythm monitoring increased atrial fibrillation diagnoses but did not significantly reduce stroke or systemic arterial embolism in the trial. [^hc-e236] The purpose is appropriate care, not completion of every imaginable intervention.

Use this approach in handovers, discharge, referrals and chronic disease management. Identify the responsible team and verify that the next step is possible. If a new tool increases demand beyond available capacity, make that problem visible rather than passing it silently to colleagues.

## 6. Specialty differences and clinical services

The same design principles apply across specialties, but the appropriate outcomes differ. An emergency department needs timely assessment and safe disposition; a screening programme needs appropriate follow-up and a favorable balance of benefits and harms; palliative care should respect comfort, goals and patient preferences.

Hospital-at-home illustrates the importance of physical and human services. A Cochrane review of admission avoidance hospital-at-home in selected older populations reported six-month mortality RR 0.88 (95% CI 0.68–1.13). [^hc-e177] Local eligibility, urgent response, nursing capacity and caregiver choice matter. A remote interface alone does not provide hospital-level care.

When reviewing a specialty proposal, identify the patient-relevant endpoint, the comparator, the expected additional work and the clinical conditions for safe operation. The extended edition contains additional specialty studies and designs for detailed appraisal.

## 7. Make safety useful

Before adopting a new workflow, agree on what the system is allowed to do, who is accountable, what will be monitored and how to stop or recover. Use the existing clinical safety and incident-reporting processes. Ensure that changes in model or workflow trigger appropriate reassessment.

| Situation | What a safe service should make clear |
|---|---|
| An uncertain recommendation | How uncertainty is shown and who resolves it |
| An intended order | Whether it was placed and accepted |
| An abnormal result | Who must act and how delayed follow-up is detected |
| A system outage | Which alternative process is available and how missed work is recovered |
| A patient complaint | How it is investigated and corrected |

Collect adverse events and near misses as well as examples of success. Look for differences across language, disability and other relevant patient circumstances. Keep confidential records within approved systems. Safety evaluation should be proportionate to clinical consequence and designed with the people who actually do the work.

### Different systems, different responsibilities

In a tax-funded service the regional authority and service leaders can fund receiving capacity. In insurance-based systems the insurer and provider network must address coverage and access; in private clinics the provider owner can make prices, access and clinical scope clear. In a district or NGO programme, managers and community health teams can arrange supplies, transport and referral acceptance. Consumer-facing platforms are responsible for the safety of their own product even without a provider contract. Patients are participants, not the sole owners of system failures.

Use local rules and professional standards, informed where appropriate by [WHO regulatory considerations for AI in health (2023)](https://www.who.int/publications-detail-redirect/9789240078871) and [IMDRF Good Machine Learning Practice, N88 FINAL:2025](https://www.imdrf.org/documents/good-machine-learning-practice-medical-device-development-guiding-principles); where oversight resources are limited, choose a narrower task scope with real escalation and correction.

## 8. Develop and retain professional competence

Medical education should prepare practitioners to use new tools critically, assess evidence, understand uncertainty and work across changing systems. Foundational clinical skills remain important when a tool is wrong, unavailable or inappropriate for the patient.

Train with examples that include incorrect suggestions, incomplete information, difficult handoffs and outages. Assess independent competence as well as performance with assistance. Build confidence through supervised experience rather than expecting workers to adopt unfamiliar technology without time or support.

Workforce planning should consider the work that disappears, the work that is created, and the ability to redirect released time. More efficient physicians may still depend on nursing, laboratory, pharmacy and community-care capacity. Teams should participate in setting the intended destination of any time savings.

## 9. Participate in redesign

A local improvement programme can begin with a small service: describe the current pathway, identify a bottleneck, define the intervention and compare it with a realistic alternative. Agree with clinical leadership on endpoints, safety conditions and responsibility.

Measure access, quality, workload and actual completed care. Include people who did not use the technology or whose outcomes are missing. Review results with patients and staff, and publish what changed within appropriate confidentiality limits. Expand, modify or stop according to the evidence.

The six policy decisions in the [policy blueprint](../policymakers/CORE.md) support shared evaluation, complete pathways, replaceable technologies, evidence-based delegation, workforce capacity and public accountability. Clinicians should help determine whether those commitments are realized in daily work.

### What clinical work could look like

If validated interactive medical reasoning becomes widely available at very low marginal cost, initial histories and routine navigation could be undertaken by an evaluated AI-supported service rather than occupying a GP appointment for every question. The GP's role could shift toward longitudinal integration, examination, complex decisions and exceptions. Specialist knowledge could be available to local teams before a referral, while specialists concentrate on difficult cases, interventions and consultations requiring their judgment.

An emergency department could receive a patient-selected symptom summary and verified records before assessment; the urgency decision still needs safe escalation, physical triage when required, and enough staffed care capacity. The aim is faster appropriate assessment, not autonomous exclusion from emergency services.

In ageing Japan, a home-care team might gain continuous cognitive support and spend more time on in-person complex care. In an Indian district, community health officers and district clinicians could use multilingual intake and specialist support. For community eye screening, an ungradable image must trigger appropriate repeat imaging or examination, not be treated as a reassuring negative. In a rural Kenyan county, offline-capable or assisted tools might help community health promoters connect people with real supplies and transport. All are conditional scenarios, not descriptions of systems currently operating this way.

Measure time per appropriately resolved episode for the locally limiting qualified worker and for each affected cadre, alongside escalation workload, time for complex patients, safety, travel burden and unmet need before altering staffing. If saved minutes are consumed by increased demand, review or downstream work, additional staff may still be necessary. Measure time avoided in the particular encounters that are safely resolved without a routine visit; if these are mainly short, simple encounters, applying the average duration of all encounters will overstate the dividend. The [global comparison](../policymakers/CORE.md) explains the corresponding policy hypotheses.

## 10. What to hope for by 2040

The hopeful future is one in which expertise is easier to reach, unnecessary administrative work is reduced, people who need care receive it sooner, and workers have the resources to provide it. Some cognitive tasks may change profoundly. Others will continue to require human presence, skill and relationships.

We should prepare for improving AI without assuming that any particular system is ready for unrestricted use. The goal is to make useful capabilities available when justified, learn from failures, and design institutions around patients rather than inherited technology or organizational boundaries.

A better healthcare system is one that helps people and the professionals caring for them. That is the standard against which Healthcare 2040 proposes to evaluate progress.

## References

Source records are shared with the other editions. Independent appraisal remains pending.

[^hc-e038]: Goh E, et al. Large Language Model Influence on Diagnostic Reasoning: A Randomized Clinical Trial. JAMA Netw Open. 2024;7(10):e2440969. https://doi.org/10.1001/jamanetworkopen.2024.40969 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11519755/ ; https://pubmed.ncbi.nlm.nih.gov/39466245/ [Canonical E038](../../evidence/SOURCES.md#e038). Direct primary PMC HTML Methods, Results, Tables 1–3 and Discussion inspected 2026-12-08. 50 physicians, 244 completed cases, three standalone model runs; primary rubric, exploratory standalone comparison, not patient care. Time contrast −82 seconds (95% CI −195 to 31); prose p=.20, Table 3 p=.15. No inferred correction. Supplement, scoring and independence appraisal pending.

[^hc-e090]: Goh E, Gallo RJ, Strong E, et al. GPT-4 assistance for improvement of physician performance on patient care tasks: a randomized controlled trial. Nat Med. 2025;31:1233–1238. https://doi.org/10.1038/s41591-024-03456-y ; https://pubmed.ncbi.nlm.nih.gov/39910272/ ; correction https://doi.org/10.1038/s41591-025-03586-x [Source record E090](../../evidence/SOURCES.md#e090). December 2026 author correction: https://doi.org/10.1038/s41591-026-04848-y (case counts corrected; no effect-estimate revision described).

[^hc-e039]: Qazi IA et al. Automation Bias in Large Language Model-Assisted Diagnostic Reasoning among Physicians Trained in AI Literacy — A Randomized Clinical Trial. NEJM AI. 2026. https://doi.org/10.1056/AIoa2501001 ; https://pubmed.ncbi.nlm.nih.gov/42932681/ [Source record E039](../../evidence/SOURCES.md#e039).

[^hc-e006]: Agweyu A, Mwaniki P, Menon V, et al. Generative AI-enabled clinical decision support system in primary care: a pragmatic, cluster-randomized trial. Nat Med. 2026;32(8):3032–3039. https://doi.org/10.1038/s41591-026-04503-6 ; https://pubmed.ncbi.nlm.nih.gov/42362867/ [Canonical E006](../../evidence/SOURCES.md#e006). Direct primary PubMed abstract, figures and competing-interest statement opened 2026-12-08; publisher and PMC HTML blocked. 103 clinician clusters, 16 facilities; 9,691 enrolled and 9,347 analyzed, with post-enrollment exclusions. Raw counts differ in direction from adjusted OR. No demonstrated superiority, equivalence or rare-event safety. Penda Health stock options disclosed by two authors; OpenAI supplied in-kind support, no reported role in trial analysis or publication.

[^hc-e234]: Woznitza N, et al. AI-based chest X-ray prioritization in the lung cancer diagnostic pathway: the LungIMPACT randomized controlled trial. Nat Med. 2026;32:1737–1744. https://doi.org/10.1038/s41591-026-04253-5 [Source record E234](../../evidence/SOURCES.md#e234).

[^hc-e107]: Wolf RM, Channa R, Liu TYA, et al. Autonomous artificial intelligence increases screening and follow-up for diabetic retinopathy in youth: the ACCESS randomized control trial. Nat Commun. 2024;15:421. https://pubmed.ncbi.nlm.nih.gov/38212308/ ; https://doi.org/10.1038/s41467-023-44676-z ; https://pmc.ncbi.nlm.nih.gov/articles/PMC10784572/ [Canonical E107](../../evidence/SOURCES.md#e107). Primary full text rechecked 2026-12-08; independent appraisal pending.

[^hc-e003]: Rotenstein LS, Holmgren AJ, Thombley R, et al. Changes in Clinician Time Expenditure and Visit Quantity With Adoption of Artificial Intelligence–Powered Scribes: A Multisite Study. JAMA. 2026;335(16):1408–1417. https://doi.org/10.1001/jama.2026.2253 ; https://pubmed.ncbi.nlm.nih.gov/41920565/ [Source record E003](../../evidence/SOURCES.md#e003).

[^hc-e037]: Afshar M, Baumann MR, Resnik F, et al. A Pragmatic Randomized Controlled Trial of Ambient Artificial Intelligence to Improve Health Practitioner Well-Being. NEJM AI. 2025;2(12). https://doi.org/10.1056/aioa2500945 ; https://pubmed.ncbi.nlm.nih.gov/41625485/ [Source record E037](../../evidence/SOURCES.md#e037).

[^hc-e258]: Liu R, Mohiuddin IQ, Schoeffler AJ, et al. PhysicianBench: Evaluating LLM Agents in Real-World EHR Environments. arXiv:2605.02240v1 (4 May 2026), preprint, section 5.3 and Figure 4 (p. 10). https://arxiv.org/abs/2605.02240v1 [Source record E258](../../evidence/SOURCES.md#e258).

[^hc-e236]: Svendsen et al. Implantable loop recorder detection of atrial fibrillation to prevent stroke (The LOOP Study): a randomised controlled trial (2021). https://pubmed.ncbi.nlm.nih.gov/34469766/ [Source record E236](../../evidence/SOURCES.md#e236).

[^hc-e177]: Edgar K, Iliffe S, Doll HA, Clarke MJ, Gonçalves-Bradley DC, Wong E, Shepperd S. Admission avoidance hospital at home. Cochrane Database Syst Rev. 2024;3:CD007491. https://doi.org/10.1002/14651858.CD007491.pub3 [Source record E177](../../evidence/SOURCES.md#e177).

[^hc-e089]: Large language model diagnostic assistance for physicians in a lower-middle-income country: a randomized controlled trial. https://doi.org/10.1038/s44360-025-00007-8 [Source record E089](../../evidence/SOURCES.md#e089).

[^hc-e852]: Impact of LLM assistance on physician decision-making: a multi-country randomized controlled trial. npj Digital Medicine (2026). https://doi.org/10.1038/s41746-026-03111-5 ; https://clinicaltrials.gov/study/NCT07374926 [Source E852; claim C629](../../evidence/SOURCES.md#e852).

[^hc-e781]: Bean AM, Payne RE, Parsons G, et al. Reliability of LLMs as medical assistants for the general public: a randomized preregistered study. Nat Med. 2026;32:609–615. https://doi.org/10.1038/s41591-025-04074-y [Source record E781](../../evidence/SOURCES.md#e781).

[^hc-e782]: Bean AM, Payne RE, Parsons G, et al. Publisher Correction: Reliability of LLMs as medical assistants for the general public: a randomized preregistered study. Nat Med. 2026;32:1937. https://doi.org/10.1038/s41591-026-04404-8 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13190294/ [Source record E782](../../evidence/SOURCES.md#e782). Corrects figure-axis labels; no outcome revision is described.

[^hc-e853]: Wong A, Currey D, Schwinne M, et al. Multicenter Prospective Validation of an Updated Proprietary Sepsis Prediction Model. JAMA Netw Open. 2026;9(2):e260181. https://doi.org/10.1001/jamanetworkopen.2026.0181 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12949446/ [Source record E853](../../evidence/SOURCES.md#e853).
