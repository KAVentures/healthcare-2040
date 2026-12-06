# Encounter redesign: previsit understanding, documentation and usable time

Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance. 6 December 2026. Proposed implementation and comparative evaluation guide, not clinical advice, validated effect, staffing forecast or authorization.

## 1. Evidence and limits

Three recent reports answer different questions.

- A 300-person randomized outpatient neurosurgery study tested a quality-checked previsit summary. Patient-rated interaction quality improved by 0.17 FAPI scale points (95% CI 0.05–0.29). Median consultation duration was 25 versus 33 minutes, with a reported geometric-mean ratio of 0.79 (0.70–0.88). Physicians' own autonomy-support scores were modestly lower. Secondary intervals were not adjusted for multiple comparisons.[^hc-e021]
- In a primary-care interrupted time-series involving 220 clinicians in 36 clinics and 314,845 encounters, modeled note-writing time ratios relative to the pre-access period were 0.93 at access and 0.84 at day 150. Day-150 work relative value units were 1.02 times the modeled comparator, with 95% credible interval 1.01–1.04. No initial wRVU change was reported. Early note-closure improvement did not persist at day 150.[^hc-e671]
- In a 20-ED observational analysis involving 275 attendings, AI-scribed notes had 2.4 fewer adjusted active minutes, later initiation and greater length. The adjusted 72-hour return difference was −0.8 percentage points (95% CI −1.5 to −0.1). Selection, exposure ascertainment and limited follow-up constrain interpretation; the corresponding author disclosed a rollout role.[^hc-e672]

These data justify testing encounter-level redesign, not treating shorter consultations or longer notes as intrinsically beneficial. They do not establish that less note time increases staffed visits, that billed units represent net savings, or that a scribe reduces adverse events. The previsit intervention included quality checking; its result cannot be attributed to an unreviewed chatbot. Independent critical appraisal, complete missingness and protocol review remain pending.

## 2. Four candidate service designs

| Design | Preparation | During visit | After visit |
|---|---|---|---|
| A: optimized conventional | Existing record and accessible written information | Conventional care and documentation | Usual review and follow-up |
| B: scribe only | Same as A | Consented/authorized recording or approved alternative; clinical responsibility unchanged | Review, correct and sign draft, route tasks |
| C: quality-checked previsit summary | Authorized records, source-linked summary, review, accessible delivery | Clinician addresses questions and verifies facts | Appropriate written plan and follow-up |
| D: combined | Same preparation as C | Scoped scribe plus clinician workflow | Reconcile source summary, actual decisions, draft, obligations and corrections |

The study of C did not test D. Combined workflows can interact positively or negatively. A factorial randomized design may estimate interaction when feasible; a staged service evaluation is another option with explicit temporal and site confounding. Include non-AI improvements such as shorter templates, administrative task redistribution and patient preparation materials. Do not select only encounters with successful transcription.

## 3. Patient-facing architecture

Before the visit, establish source identity, date, correction status, patient-language needs and authorized purpose. The generated summary should distinguish verified findings from uncertainty, not independently interpret a new diagnosis or instruct a patient to change treatment. Provide clinically reviewed routes for corrections and questions. Avoid releasing an outdated summary once material findings have changed. Patient-facing and clinician-facing documents are different products; neither should be silently substituted for the other.

During the visit, use only a locally authorized recording and processing route; make non-recorded care practicable where required or chosen. Determine notice, consent or other lawful basis, retention and deletion under local law. Protect confidential conversation and third-party information; stop capture when the authorized boundary changes. Clinicians must be able to review the actual draft and source context, correct errors and preserve responsibility for the signed record.

After the visit, separate completed clinical decisions, draft documentation, signed record, placed order, acknowledged referral and actual follow-up. If the note contains an apparent action that was not authorized or executed, do not treat it as done. A concise accurate note is preferable to a longer unverified note. Design for accessibility and correction even after the software version changes.

## 4. Operational accounting

Establish a common exposure denominator: all eligible scheduled encounters; separately report attendance, access to the tool, actual use, refusal, technical failure, summary review, successful draft, correction time and signed records. Preserve canceled and incomplete visits in service-level evaluation.

Record time by role and setting. Count previsit review, in-visit work, postvisit editing, after-hours time, technical support, patient queries, interpretation, audit sampling, downstream clarification and correction. Avoid double counting when clinician work overlaps another activity. Sample direct observation and EHR telemetry together; active note time is not total paid work. Report distribution across specialties and shifts.

For each service, specify in advance which benefits should be realized: greater patient time, reduced unpaid labor, more access, improved continuity, less staff strain, or genuine budget saving. These are different outcomes. If management uses released time for extra appointments, verify appointment demand, staffed room and receiving capacity, and actual appropriate completed care. Do not impose throughput quotas based only on modeled documentation reduction.

### Worked fictional accounting

A 100-encounter service reports 300 minutes less initial documentation time. The added previsit review is 120 minutes, postvisit correction 60 minutes and service support 30 minutes. Assuming these are nonoverlapping incremental minutes and no other work changes, net labor-time release is 90 minutes. If an additional encounter requires 25 minutes of the relevant clinician plus a staffed room and support, the arithmetic upper bound from 90 interchangeable minutes is three whole encounters, not twelve. If the released minutes belong to another role or are too fragmented, even three may not be feasible. Clinical outcomes, staff wellbeing and budget realization must be assessed separately.

