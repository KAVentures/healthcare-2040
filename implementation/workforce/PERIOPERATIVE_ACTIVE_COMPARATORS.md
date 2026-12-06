# Perioperative intelligence: strong comparators and actual surgical outcomes

Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance. 6 December 2026. Proposed evaluation and implementation framework, not perioperative clinical guidance, physiological targets, a treatment protocol or device authorization.

## 1. Evidence as a sequence of questions

A technically effective warning is useful only if it improves the feasible clinical service. Four trials illustrate the distinction.

| Evidence | Outcome | Interpretation |
|---|---|---|
| HYPE, 2020, preliminary 68-patient trial | Median time-weighted hypotension 0.10 vs 0.44 mmHg. [^hc-e727] | Favorable physiological finding versus usual care, not clinical-outcome proof. |
| Multicentre abdominal surgery trial, 2025, 917 analyzed | Moderate/severe AKI 6.1% vs 7.0%; RR 0.89 (95% CI 0.54–1.49). [^hc-e728] | No demonstrated primary clinical benefit. |
| Higher pressure target trial, December 2026 issue, 100 randomized | Median burden 0.07 vs 0.16 mmHg; P=0.119. [^hc-e729] | No demonstrated superiority against proactive comparator. |
| Conventional alarm trial, December 2026 issue, 143 analyzed | Conventional alarm met prespecified noninferiority margin on log-transformed burden. [^hc-e730] | Endpoint-specific result, not equivalence of patient outcomes. |

The large abdominal surgery study also reported overall complications RR 1.08 (95% CI 0.85–1.37) and 30-day mortality RR 1.35 (0.36–5.10). Neither finding establishes equivalent safety or harm. The active-comparator superiority study used the same management protocol in both arms. The separate blinded noninferiority comparison reported transformed difference 0.03 (95% CI −0.24 to 0.29), with lower margin −0.4. The margin is on the transformed physiological endpoint; it must not be interpreted as a margin on mortality, absolute pressure, or kidney injury. Full protocol and independent appraisal remain necessary.[^hc-e728][^hc-e729][^hc-e730]

The lesson is not that prediction is useless. It is that improvement relative to delayed care may arise from earlier clinical attention or better protocols rather than a unique contribution of the predictive model. Measure incremental benefit over a feasible simpler comparator. A simpler approach also needs local validation; its apparent simplicity is not evidence of safety.

## 2. Compare interventions by mechanism

- A: current conventional service and its actual variation.
- B: improved conventional proactive monitoring, standardized locally approved response and staff training.
- C: approved predictive support with the same monitoring, staffing, clinical authority and response process as B.
- D: redesigned service with additional validated components, assessed separately where feasible.

The A/B contrast estimates a service redesign; B/C tests the additional contribution of predictive support; C/D examines further redesign. These comparisons are hypotheses, not a causal decomposition when components interact. If intervention and control have different training or attention, measure it and report the bundled intervention honestly. Do not copy research thresholds into practice.

## 3. Technical and clinical implementation contract

| Stage | Required assurance |
|---|---|
| Preoperative planning | Eligible procedure and population, approved configuration, patient communication, baseline and accountable team |
| Acquisition | Correct patient, time, signal and units, compatible device, ascertainment of artifact and gaps |
| Prediction | Version-specific intended use, horizon, uncertainty and traceable output |
| Display and alert | Understandable, available and tested delivery to the responsible team; absence of alert is not reassurance |
| Decision | Qualified clinician integrates clinical context; proposed action is not an authorized or delivered action |
| Execution | Preserve actual clinical action, timing, verification, unexpected response and unresolved questions |
| Recovery | Receiving team obtains relevant context, owns follow-up and knows the conventional route |
| Lifecycle | Incident reporting, training, version review, rollback and continued clinical service |

Real-time surgical environments must remain safe when an optional advisory system becomes unavailable. Maintain locally approved conventional monitoring and clinical response independent of the predictive service. Avoid new dependencies that compromise established equipment or workflows. Never infer that a displayed output authorizes an intervention.

## 4. Measurement and trial design

Separate signal accuracy, prediction lead time, false and missed alerts, actual clinician response, physiological burden, organ injury, complications, functional recovery and patient experience. Record harms arising from both missed and unnecessary responses, including balancing clinical and resource outcomes. Include all eligible cases and report actual use and interruption; do not restrict analysis to successful predictions.

Predefine independent outcome ascertainment, analysis unit, allocation, clustering if relevant, primary endpoint, follow-up, estimand, missingness, severity, multiplicity and power. Noninferiority requires a clinically justified margin on the actual endpoint, a reliable comparator, and attention to both assigned and adherent analyses. A failed superiority test cannot substitute for a noninferiority analysis. A physiological endpoint may support technical evaluation but not a claim of improved postoperative morbidity.

For workflow evaluation use structured observations of attention, alert delivery, response time, manual verification, distraction, team communication and ordinary-care displacement. An alert counts as received only with independent receiving evidence, and a response is not a verified beneficial outcome.

