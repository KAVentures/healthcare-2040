# Diabetes care: bounded automated treatment, continuity and patient choice

Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance. 6 December 2026. Proposed service and evaluation framework, not individual treatment advice, device selection, a dosing algorithm or authorization to deploy.

## 1. What bounded automation already demonstrates

Automated insulin delivery is a concrete example of limited-scope physiological feedback control. It differs from open-ended generative clinical decision-making: defined measurements, a device-specific controller, a physical actuator, validated intended use, monitoring and patient or clinical support. Evidence for one configuration cannot authorize another algorithm, hardware combination, condition or autonomous general medical agent.

| Population and study | Comparative finding | Main qualification |
|---|---|---|
| Type 1 diabetes, 2022, 326 randomized | Adjusted 13-week HbA1c difference −0.5 percentage points (95% CI −0.6 to −0.3). [^hc-e722] | Control included existing technology; brief follow-up. |
| Insulin-treated type 2 diabetes, 2025, 319 randomized | HbA1c difference −0.6 points (−0.8 to −0.4); time in range +14 points (11–17). [^hc-e723] | Both arms received CGM; manufacturer-funded, 13 weeks. |
| Older adults with type 1 diabetes, 82 randomized crossover | Less CGM-measured time below range with two automated approaches. [^hc-e724] | Three 12-week periods; uncommon severe events. |
| Adult type 1 diabetes, dual-hormone, 2026, 243 randomized | Time in range improved versus injections, not significantly versus hybrid closed-loop. [^hc-e725] | Two distinct cohorts; high discontinuation and adverse-event concerns. |

The first trial reported 17.7 versus 10.8 severe hypoglycemia events per 100 participant-years (P=0.39). The type 2 trial reported one severe event in the intervention arm. These studies do not establish rare-harm equivalence or lifetime benefit. Related reports of the bionic-pancreas cohort must not be added as independent trials.[^hc-e722][^hc-e723]

For the older-adult crossover, the primary measurement was time below 70 mg/dL. Hybrid closed-loop and predictive suspension reduced this by 1.05 and 0.93 percentage points respectively versus sensor-augmented pump. The abstract's HbA1c sign differs from its interval. The opened PMC author manuscript Table 2 gives −0.20 percentage points (95% CI −0.30 to −0.10) for hybrid closed-loop versus sensor-augmented pump, with 76 and 70 period-specific HbA1c observations. Table 3 reports two ketoacidosis events during hybrid closed-loop and none during the other periods. Sparse events do not establish relative rare-harm risk. This is a table-specific reconciliation, not a publisher-issued correction or independent appraisal.[^hc-e724]

The November 2026 study reported 12-month adjusted time-in-range differences of +8.3 points (95% CI 1.0–15.6) against injections plus CGM (70 randomized), and −0.4 points (−3.7 to 2.9) against hybrid closed-loop (173 randomized). The reported 59/119 intervention discontinuations and nine versus two severe hypoglycemic events are important; event counts do not supply person-time rates or numbers of affected individuals. The null comparison is not equivalence. More comprehensive automation is not automatically more acceptable or effective.[^hc-e725]

## 2. Service architecture

| Component | Required assurance and service responsibility |
|---|---|
| Eligibility and shared choice | Qualified assessment, accessible explanation, alternatives, relevant device labeling and patient goals |
| Measurement | Compatible authorized sensor, correct units and timestamp, identifiable gaps, tested data path |
| Controller | Exact approved version/configuration, intended-use boundary, verified safety requirements and change history |
| Actuation | Compatible delivery equipment, independently validated interface, detection of failures, delivery evidence where available |
| Patient interface | Accessible training and support, understandable mode and failure state, tested safety notifications |
| Clinical service | Named responsible team, supplies and maintenance, clinically approved backup arrangements, follow-up |
| Lifecycle | Incident reporting, approved update path, compatibility review, replacement/exit and continued support |