Fictional 2×2 interaction example, average total minutes relative to A: A=0, B=−3, C=−4, D=−5. Under additivity D would be −7; interaction is +2 minutes (−5−(−3)−(−4)+0), indicating a smaller combined time saving than the sum in this scenario. This is not a measured interaction or effect estimate.

## 5. Evaluation design

Pre-register population, randomization unit where feasible, treatment assignment versus exposure, version, primary endpoint, clinically meaningful effect, adverse outcomes and analysis. Select endpoints according to the service objective. For patient understanding, use validated or locally tested measures and independent assessment rather than assuming satisfaction equals comprehension. For workload, measure total role-specific time and overtime. For quality, independently review errors and omissions under a prespecified sampling plan, including failed generations. For downstream outcomes, define ascertainment windows and missing data.

| Domain | Example measure | Balancing measure |
|---|---|---|
| Patient understanding | Prespecified comprehension and ability to state plan | Distress, false reassurance, accessibility |
| Communication | Patient-reported interaction and autonomy support | Clinician perspective, unresolved questions |
| Workload | Total paid/unpaid minutes per eligible episode | Shifted work, preparation, correction |
| Documentation | Clinically relevant completeness and factual accuracy | Fabrication, copied outdated facts, excessive length |
| Throughput | Appropriate completed encounters per staffed session | Waits, downstream load, unserved requests |
| Safety | Independently adjudicated material error and clinical harm where feasible | Unreviewed cases, limited follow-up, subgroup coverage |
| Economics | Incremental resource cost and actual budget effect | License, training, review, exit and support |

Analyze randomized assignment separately from actual use; optional adoption may correlate with workload, language, case complexity and clinician behavior. In interrupted time-series, document intervention date, pretrend, seasonality, concurrent changes, clustering and model assumptions. In ED within-clinician comparisons, case-level selection can persist despite adjustment. A short-window return endpoint cannot rule out other harms.

## 6. Proposed implementation sequence

Days 1–30: map actual documentation, communication and follow-up workflows; involve patients and staff; establish current outcome baselines and consent/privacy requirements. Days 31–60: specify contracts, error taxonomy, training, approved input sources, accessible alternatives and operational time measurement. Days 61–100: exercise synthetic and silent cases and evaluate locally approved pilot configurations. Months 4–12: reassess adoption, workload and actual patient/service outcomes at prespecified times; maintain a conventional route and monitor new versions. Do not expand if the receiving service cannot manage actual workload or if clinically important unresolved errors exceed approved limits.

Proposed acceptance cases (not executed): absent or corrected report; uncertain finding translated as certain; patient declines recording; interpreter present; third-party confidential information; note attributes relative's condition to patient; omitted allergy; old medication list copied; stated order not executed; patient cannot access summary; late documentation hides urgent result; simultaneous clinician and system edits; summary review queue exceeds staffed capacity; model change alters template; after-hours burden moves to another role; faster consultation increases unaddressed questions.

## 7. Evidence-to-decision record

Document selection of service design, approved scope, comparator, population, actual version, measured benefits, distinct safety outcomes, missingness, subgroup uncertainty, financing and accountable review. Publish null and adverse findings. A more capable model may warrant faster evaluation, but no particular workflow is authorized by this document.

## References

[^hc-e021]: Benker-Hasani E, Richter S, Buszello C et al. Effect of Previsit AI-Generated Document Summaries on Consultation Time and Patient-Physician Communication — The AI-INFOCARE Randomized Controlled Trial. NEJM AI. 2026;3(11):AIoa2600136. https://doi.org/10.1056/AIoa2600136 ; https://pubmed.ncbi.nlm.nih.gov/42932468/. [Canonical E021](../../evidence/SOURCES.md#e021). Direct PubMed metadata and abstract opened 2026-12-06. Single-center randomized trial of quality-checked AI summaries before outpatient neurosurgery consultation. Full-text independent appraisal pending; no clinical outcome estimate.

[^hc-e671]: Waken RJ, Lou SS, Hofford M et al. Longitudinal effects of ambient artificial intelligence scribe use on documentation burden and financial productivity in primary care: a quasi-experimental study. J Am Med Inform Assoc. 2026;33(12):2207–2214. https://doi.org/10.1093/jamia/ocag151 ; https://pubmed.ncbi.nlm.nih.gov/42893542/. [Canonical E671](../../evidence/SOURCES.md#e671). Indexed primary PubMed metadata and complete abstract rechecked 2026-12-06; direct PubMed and publisher opening blocked. Interrupted time-series of initial access, 220 clinicians, 36 clinics, 314,845 encounters. Published final abstract used, not earlier preprint. Model-based credible intervals, financial productivity not cash saving, nonrandom exposure; independent appraisal pending.

[^hc-e672]: Martini WA, Heaton H, Walker L, Urumov A, Rappaport D, Hodgson N. Ambient Artificial Intelligence Scribe Use and Objective Documentation Effort Among Emergency Physicians. Ann Emerg Med. Published online 27 October 2026. https://doi.org/10.1016/j.annemergmed.2026.08.737 ; https://pubmed.ncbi.nlm.nih.gov/42949694/. [Canonical E672](../../evidence/SOURCES.md#e672). Indexed primary PubMed metadata and complete abstract plus indexed publisher conflict disclosure checked 2026-12-06; direct PubMed and publisher opening blocked. Within-physician observational comparison across 20 EDs, 275 attending physicians; teaching/attestation encounters excluded. Exposure inferred from consent statement in note, not independent confirmation of every use. Corresponding author disclosed rollout champion role; no causal claim or independent appraisal.