## 5. Economics: incremental value rather than purchase price alone

Fictional example: a service covers 2,000 operations annually. Predictive support adds 30 currency units per operation plus 40,000 annual integration/training/assurance cost. The total incremental cost is 100,000 before changes in staff time, clinical interventions and patient outcomes. If a credible study showed ten additional clinically appropriate avoided complications, the simple incremental ratio would be 10,000 per avoided complication; if no benefit is established, no credible cost-per-benefit estimate follows. These are arithmetic scenarios, not study-derived costs or effectiveness.

Compare costs of enhanced conventional monitoring, staff education, technical devices, consumables, response workload, maintenance, integration, recovery and supplier exit. Include patient and caregiver consequences. A claim of economic advantage requires appropriate resource measurements and uncertainty, not merely a lower acquisition cost or a favorable surrogate endpoint.

## 6. Proposed acceptance exercises

Twenty proposed tests, not performed clinical validations: wrong patient assignment; wrong measurement units; timestamp drift; artifact; missing waveform; unsupported device; unavailable prediction; stale output; false reassurance; false alert; multiple competing alarms; no responsible recipient; alert acknowledged without review; conflicting clinical assessment; proposed action not executed; uncertain action status; conventional monitoring failure; receiving-team handoff failure; software update; vendor outage. Use authorized simulation or test environments; never intentionally compromise live care. Require actual observed behavior, accountable owner, fallback, resolution and remaining risks.

## 7. First-100-days implementation

Days 1–30: observe actual perioperative work, conventional monitoring, resource and access constraints; determine intended outcomes and feasible comparators. Days 31–60: agree product/clinical boundaries, independent evidence plan, approved conventional route, cost collection and human-factors exercises. Days 61–100: perform authorized technical and simulation evaluation, then approved comparative clinical research where justified. Months 4–12: reassess clinically important outcomes, uncertainty, patient access, staff burden, costs, and version changes. Do not expand merely because warning metrics improve.

Through 2040, the objective is safer surgery and better recovery, supported by the most effective combination of professional care and technology. Preserve both the option to adopt more capable systems and the option to use simpler validated solutions.

## References

[^hc-e727]: Effect of a Machine Learning–Derived Early Warning System for Intraoperative Hypotension vs Standard Care on Depth and Duration of Intraoperative Hypotension During Elective Noncardiac Surgery: The HYPE Randomized Clinical Trial. JAMA. 2020;323(11):1052–1060. https://doi.org/10.1001/jama.2020.0592 ; https://pubmed.ncbi.nlm.nih.gov/32065827/. [Canonical E727](../../evidence/SOURCES.md#e727). Indexed primary JAMA, PMC and PubMed abstract text checked 2026-12-06. Direct PubMed blocked. Small single-centre preliminary unblinded study; outcome was physiological hypotension burden rather than patient morbidity. Full report and conflict appraisal pending.

[^hc-e728]: Hemodynamic Management Guided by the Hypotension Prediction Index in Abdominal Surgery: A Multicenter Randomized Clinical Trial. Anesthesiology. 2025;142(4):639–654. https://doi.org/10.1097/ALN.0000000000005355 ; https://pubmed.ncbi.nlm.nih.gov/39746186/. [Canonical E728](../../evidence/SOURCES.md#e728). Indexed complete primary PubMed abstract and bibliographic identity checked 2026-12-06; direct PubMed blocked. 28 hospitals, 917 analyzed, clinical primary endpoint; variable standard-care comparators. No demonstrated superiority, not equivalence. Full-text appraisal pending.

[^hc-e729]: Wu TT, Chen PJ, Tu YK, et al. Hypotension Prediction Index versus High Mean Arterial Pressure Target for Preventing Intraoperative Hypotension: A Randomized Controlled Trial. Anesthesiology. 2026;145(6):1375–1386. https://doi.org/10.1097/ALN.0000000000006335 ; https://pubmed.ncbi.nlm.nih.gov/42606079/. [Canonical E729](../../evidence/SOURCES.md#e729). Direct PubMed metadata and abstract opened 2026-12-06. Two-centre open-label superiority trial, both groups received same predefined management protocol; not a noninferiority trial. December issue, PubMed online date August 17. Full-text appraisal pending.

[^hc-e730]: Hypotension Prediction Index versus Mean Arterial Pressure Alarm for Preventing Intraoperative Hypotension in Elective Noncardiac Surgery: A Randomized Controlled Trial. Anesthesiology. December 1, 2026. https://doi.org/10.1097/ALN.0000000000006338 ; https://pubmed.ncbi.nlm.nih.gov/42617035/. [Canonical E730](../../evidence/SOURCES.md#e730). Indexed complete primary PubMed abstract and DOI-indexed publisher passages checked 2026-12-06; direct PubMed blocked. Single-centre blinded noninferiority design, 143 in final analysis. Margin on log-transformed physiological outcome; no separate economic evaluation established in abstract. Full protocol, population and analysis appraisal pending.
