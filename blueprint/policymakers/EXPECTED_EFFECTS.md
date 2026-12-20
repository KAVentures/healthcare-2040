# Expected effects: what health systems should plan for

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

> This is the full planning chapter from section 4A of the [policy blueprint](CORE.md#4a-expected-effects-what-health-systems-should-plan-for). It was moved here on 20 December 2026 so that the core edition stays readable. The text, numbers and citations are unchanged. It is a working manuscript awaiting independent appraisal and final author approval; the planning ranges are working assumptions, not forecasts.

A minister considering AI-assisted TB screening, community diagnostics, documentation or first-contact services should expect different returns from each. Documentation assistance offers relatively modest near-term time savings; a well-validated imaging workflow can substantially change reading workload without necessarily improving long-term cancer outcomes; a consumer front door remains an evaluation and service-design challenge rather than a proven substitute for clinical intake. The three investments have different evidence, endpoints, risks and routes to benefit. Do not assign them a common percentage productivity gain.

## Evidence and first-year planning

The following is a targeted synthesis of existing evidence, not a systematic review or formal GRADE appraisal. Study intervals are reported confidence intervals (CI), not local prediction intervals. Confidence descriptions are provisional editorial judgments about the specific endpoint and study design, not independently assigned evidence grades. A large randomized trial may provide comparatively strong evidence for an intermediate or noninferiority endpoint without establishing mortality benefit. Local planning ranges are deliberately chosen working assumptions for comparable services and can be worse than zero; they are neither statistical intervals nor universal recommendations. Year one starts when a service is operational, with implementation costs and unsuccessful adoption included.

### Ambient scribes

**Current evidence:** Five-center observational cohort, 8,581 ambulatory clinicians: 13.4 fewer EHR minutes (95% CI 9.1–17.7) and 16.0 fewer documentation minutes (13.7–18.3) per eight scheduled patient hours; +0.49 weekly visits (0.17–0.81). The two time measures overlap. A 66-practitioner randomized stepped-wedge study also found 0.36 fewer hours/day on notes (0.17–0.55 fewer). [^hc-e003][^hc-e037]

**Confidence and limits:** Moderate confidence that suitable implementations can reduce documentation burden; lower confidence in causal magnitude, throughput and durability. No demonstrated general patient-outcome or budget effect.

**What transfers:** Baseline burden, language, specialty, uptake, edit time, record quality and how time is redeployed. Applicable primarily where encounter documentation and a usable electronic record already create substantial burden; paper-first facilities require separate evaluation.

**First-year planning:** For a comparable ambulatory service, budget on 0–15 net EHR minutes saved per eight scheduled patient hours and 0–0.5 additional visits per clinician-week as separate assumptions; use zero cash savings initially. Test whether time is spent on care, reduced overtime or training.

**2040 scenarios:** Slow: incremental documentation relief. Uneven: documentation largely automated in selected workflows. High: structured encounter records generated and verified as part of care; residual correction and accountability remain.

### AI mammography

**Current evidence:** Swedish MASAI randomized screening trial: interval cancers 1.55 vs 1.76 per 1,000 screened; ratio 0.88 (95% CI 0.65–1.18), meeting prespecified noninferiority margin of 1.20. Earlier analysis of the same trial reported 61,248 vs 109,692 readings, 44.2% fewer. [^hc-e026][^hc-e468]

**Confidence and limits:** Relatively strong randomized evidence for interval-cancer noninferiority in the tested workflow and fewer readings; no proven superiority, mortality effect, universal autonomous interpretation or equivalent staffing reduction. Same trial family, not independent replications.

**What transfers:** Screening eligibility, baseline double reading, equipment, local calibration, reader workflow, recall and diagnostic capacity. Workload percentages transfer only to comparable double-reading workflows; where no readers exist, assess additional screening access and diagnostic follow-up rather than substitution.

**First-year planning:** A MASAI-like service could plan around 20–40% fewer readings after staged validation; assume unchanged interval-cancer outcome for budgeting, monitor detection, recall, subgroup performance and follow-up. Not applicable to a single-reader service without a separate comparator.

**2040 scenarios:** Slow: second-reader support. Uneven: risk-stratified reading and redeployed reader capacity where validated. High: validated interpretation pathways handle a larger fraction of routine studies while specialists supervise complex cases and physical diagnostic services.

### AI colonoscopy

**Current evidence:** Meta-analysis of 38 RCTs: adenoma detection RR 1.19 (95% CI 1.14–1.25); this record appears to be a conference abstract rather than a full peer-reviewed paper (see the [20 December source check](../editorial/READER_PATH_SOURCE_CHECK_2026_12_20.md)). A peer-reviewed meta-analysis reported RR 1.20 (1.14–1.27) with no significant difference in advanced adenoma detection ([study](https://pubmed.ncbi.nlm.nih.gov/39216648/)). Later synthesis: overall RR 1.16 (1.12–1.20; 63 trials) but advanced adenoma detection RR 1.03 (0.97–1.10; 25 trials). [^hc-e110][^hc-e292]

**Confidence and limits:** Consistent randomized evidence for overall detection; no clear advanced adenoma gain in the latter synthesis; cancer incidence/mortality benefit remains uncertain. Overlapping syntheses are not independent replications.

**What transfers:** Baseline endoscopist detection, inspection quality, device, population, additional pathology and surveillance workload. Requires functioning endoscopy, pathology and surveillance capacity; not a substitute for unavailable procedures.

**First-year planning:** At baseline adenoma detection 30%, plan a sensitivity range of 0–6 percentage points absolute gain (RR 1.19 implies 35.7%, +5.7 points if transferable); monitor unnecessary resections and pathology demand.

**2040 scenarios:** Slow: detection aid. Uneven: selected detection and characterization support. High: more accurate risk-targeted support and surveillance decisions only if validated against meaningful outcomes; procedural capacity still needed.

### Clinician reasoning support

**Current evidence:** A randomized diagnostic-vignette trial reported +2 reasoning points (95% CI −4 to +8; n=50). A separate randomized management-vignette trial (n=92) reported +6.5 points (95% CI 2.7–10.2) and +119.3 seconds per case (95% CI 17.4–221.2); the [12 December 2026 author correction](https://doi.org/10.1038/s41591-026-04848-y) corrects the case counts to 178 AI-assisted and 197 conventional-resource physician cases, matching Table 2. No change to those estimates is described. Do not extrapolate vignette time to actual staffing. In Pakistan, 60 physicians were randomized and 58 completed a vignette trial after a 20-hour AI-literacy curriculum: mean diagnostic reasoning scores were 71.4% with GPT-4o access versus 42.6% with conventional resources, adjusted difference +27.5 percentage points (95% CI 22.8–32.2). [^hc-e089] In a separate Pakistan trial of 44 AI-literacy-trained physicians, deliberate erroneous versus error-free suggestions reduced composite reasoning scores by 14 points (−18.9 to −9.1). A published multicountry randomized vignette trial of 249 physicians found clinical-performance differences of +18.0 points in Kenya (95% CI 12.7–23.2), +10.7 in Indonesia (5.7–15.7) and +7.2 in the Netherlands (3.7–10.7) with GPT-4o access versus unaided own knowledge (control participants had no internet or clinical guidelines, unlike the conventional-resources comparators above). [^hc-e852] [^hc-e038][^hc-e090][^hc-e039]

**Confidence and limits:** Positive and null randomized task evidence, including gains in lower-resource contexts; country-specific effects do not establish that resource scarcity caused the differences. Low confidence in transferring magnitude to actual clinical outcomes. Separate error-exposure trial establishes vulnerability under tested conditions, not everyday error rates or the effect of training itself.

**What transfers:** Task, model, records, interface, time, verification, clinician behavior and actual execution. Depends on professional scope, local epidemiology, language and access to medicines/diagnostics; evidence cannot be transferred by professional title alone.

**First-year planning:** Expect some tasks to improve and some to take longer or worsen; base budget assumes no outcome gain or physician substitution. Measure local correctness, severe errors, time and decisions changed.

**2040 scenarios:** Slow: optional advisory support. Uneven: task-specific verified delegation. High: clinically validated routine cognitive tasks shift to AI-supported teams; professionals retain examination, complexity, exception handling and responsibility.

### Imaging prioritization / triage

**Current evidence:** LungIMPACT randomized immediate AI chest X-ray prioritization: median time to CT 53 days in both groups, ratio of geometric means 0.97 (95% CI 0.93–1.02). [^hc-e234]

**Confidence and limits:** Good direct evidence for no statistically demonstrated timing improvement in this workflow; not proof of equivalence or that downstream capacity caused the null finding. No inference to all triage.

**What transfers:** Accuracy, who sees the signal, response workflow, urgency, appointments, access and alternative triage. Requires imaging and a receiving diagnostic service; an alert cannot compensate for lack of CT.

**First-year planning:** Budget zero diagnostic timing improvement until measured. Audit queue displacement, false alerts, missed urgency and the time to appropriate action.

**2040 scenarios:** Slow: alerts with limited queue effects. Uneven: validated priority routing in responsive services. High: integrated urgency assessment and closed-loop routing; physical response remains a constraint.

### Primary-care decision support

**Current evidence:** Kenyan pragmatic trial, randomized at clinical-officer level (103 officers across 16 facilities): 9,691 enrolled; 14-day treatment failure in 102/4,693 (2.2%) intervention vs 94/4,654 (2.0%) control among 9,347 analyzed; adjusted OR 0.77 (95% CI 0.55–1.08). [^hc-e006]

**Confidence and limits:** Direct randomized real-care evidence, no significant superiority; adjusted estimate and crude rates point in different directions. Shared facilities allow possible spillover; 344 enrolled patients were outside the displayed primary denominators. Effect is uncertain, not equivalence or proof of rare-event safety.

**What transfers:** Clinical officers' baseline support, local guidelines, medicines, diagnostics, follow-up, usability and override. Most relevant to similar clinical-officer or primary-care settings; adapt scope, medicines and referral capacity.

**First-year planning:** Plan zero reduction in treatment failure as the base case. Evaluate actual prescribing, errors, 14-day outcomes, cost and patient access before expansion.

**2040 scenarios:** Slow: decision aids for selected indications. Uneven: protocol-based support and selective remote supervision. High: local teams obtain readily available expertise and some validated task delegation; supplies and escalation determine the realizable service.

### Consumer AI and public AI front door

**Current evidence:** Randomized study recruited 1,298 UK adults in 2024 and collected 2,400 simulated-case responses: no significant disposition accuracy difference and worse condition identification with each tested LLM versus sources of participants' choice; mean relevant conditions identified, model-group bootstrap CI ranges 0.42–0.54, 0.39–0.50 and 0.34–0.43 vs control 0.55–0.67. [Bean et al., 2026](https://doi.org/10.1038/s41591-025-04074-y); [correction](https://doi.org/10.1038/s41591-026-04404-8). [^hc-e781][^hc-e782]

**Confidence and limits:** Randomized evidence for the tested user interactions, not actual clinical care or evaluated integrated front doors. Uptake and future model improvement are separate from safety and effectiveness.

**What transfers:** Actual-user design, language, accessibility, local urgency guidance, clinical handoff, privacy and real alternatives. Relevant across financing systems but requires local languages, accessibility, offline/human alternatives and affordable receiving services.

**First-year planning:** Start as optional navigation and tested intake, not autonomous exclusion. Budget no decrease in admissions or clinician demand. Measure appropriate disposition, completed handoffs, missed emergencies, repeat contacts and access for nonusers.

**2040 scenarios:** Slow: information and navigation. Uneven: validated intake and low-risk resolution in specific pathways. High: a major first-contact route with safely resolved eligible cases and explicit escalation; human alternatives remain.

### Point-of-care screening and follow-up

**Current evidence:** ACCESS youth diabetes trial: screening 81/81 vs 18/82 analyzed controls; +78 percentage points (95% CI 69–87). Of 25 intervention participants with abnormal results, 16 received eye-care follow-up within six months (64%; study-reported 95% CI 43–81%, interval method not specified in the article's statistical-analysis section; independent exact Clopper–Pearson 95% CI 42.5–82.0%). [^hc-e107]

**Confidence and limits:** Strong trial-specific access effect; small follow-up subset without equivalent control follow-up denominator. No established treatment completion, long-term vision benefit or causal capacity mechanism.

**What transfers:** Whether the intervention removes a genuine access barrier, confirmatory service, cost, patient preference and reliable follow-up. Trial population and comparator differ from settings with limited camera or treatment access.

**First-year planning:** Expect the largest access improvement where conventional completion is low and on-site screening feasible; use local baseline and 0 to observed trial-sized gain as stress-test bounds, not a prediction. Protect follow-up slots and measure treatment where appropriate.

**2040 scenarios:** Slow: targeted point-of-care screening. Uneven: multiple validated screening pathways with follow-up. High: earlier access to appropriate detection across local teams; benefits depend on actual treatments and response.

### Hospital AI-ECG mortality alert

**Current evidence:** Taiwan multisite pragmatic RCT: 39 physicians, 15,965 patients; 90-day all-cause mortality 3.6% vs 4.3%, HR 0.83 (95% CI 0.70–0.99). Absolute difference from rounded rates −0.7 percentage points (about 7 fewer deaths per 1,000 in this trial). High-risk subgroup received more intensive care; mechanism not proven. [^hc-e187]

**Confidence and limits:** Direct randomized evidence of mortality benefit in the tested workflow, with uncertainty close to the null and limited external replication. Not a general effect of alerts, autonomous diagnosis or proof that capacity explains benefit.

**What transfers:** ECG availability, population, risk calibration, clinician response, ICU capacity, intervention fidelity. Requires ECG access, clinical response and suitable acute-care resources; not a community or low-capacity universal result.

**First-year planning:** Prioritize a locally validated replication where clinically justified; use zero mortality gain in base-case budget and observed difference as an upside sensitivity. Track mortality, escalation, ICU use, workload and costs.

**2040 scenarios:** Slow: targeted risk alert. Uneven: selected outcome-validated monitoring pathways. High: integrated multimodal surveillance with accountable response; mortality effect must still be demonstrated for each scope.

### Sepsis/deterioration alerts

**Current evidence:** US external retrospective validation of Epic Sepsis Model: 38,455 hospitalizations; 1,709/2,552 sepsis cases missed (67%); 6,971/38,455 hospitalizations flagged (18%); AUROC 0.63 at hospitalization level. [^hc-e441] A 2026 prospective study of the locally fine-tuned updated Epic Sepsis Model across four US health systems (227,091 encounters) found better discrimination than v1 within the study (v2 encounter-level AUROC 0.82–0.92), but positive predictive value was only 13–26% at site-specific thresholds targeting 60% sensitivity. At a 12-hour prediction horizon, 21–35 alerts needed evaluation per true prediction. Early sepsis without an available first-hour CBC was excluded (9.8–30.1% of baseline sepsis cases across sites); no clinical outcome effect was evaluated. [^hc-e853]

**Confidence and limits:** Direct evidence of poor historical external performance followed by improved updated-version discrimination with persistent alert burden; neither study establishes the effect on patient outcomes. Do not treat 2021 versus 2026 estimates from different cohorts as a head-to-head causal comparison.

**What transfers:** Case definition, calibration, threshold, prevalence, alert routing, staffed response and competing alerts. Requires reliable vital signs/records, calibration and timely response; paper-based facilities need distinct evaluation.

**First-year planning:** Do not assume mortality or staffing gains. Require silent local validation followed by prospective evaluation; report false alerts, missed events, time to meaningful response and alert workload.

**2040 scenarios:** Slow: narrow calibrated alerts. Uneven: effective local monitoring plus removal of low-value alerts. High: validated integrated surveillance with response resources and burden limits.

### TB chest-X-ray CAD

**Current evidence:** WHO's 2025 review identifies six products meeting its screening performance standards for people aged ≥15 ([policy statement](https://www.who.int/publications/i/item/9789240110373)). At 90% sensitivity in a Bangladesh study, qXR specificity was 74.3% and CAD4TB 72.9% ([primary study](https://pubmed.ncbi.nlm.nih.gov/34446265/)); South African pooled community case-control evaluation of CAD4TB v7 (501 microbiologically confirmed cases, 938 controls) reported 44.9% specificity at 90% sensitivity ([study](https://pubmed.ncbi.nlm.nih.gov/40021309/)).

**Confidence and limits:** Strong guidance and diagnostic accuracy evidence for specific products/populations; substantial setting variation, including lower discrimination in HIV-positive and asymptomatic participants in the South African evaluation. Not confirmatory diagnosis or proven mortality reduction.

**What transfers:** High-burden settings with X-ray access but limited readers; local prevalence, calibration, sputum testing and treatment availability.

**First-year planning:** Plan screening throughput and confirmatory-test demand using local prevalence and accuracy. At 1,000 screened with assumed 5% prevalence, 90% sensitivity and 70% specificity, expect 45 true and 285 false positives requiring further assessment, not 330 TB diagnoses. At the same assumed prevalence and sensitivity but 44.9% specificity, about 568 people would screen positive (45 true, 523 false), and five true cases would screen negative in either scenario. This is hypothetical transfer stress-testing, not an observed study prevalence or a prediction.

**2040 scenarios:** Slow: targeted reader support. Uneven: mobile CAD plus molecular confirmation. High: integrated case finding and treatment linkage; no assumption of autonomous diagnosis.

### Retinopathy in community screening

**Current evidence:** Thailand prospective cohort: 7,651 analyzed of 7,940 screened for inclusion; 2,412 referred for DR, macular edema, ungradable images or low acuity; vision-threatening DR sensitivity 91.4% (95% CI 87.1–95.0), specificity 95.4% (94.1–96.7) ([study](https://pubmed.ncbi.nlm.nih.gov/35272972/)). India pragmatic study (600 across three models): offline AI sensitivity for referable DR 93.3% (95% CI 68.1–99.8), specificity 85.1% (76.9–91.2); Table 2 reports 138/362 (38%) ungradable eyes after excluding another 38 ungradable images misclassified as DR from 400 initial eye images ([study](https://pubmed.ncbi.nlm.nih.gov/41857844/)).

**Confidence and limits:** Prospective accuracy/feasibility, not randomized prevention of blindness; Thai safety over-read and manufacturer funding; Indian wide intervals and exclusions, with 176/400 (44%) initially acquired community-arm eye images described as ungradable in the reported flow (not a patient-level rate). Accuracy conditional on evaluable images is not effective sensitivity across all eligible patients.

**What transfers:** Community settings with cameras, trained operators and reliable referral; offline service can address connectivity but not cataracts or treatment shortage.

**First-year planning:** Measure screening coverage, all acquired images including failures, patient-level gradability and appropriate referral and completed treatment. Budget repeat imaging, examination for ungradable cases and referral, not avoided ophthalmologist jobs.

**2040 scenarios:** Slow: assisted screening. Uneven: local and offline pathways. High: accessible screening with reliable sight-saving care.

### Maternity point-of-care ultrasound

**Current evidence:** Prospective diagnostic accuracy study enrolled 400 participants with viable singleton nonanomalous first-trimester pregnancies in Zambia and US, with paired assessments for 399. Against gestational age established by first-trimester crown-rump length, at 14–27 weeks, novice blind sweeps with integrated AI versus credentialed sonographer biometry gave mean absolute error 3.19 vs 3.03 days, difference 0.16 days (95% CI −0.14 to 0.45), meeting the prespecified ±2-day equivalence margin ([primary study](https://pubmed.ncbi.nlm.nih.gov/39088200/)); earlier study found accuracy comparable to expert biometry ([NEJM Evidence](https://doi.org/10.1056/EVIDoa2100058)).

**Confidence and limits:** Diagnostic validation in a selected cohort with early dating established, not maternal or neonatal mortality evidence, comprehensive anomaly detection, or proof of safe unassisted obstetric management. Late presentation without a reliable early reference requires separate evaluation.

**What transfers:** Facilities lacking sonographers, but needing devices, trained operators, power, referral and emergency obstetric capacity.

**First-year planning:** Assess usable scans, dating error against reference, change to appropriate care, time/travel and urgent referrals; budget equipment and supervision.

**2040 scenarios:** Slow: limited dating assistance. Uneven: validated midwife-operated pathways. High: integrated accessible maternity assessment within tested scope.

### Administrative transactions and revenue-cycle support

**Current evidence:** HealthAdminBench primary preprint: 135 simulated tasks; best end-to-end success 36.3% ([primary paper](https://arxiv.org/abs/2604.09937); [E260](../../evidence/SOURCES.md#e260)).

**Confidence and limits:** Simulated performance, not causal workload, savings or clinical access evidence. Faster incorrect decisions can cause harm.

**What transfers:** Applies in systems with substantial billing, coverage and authorization work, particularly fragmented insurance; compare with simplification and structured exchange.

**First-year planning:** Plan zero autonomous savings initially; stress-test supervised net minutes and measure correct execution, time to care, inappropriate denials, patient cost and work on both sides.

**2040 scenarios:** Slow: evidence extraction. Uneven: verified transaction preparation and bounded execution. High: simpler interoperable administration with accountable access; avoid payer/provider automation arms races. [US companion](US_COMPANION.md#4-administrative-ai-make-appropriate-care-easier-not-denials-faster).

These effects should guide portfolio selection. The [US policy and executive companion](US_COMPANION.md) applies them to fragmented payment, administrative workflows and American clinical governance. Relatively mature, narrow workflows with direct comparative evidence are better candidates for scaled implementation than an unevaluated clinical agent. Even in a high-capability future, improvements in screening, reasoning and access must not be added together as if they were independent gains in the same patient or budget.

## Budget in units that travel

Report reads, qualified-worker minutes by cadre, tests, appropriate completed episodes, additional required referrals, patient journeys and patient time before assigning local prices. Do not count a saved reader-minute and the additional service performed in that minute as two independent benefits. Use local tender prices and fully loaded marginal resource cost; include connectivity, devices, maintenance, power, translation, training, oversight, physical examination, transport, medicines and receiving capacity. Current health expenditure per resident from [WHO GHED](https://apps.who.int/nha/database) or the [World Bank series](https://data.worldbank.org/indicator/SH.XPD.CHEX.PC.CD) is a useful context denominator: annual incremental cost divided by residents served, then divided by same-year expenditure per resident in consistent currency. It is not the share of a ministry's discretionary budget. The program can be inexpensive for a wealthy system and unaffordable for a district with scarce medicines.

A common worked unit: 100 workers with four eight-hour clinical equivalents per week and 46 weeks per year saving 7.5 minutes per equivalent would release 2,300 hours before additional workload not captured by that measure. A validated 30% reduction in 100,000 reads would release 30,000 reads, not 30,000 hours or jobs. An additional 1,000 appropriate referrals may require more specialist time even if first-contact time falls. Compare the entire portfolio with ordinary service improvement and report incremental cash cost, verified cash offsets, capacity by role, and patient outcomes separately.

Three worked budgets apply this approach: [United States, 1,000 physicians](US_COMPANION.md#7-a-worked-first-year-budget), [England, historical prices and a 100-seat example](../../systems/england/EXPECTED_EFFECTS_EXAMPLE.md), and [a constrained Indian district, connectivity and community care](../../systems/india/CONSTRAINED_DISTRICT_EXAMPLE.md). The England price evidence is preserved in its own case rather than generalized. A Taiwanese AI-ECG trial-based economic analysis estimated mean 90-day costs of US$6,204 vs $5,803 and $59,500 per death averted (95% CI −$4,657 to $385,950); this is an uncertain specific economic result, not a universal alert price. [^hc-e718]

## 2030 and 2040: a scenario envelope for first contact and the limiting qualified worker

These numerical ranges are **service-anchored planning sensitivities conditional on stated assumptions**, not calibrated AI forecasts, probabilities, confidence intervals, or targets that justify staffing changes. The model covers one locally identified limiting qualified worker in first-contact/primary care: a physician, nurse, clinical officer, pharmacist or community health worker within the worker's authorized scope. The 20-minute baseline is illustrative, not a universal worker-time estimate. It does not model whole-hospital, specialist or total clinical labor, national staffing or health outcomes. The hospital alert and screening evidence above is not added to this time model. They are intentionally broad and apply to a hypothetical primary-care/first-contact service with safe integration and measured baseline; no global adoption projection is claimed. Use a fixed eligible mix of episodes with a constant appropriate resolution rate and the same clinical scope in all comparisons; keep repeat contacts, transfers, failures and unresolved needs in the episode accounting. If resolution or safety worsens, the time estimate is not a comparable efficiency improvement.

## Empirical anchors from different health systems

None of these services measures safe causal substitution by general-purpose AI. They establish the scale and mechanisms of existing first-contact or specialist-support alternatives, with different denominators.

| Service | Observed activity or outcome | Transfer boundary |
|---|---|---|
| England NHS 111, 2024/25 | 8.4% telephone and 7.6% completed online triages ended with self-care advice; digital starts represented 29.2% of combined online starts and telephone calls | Advice is not resolved care; contacts are not unique people. [Detailed case](../../systems/england/EXPECTED_EFFECTS_EXAMPLE.md) |
| Sweden 1177, Jönköping 2014–15 | About 27.6% of eligible calls ended with wait-and-see advice and no recorded visit within 72 hours | Nurse-led, regional, historical; no significant overall visit-rate reduction. [Study](https://doi.org/10.1136/bmjopen-2021-051233) |
| India eSanjeevani | Official release reports more than 500 million cumulative teleconsultations, milestone reached 15 September 2026 | Provider-led telemedicine at scale; cumulative activity, not unique patients, completed referrals or AI-only resolution. [Government release](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2319427&lang=2&reg=48) |
| Brazil large-scale telehealth | A 2014 satisfaction survey (n=571) reported referral avoidance in 78% of surveyed teleconsultations | Selected responses, not a population-wide causal effect or verified treatment. [Study](https://pubmed.ncbi.nlm.nih.gov/26262289/) |
| Brazil TeleNordeste | Later quasi-experimental analysis associated exposure with a −0.356 percentage-point change in referral rates in the unadjusted specification | Much smaller population-level estimate than selected consultation reports; residual confounding and appropriateness require appraisal. [Study](https://pubmed.ncbi.nlm.nih.gov/42780686/) |
| US safety-net telephone triage | Study of uninsured and Medicaid patients reported self-care decisions for more than 43% of calls | Selected callers and decisions, not actual safely avoided encounters. [Study](https://pubmed.ncbi.nlm.nih.gov/26409919/) |

The English and Swedish observations inform the scale of the illustrative q assumptions below, but neither validates even the low end of the range. They measure advice and recorded contacts, not incremental clinically appropriate resolutions relative to a counterfactual. The Indian service establishes implementation scale; Brazilian teleconsultation establishes a potential specialist-support mechanism, and the US example illustrates a different selected population. None identifies a transferable q or p. Do not pool unlike outcomes. Re-estimate p, q and work by cadre using local data, including patients who could not access digital services and those who ordinarily had no qualified encounter.

Define an episode from first help-seeking contact through an appropriate resolution or documented unresolved status within a prespecified horizon. Let:

- p = share of all eligible first contacts actually initiated through an AI-led intake (including supported access, excluding ordinary clinician-led visits merely using scribes). A patient who bypasses the tool or cannot access it remains in the denominator.
- q = fraction of AI-led first contacts appropriately resolved without the routine encounter with the limiting qualified worker that the conventional pathway would have required. An unsafe refusal, loss to follow-up or unknown resolution does not qualify. Some appropriately resolved episodes may still need other professionals or physical services.
- b = baseline attributable limiting-worker minutes per episode, including the routine encounter and follow-up; choose 20 minutes for this example only.
- h = additional limiting-worker minutes averaged across each AI-led contact for verification, exception handling and governance beyond ordinary encounter time, assumed 1–3 minutes for illustration. If the real burden is larger, substitute it.
- Average limiting-worker minutes per eligible episode (under equal resolution) = b − p × q × d + p × h, where d is the mean conventional limiting-worker time avoided among qualifying resolutions, excluding additional review already counted in h. For the table only, set d = b = 20, which yields b × (1 − p × q) + p × h. This may overstate savings if AI chiefly resolves short, simple encounters; estimate d in the qualifying subgroup rather than assume it equals the overall baseline. Include changes in ordinary work on nonqualifying episodes, fixed programme work, repeat contacts and failures when not already reflected in h or d; use observed times, not zero.

| Scenario | Year | AI-led first contacts p | Appropriately resolved without routine limiting-worker encounter, among AI-led q | Share of all eligible episodes with such resolution p × q | Limiting-worker minutes per episode, illustrative baseline 20 |
|---|---:|---:|---:|---:|---:|
| Slow | 2030 | 5–15% | 5–10% | 0–2% | 19.8–20.3 |
| Slow | 2040 | 10–25% | 5–15% | 0–4% | 19.5–20.5 |
| Uneven | 2030 | 15–30% | 8–20% | 1–6% | 19.1–20.5 |
| Uneven | 2040 | 25–50% | 15–30% | 3–15% | 17.5–20.0 |
| High capability | 2030 | 20–35% | 15–25% | 3–9% | 18.6–20.0 |
| High capability | 2040 | 45–75% | 25–50% | 11–38% | 13.2–19.1 |

The low and high minute values are the minimum and maximum across the eight corners of each independent p, q and h assumption box, rounded outward to one decimal. The percentage product range is rounded outward to whole percentages. There is no assumption that these corners are equally likely or even jointly feasible in a specific service.

The slow scenario uses low adoption and substitution assumptions; uneven progress expands across validated pathways; high capability requires much wider safe scope, reliable integration and patient access. None of the observed services measures causal AI substitution, and the scenario bounds are judgmental rather than conservative estimates guaranteed by evidence. A local programme with little connectivity or no safe authorization may have zero coverage or greater workload. Higher substitution is conceivable in a high-capability future, but the present evidence does not justify assigning it a probability or making it a central budget assumption.

Under the service-anchored high-capability 2040 assumptions, the model yields 13.2–19.1 limiting-worker minutes per comparable episode rather than 20. The slow 2040 range is 19.5–20.5, and the uneven range 17.5–20.0. These numbers should not be quoted as national staffing forecasts. If demand doubles, total minutes of that cadre are twice the per-episode estimate for the original volume. For example, at 15 minutes instead of 20 and twice the number of episodes, total time rises by 50%. Even when physician time falls, nursing, laboratory, pharmacy, specialist or emergency capacity may have to increase.

**Three tests before using the time dividend.** First, at p=60%, q=35% and h=2 minutes, assuming d=20 yields 17 minutes per episode. If the qualifying encounters avoid only 8 minutes each, time is 19.52 minutes instead. At fixed volume the reductions are 15% and 2.4%, respectively. Second, if volume increases by a factor g, total limiting-worker time relative to baseline is g × m / b, where m is the new minutes per episode. In the first example, the workload break-even is 20/17, or about 17.6% demand growth; in the short-encounter example it is 20/19.52, or about 2.5%. These are workload thresholds, not staffing forecasts. Third, with zero appropriate AI-only resolution (q=0) and h=5 minutes at p=60%, time rises from 20 to 23 minutes per episode. If clinically significant extra downstream work is not captured in h, include that separately. The framework should never reward unmet need, undertriage or truncated accounting. Report limiting-worker minutes per *appropriately resolved* episode separately by dividing all observed attributable limiting-worker minutes, including those spent on unresolved cases, by the observed number of appropriately resolved episodes. The illustrative table equals that measure only under the explicit simplifying assumption of full resolution, which is not an empirical claim. At a 90% baseline resolution rate, 20 minutes per eligible episode means 22.22 minutes per appropriately resolved episode. At 17 minutes and 75% resolution, the corresponding value is 22.67 minutes: apparent per-episode productivity improves while both coverage and time per resolution worsen. A decline in appropriate care or safety invalidates the comparable-efficiency interpretation even when the ratio happens to improve.

## Patient burden and other binding resources

Alongside scarce-worker minutes, report total patient/caregiver travel and waiting hours, out-of-pocket spending (fees, medicines, diagnostics and transport), and the number of people who receive appropriate resolution. Divide aggregate burdens across the eligible roster, including unresolved cases, by completed appropriate episodes; show the eligible-population denominator and missingness as well. If the alternative is no care, new appropriate visits may increase travel and spending while improving health; do not score this as a failure without considering outcomes and affordability. For example, among 1,000 appropriate resolutions, 200 genuinely unnecessary journeys avoided at a locally measured two hours and 150 local currency units per round trip release 400 patient-hours and 30,000 currency units; additional required care and trips must be deducted from the net. Track workload transfers to every cadre and reassess which resource is limiting as adoption changes. A scarce rural clinical officer's time and a hospital radiologist's reading time are not interchangeable.

## What not to expect

- No automatic reduction in total healthcare spending: integration and newly met needs can raise expenditure even when specific tasks get cheaper.
- No staff cuts justified by benchmark scores, projected AI contact share or unconverted time savings.
- No reliable downstream health gain from an earlier signal alone if necessary follow-up, examination or treatment cannot be delivered; capacity is a hypothesis to measure, not the sole explanation for failure.
- No established general population mortality improvement, universal safe autonomy or global adoption fraction from the current studies. The positive AI-ECG hospital trial is a specific demonstrated mortality benefit, not a general population estimate.
- No assumption that public AI reduces urgent-care use. It may uncover previously unmet need or induce unnecessary demand.

## Make the expectations accountable

Before a budget is approved, specify the denominator, comparator, full cost, implementation ramp, expected magnitude and uncertainty for each selected intervention. In the first year, report actual uptake, task time, workload transfer, clinical endpoints, inappropriate care and missed outcomes; publish deviations from the planning assumptions. Every two years, revise p, q, b and h using representative service data and compare the scenario envelope with observed performance. Publish negative findings and adjust deployment or stop where evidence warrants. The 2040 scenario is valuable precisely because its assumptions can be replaced as evidence accumulates.

## References

[^hc-e003]: Rotenstein LS, Holmgren AJ, Thombley R, et al. Changes in Clinician Time Expenditure and Visit Quantity With Adoption of Artificial Intelligence–Powered Scribes: A Multisite Study. JAMA. 2026;335(16):1408–1417. https://doi.org/10.1001/jama.2026.2253 ; https://pubmed.ncbi.nlm.nih.gov/41920565/ [Source record E003](../../evidence/SOURCES.md#e003).

[^hc-e006]: Agweyu A, Mwaniki P, Menon V, et al. Generative AI-enabled clinical decision support system in primary care: a pragmatic, cluster-randomized trial. Nat Med. 2026;32(8):3032–3039. https://doi.org/10.1038/s41591-026-04503-6 ; https://pubmed.ncbi.nlm.nih.gov/42362867/ [Canonical E006](../../evidence/SOURCES.md#e006). Direct primary PubMed abstract, figures and competing-interest statement opened 2026-12-08; publisher and PMC HTML blocked. 103 clinician clusters, 16 facilities; 9,691 enrolled and 9,347 analyzed, with post-enrollment exclusions. Raw counts differ in direction from adjusted OR. No demonstrated superiority, equivalence or rare-event safety. Penda Health stock options disclosed by two authors; OpenAI supplied in-kind support, no reported role in trial analysis or publication.

[^hc-e026]: Gommers J, Hernström V, Josefsson V, et al. Interval cancer, sensitivity, and specificity comparing AI-supported mammography screening with standard double reading without AI in the MASAI study. Lancet. 2026;407:505–514. https://doi.org/10.1016/S0140-6736(25)02464-X ; https://pubmed.ncbi.nlm.nih.gov/41620232/ [Source record E026](../../evidence/SOURCES.md#e026).

[^hc-e037]: Afshar M, Baumann MR, Resnik F, et al. A Pragmatic Randomized Controlled Trial of Ambient Artificial Intelligence to Improve Health Practitioner Well-Being. NEJM AI. 2025;2(12). https://doi.org/10.1056/aioa2500945 ; https://pubmed.ncbi.nlm.nih.gov/41625485/ [Source record E037](../../evidence/SOURCES.md#e037).

[^hc-e038]: Goh E, et al. Large Language Model Influence on Diagnostic Reasoning: A Randomized Clinical Trial. JAMA Netw Open. 2024;7(10):e2440969. https://doi.org/10.1001/jamanetworkopen.2024.40969 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11519755/ ; https://pubmed.ncbi.nlm.nih.gov/39466245/ [Canonical E038](../../evidence/SOURCES.md#e038). Direct primary PMC HTML Methods, Results, Tables 1–3 and Discussion inspected 2026-12-08. 50 physicians, 244 completed cases, three standalone model runs; primary rubric, exploratory standalone comparison, not patient care. Time contrast −82 seconds (95% CI −195 to 31); prose p=.20, Table 3 p=.15. No inferred correction. Supplement, scoring and independence appraisal pending.

[^hc-e039]: Qazi IA et al. Automation Bias in Large Language Model-Assisted Diagnostic Reasoning among Physicians Trained in AI Literacy — A Randomized Clinical Trial. NEJM AI. 2026. https://doi.org/10.1056/AIoa2501001 ; https://pubmed.ncbi.nlm.nih.gov/42932681/ [Source record E039](../../evidence/SOURCES.md#e039).

[^hc-e089]: Large language model diagnostic assistance for physicians in a lower-middle-income country: a randomized controlled trial. https://doi.org/10.1038/s44360-025-00007-8 [Source record E089](../../evidence/SOURCES.md#e089).

[^hc-e090]: Goh E, Gallo RJ, Strong E, et al. GPT-4 assistance for improvement of physician performance on patient care tasks: a randomized controlled trial. Nat Med. 2025;31:1233–1238. https://doi.org/10.1038/s41591-024-03456-y ; https://pubmed.ncbi.nlm.nih.gov/39910272/ ; correction https://doi.org/10.1038/s41591-025-03586-x [Source record E090](../../evidence/SOURCES.md#e090). December 2026 author correction: https://doi.org/10.1038/s41591-026-04848-y (case counts corrected; no effect-estimate revision described).

[^hc-e107]: Wolf RM, Channa R, Liu TYA, et al. Autonomous artificial intelligence increases screening and follow-up for diabetic retinopathy in youth: the ACCESS randomized control trial. Nat Commun. 2024;15:421. https://pubmed.ncbi.nlm.nih.gov/38212308/ ; https://doi.org/10.1038/s41467-023-44676-z ; https://pmc.ncbi.nlm.nih.gov/articles/PMC10784572/ [Canonical E107](../../evidence/SOURCES.md#e107). Primary full text rechecked 2026-12-08; independent appraisal pending.

[^hc-e110]: Improving Colorectal Cancer Detection with AI-Assisted Colonoscopy: A Systematic Review and Meta-Analysis of 38 RCTs with GRADE Assessment (2025). https://pubmed.ncbi.nlm.nih.gov/41417282/ [Source record E110](../../evidence/SOURCES.md#e110).

[^hc-e187]: Lin CS, Liu WT, Tsai DJ, et al. AI-enabled electrocardiography alert intervention and all-cause mortality: a pragmatic randomized clinical trial. Nat Med. 2024;30:1461–1470. https://doi.org/10.1038/s41591-024-02961-4 [Source record E187](../../evidence/SOURCES.md#e187).

[^hc-e234]: Woznitza N, et al. AI-based chest X-ray prioritization in the lung cancer diagnostic pathway: the LungIMPACT randomized controlled trial. Nat Med. 2026;32:1737–1744. https://doi.org/10.1038/s41591-026-04253-5 [Source record E234](../../evidence/SOURCES.md#e234).

[^hc-e292]: Anthony AE, et al. Real-Time Computer-Aided Detection During Colonoscopy—Effects on Advanced, Diminutive, and Non-Neoplastic Lesion Detection: A Systematic Review and Meta-Analysis of Randomized Trials. Dig Dis Sci. 2026. https://doi.org/10.1007/s10620-026-10269-1 ; https://pubmed.ncbi.nlm.nih.gov/42842165/ [Source record E292](../../evidence/SOURCES.md#e292).

[^hc-e441]: Wong A, Otles E, Donnelly JP, et al. External Validation of a Widely Implemented Proprietary Sepsis Prediction Model in Hospitalized Patients. JAMA Intern Med. 2021;181:1065–1070. https://doi.org/10.1001/jamainternmed.2021.2626 [Source record E441](../../evidence/SOURCES.md#e441).

[^hc-e468]: Hernström V, et al. Screening performance and characteristics of breast cancer detected in the Mammography Screening with Artificial Intelligence trial (MASAI). Lancet Digit Health. 2025;7:e175–e183. https://doi.org/10.1016/S2589-7500(24)00267-X ; https://pubmed.ncbi.nlm.nih.gov/39904652/ [Source record E468](../../evidence/SOURCES.md#e468).

[^hc-e718]: Hsieh PH, Lin C, Lin CS, et al. Economic analysis of an AI-enabled ECG alert system: impact on mortality outcomes from a pragmatic randomized trial. npj Digit Med. 2025;8:348. https://doi.org/10.1038/s41746-025-01735-7 [Source record E718](../../evidence/SOURCES.md#e718).

[^hc-e781]: Bean AM, Payne RE, Parsons G, et al. Reliability of LLMs as medical assistants for the general public: a randomized preregistered study. Nat Med. 2026;32:609–615. https://doi.org/10.1038/s41591-025-04074-y [Source record E781](../../evidence/SOURCES.md#e781).

[^hc-e782]: Bean AM, Payne RE, Parsons G, et al. Publisher Correction: Reliability of LLMs as medical assistants for the general public: a randomized preregistered study. Nat Med. 2026;32:1937. https://doi.org/10.1038/s41591-026-04404-8 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13190294/ [Source record E782](../../evidence/SOURCES.md#e782). Corrects figure-axis labels; no outcome revision is described.

[^hc-e852]: Impact of LLM assistance on physician decision-making: a multi-country randomized controlled trial. npj Digital Medicine (2026). https://doi.org/10.1038/s41746-026-03111-5 ; https://clinicaltrials.gov/study/NCT07374926 [Source E852; claim C629](../../evidence/SOURCES.md#e852).

[^hc-e853]: Wong A, Currey D, Schwinne M, et al. Multicenter Prospective Validation of an Updated Proprietary Sepsis Prediction Model. JAMA Netw Open. 2026;9(2):e260181. https://doi.org/10.1001/jamanetworkopen.2026.0181 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12949446/ [Source record E853](../../evidence/SOURCES.md#e853).