Do not connect a general-purpose language model to a physical dosing actuator on the strength of conversational accuracy. A separate approval and evidence pathway is required for any change of medical-device function. Clinical or administrative agents may support education, appointments, supply coordination and authorized follow-up without controlling dosing. Protect personal data and avoid unnecessary cloud dependence where it would undermine continuity.

FDA documented missed smartphone alerts and changes affecting delivery, including notification settings, connected audio accessories and incompatible operating-system updates. The communication motivates end-to-end testing and version-specific training, not a population event rate or a recommendation to alter an individual patient's treatment.[^hc-e726]

## 3. Evaluation and operational outcomes

Define the precise approved product configuration, population, setting and comparator. Compare feasible alternatives, including improved conventional service, sensor-supported treatment, approved automated configurations and different training/support models. Keep direct physiological control distinct from advisory AI and administrative coordination. In comparative evaluation, preserve randomized assignment, actual exposure, discontinuation, missing measurements and follow-up. Avoid interpreting only successful users as the effect of offering a service.

Report HbA1c, prespecified glucose-range measures, severe events, device failure, treatment burden, sleep and experience, discontinuation, accessibility, actual clinical contact, supply reliability and cost. Longer-term complications, admissions and mortality require appropriate evidence rather than extrapolation from short glycemic trials. Device-specific event counts and person-time denominators should be retained separately. Do not compare trials as though they use identical eligibility and definitions.

A proposed clinical service must have trained staff and a workable, clinician-approved continuity arrangement for interruptions. Do not count a generated alert as an actual response; record whether support was accessible and concerns resolved. Patient choice includes declining a device or changing to another appropriate approach without losing care.

## 4. Illustrative economics and persistence

A fictional programme enrolls 100 people, with 30 discontinuing during the first year. A report of benefit among the 70 remaining users is not an estimate of the benefit of offering the service to all 100. If outcome data for the remaining users were complete and 49 improved, the all-enrolled improvement proportion is bounded by 49% to 79% without information about the 30 others. This is a simple missing-outcome illustration; discontinuation does not itself imply missing outcomes or nonresponse, and the assumptions are not empirical trial results.

For budgeting, separate acquisition, consumables, medications, compatible equipment, replacement, connectivity, training, technical support, clinical contacts, patient time, fallback, incident management and future costs. Report costs for all enrollees as well as continuing users; avoid hiding discontinued-device costs or shifting work to families. Do not book reduced complications or hospital savings without suitable comparative evidence.

## 5. Proposed acceptance exercises

These are prospective test specifications, not executed tests: incorrect patient/device assignment; stale measurement; loss of sensor communication; incompatible hardware; incorrect displayed units; incomplete supply; delivery failure; unexpected device mode; missing alert; inaccessible alert; new phone or accessory; unsupported OS change; unauthorized software update; uncertain previous delivery; unavailable clinical contact; language-access barrier; user unable to maintain equipment; unaffordable consumables; product discontinued; receiving service unable to provide approved alternative. Tests must use appropriate non-patient environments unless separately authorized. No real dosing settings or instructions are provided.

## 6. Implementation horizons

Days 1–30: map actual diabetes service access, device eligibility, patient priorities, technical support, supply gaps and alternatives. Days 31–60: agree regulatory scope, product-specific assurance, procurement, approved continuity arrangements, evaluation and equitable access. Days 61–100: exercise support and device transition procedures, verify approved workflows and initiate comparative evaluation only with proper authority. Months 4–12: reassess patient-level outcomes, severe events, persistence, affordability, support burden and actual cost. Maintain a non-digital care route and assess every material configuration change.

The 2040 objective is to extend reliable, bounded automation where comparative evidence justifies it, while preserving patient agency, care continuity and the capacity to manage exceptions. More capable automation is a hypothesis to evaluate, not a universal obligation.

## References

[^hc-e722]: Bionic Pancreas Research Group. Multicenter, Randomized Trial of a Bionic Pancreas in Type 1 Diabetes. N Engl J Med. 2022;387(13):1161–1172. https://doi.org/10.1056/NEJMoa2205225 ; https://pubmed.ncbi.nlm.nih.gov/36170500/. [Canonical E722](../../evidence/SOURCES.md#e722). Direct PubMed bibliographic record and indexed primary journal and PMC text checked 2026-12-06. Direct PMC full-text opening blocked. Randomized 13-week trial, 326 participants aged at least 6 years. Some control participants used existing hybrid closed-loop devices; related adult subgroup and extension reports not independent evidence. Rare adverse-event comparison imprecise; independent appraisal pending.

[^hc-e723]: Kudva YC, et al. A Randomized Trial of Automated Insulin Delivery in Type 2 Diabetes. N Engl J Med. 2025;392(18):1801–1812. https://doi.org/10.1056/NEJMoa2415948 ; https://pubmed.ncbi.nlm.nih.gov/40105270/. [Canonical E723](../../evidence/SOURCES.md#e723). Direct PubMed primary abstract, metadata, funding and registration NCT05785832 opened 2026-12-06. 319 adults with insulin-treated type 2 diabetes; both groups used continuous glucose monitoring. 13-week intermediate glycemic endpoints, manufacturer funding; no lifetime clinical benefit or universal safety inference.

[^hc-e724]: Automated Insulin Delivery in Older Adults with Type 1 Diabetes. NEJM Evid. 2025;4(1). https://doi.org/10.1056/EVIDoa2400200 ; https://pubmed.ncbi.nlm.nih.gov/39714936/. [Canonical E724](../../evidence/SOURCES.md#e724). Direct PubMed primary abstract and PMC author manuscript Methods and Tables 2–3 opened 2026-12-06 (https://pmc.ncbi.nlm.nih.gov/articles/PMC11840810/). Randomized crossover of 82 older adults. Table 2 confirms HbA1c difference −0.20 points (95% CI −0.30 to −0.10) for hybrid closed-loop versus sensor-augmented pump, reconciling abstract sign inconsistency; Table 3 gives separate event and participant denominators. Two ketoacidosis events during hybrid closed-loop, none during other periods. Author manuscript, not independently appraised version-of-record supplement; no definitive rare-harm inference.

[^hc-e725]: Jancev M, Snoek FJ, van der Meulen MP, et al. Dual-hormone fully closed-loop therapy versus multiple daily insulin injections or hybrid closed-loop therapy in adults with type 1 diabetes: a multicentre, open-label, randomised controlled trial. Lancet Reg Health Eur. 2026;70:101872. https://doi.org/10.1016/j.lanepe.2026.101872 ; https://researchinformation.umcutrecht.nl/en/publications/dual-hormone-fully-closed-loop-therapy-versus-multiple-daily-insu/. [Canonical E725](../../evidence/SOURCES.md#e725). Direct Utrecht institutional record reproducing article abstract, indexed primary publisher abstract and bibliographic identity checked 2026-12-06. Direct publisher opening blocked. Published November 2026; 243 participants, two distinct comparator cohorts. High intervention discontinuation and unequal severe hypoglycemia event counts; do not infer rates or cause without exposure details. Independent full-text appraisal pending.

[^hc-e726]: U.S. Food and Drug Administration. FDA Alerts Patients to Regularly Check Diabetes-Related Smartphone Device Alert Settings, Especially Following Phone Hardware or Software Changes: FDA Safety Communication. February 5, 2025. https://www.fda.gov/medical-devices/safety-communications/fda-alerts-patients-regularly-check-diabetes-related-smartphone-device-alert-settings-especially. [Canonical E726](../../evidence/SOURCES.md#e726). Direct FDA HTML, date, reported failure mechanisms and recommendations checked 2026-12-06. Historical US safety communication concerning smartphone-dependent alerts, not an incidence estimate, a complete global device-safety review or authorization for any specific device.
