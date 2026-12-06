# Stroke networks: rapid recognition, accountable response and meaningful recovery

Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance. 6 December 2026. Proposed implementation and evaluation guide. Not a clinical treatment, transfer or triage protocol, a deployment authorization or independent appraisal.

## 1. The opportunity is a complete stroke service

Stroke care is a physical, time-sensitive, multidisciplinary service. Improving image interpretation or notification can be valuable, but the result must reach the appropriate clinical team and be translated into timely, appropriate care. Longitudinal prevention, rehabilitation and accessibility belong to the same pathway. Do not equate autonomous interpretation with authority to choose treatment or route a patient.

## 2. Evidence from three different interventions

| Study | Measured result | Evidence boundary |
|---|---|---|
| GOLDEN BRIDGE II | 21,603 patients across 77 hospitals; three-month vascular events 2.9% versus 3.9%, adjusted HR 0.74 (95% CI 0.58–0.93). [^hc-e739] | Multi-component imaging, etiologic classification and clinical decision support; no isolation of AI or demonstrated disability/mortality improvement. |
| Houston LVO workflow trial | 243 thrombectomy-treated patients; adjusted door-to-groin time reduced by 11.2 minutes (95% CI 4.2–18.22 minutes reduction). [^hc-e740] | Four centers, selected treatment recipients, combined detection and messaging; exploratory functional outcome uncertain. |
| BEST-MSU corrected report | Mean 90-day utility-weighted disability score 0.73 versus 0.67; adjusted OR 2.12 (95% CI 1.54–2.93) for a score of at least 0.91, without inverse-probability weighting. [^hc-e741][^hc-e742] | Alternating-week controlled observational comparison of physical mobile stroke services, not an AI trial or truly randomized allocation. |

GOLDEN BRIDGE II included hospitalized ischemic stroke patients within seven days of onset. Its primary composite includes ischemic and hemorrhagic stroke, myocardial infarction and vascular death. The 12-month vascular event estimate also favored intervention (HR 0.73, 95% CI 0.56–0.95), but reported disability, mortality and bleeding comparisons were nonsignificant. The performance measure composite uses eligible opportunities, not patients: 77,049/84,276 versus 70,794/78,834. The care bundle, actual exposure, cluster/time effects, component attribution and independently adjudicated outcomes require further appraisal. The result supports testing a complete clinical service rather than making an autonomy claim.[^hc-e739]

The Houston trial included 243 of 443 thrombectomy-treated patients; outside transfers, in-hospital stroke and participants in a particular large-core trial were excluded. The exploratory functional independence estimate was OR 1.3 (95% CI 0.42–4.0). A wide interval does not establish equivalence or a patient benefit. The trial does not measure diagnostic performance among every person suspected of stroke, nor does it test detection separately from secure team communication.[^hc-e740]

The 2023 BEST-MSU correction updates the original 2021 report's abstract, including the utility-weighted functional result. Older reproductions of the abstract retain different estimates; use the correction, not the stale number. The corrected report also gives an inverse-probability-weighted adjusted OR 2.14 (95% CI 1.55–2.95). The design is vulnerable to confounding because service assignment was not truly randomized. Do not count the correction as a second study. A conventional change in physical service delivery can be a serious alternative investment, not merely a historical baseline.[^hc-e741][^hc-e742]

## 3. Proposed network architecture

| Stage | Required observable state | Governance and failure boundary |
|---|---|---|
| First contact | Actual contact, time, identity and receiving service | Standard urgent response remains available independent of software |
| Imaging | Acquisition time, device, usable source, patient/encounter link | Failed or missing acquisition is not a negative result |
| Advisory detection | Exact model version, target, confidence, scope and source | No automatic exclusion from care based on unvalidated output |
| Team notification | Sent and independently received timestamps; named responsible service | An alert is not acknowledgment or treatment |
| Qualified assessment | Clinically relevant context, original images, authorized decision | Maintain conventional route during disagreement or outage |
| Interfacility handoff | Receiving acceptance, actual transport and transfer of responsibility | Preserve ownership until receiving acceptance; never assume a bed or team exists |
| Appropriate treatment | Actual procedure or documented clinical decision and reason | Separate order, execution and clinical outcome; no blind replay |
| Longitudinal care | Secondary prevention, rehabilitation and follow-up responsibility | Track appropriate completion and meaningful function |

Use locally approved clinical protocols for urgency, transport destination, assessment and treatment. Keep different acute stroke subtypes and intended uses distinct. The proposed information architecture does not specify clinical thresholds, doses, treatment eligibility or transport rules.

For technical integration, preserve original DICOM images and study identifiers; use versioned interfaces and immutable event times with explicit clock uncertainty. An inferred image label must not overwrite the source or a qualified interpretation. Maintain role-based access and audit trails. Separate publication of an advisory result from clinical authority and execution. Record fallback route and unresolved obligations when a system is unavailable.

## 4. Fair evaluation of alternative services

Compare optimized conventional coordination, detection support with the existing response service, improved communication and receiving capacity without AI, and combined redesign. Consider mobile stroke service investment only where geography, qualified staffing, transport, equipment and existing alternatives make it feasible. A model license and a mobile unit have different costs and service populations; compare actual opportunity costs, not headline results.

Register all eligible suspected events and actual exposure, imaging eligibility, technically usable images, alerts, reviewed alerts, confirmed diagnoses, transfer, intervention, clinical outcomes and missing follow-up. For selected procedural cohorts, report selection explicitly. Analyze false negatives among all eligible cases rather than only recipients of thrombectomy. Distinguish patient counts, images, alerts, transfers and care-measure opportunities. Repeated alerts for one person are not repeated independent clinical opportunities.

Prespecify a clinically meaningful outcome and follow-up interval; report functional outcomes, mortality, adverse outcomes, patient experience, access and care displaced by additional workload. Measure time intervals separately: onset or last-known-well to contact, acquisition to interpretation, notification to acknowledgment, decision to actual delivery, and complete episode time. Time measurements are process outcomes; do not convert minutes saved into a patient-outcome estimate without a validated model and uncertainty analysis. Cluster-randomized or stepped-wedge comparisons require analysis of clustering, secular changes and concurrent pathway interventions.

## 5. Fictional network capacity model

A hypothetical region receives 60 referrals over a defined period; 48 can receive imaging, 40 can receive qualified review and 24 appropriate receiving assessments can be staffed. Assuming one unit of each resource per completed eligible episode, no alternative pathways and no carryover, completed episodes cannot exceed 24. If software raises review capacity to 55 but receiving capacity stays at 24, this simple bound stays unchanged. If receiving capacity is increased to 35, the bound rises to 35. Actual patient eligibility, priority, transport times, variable arrival rates, shared staff and competing care change the realized outcome.

A second fictional example separates overlapping work. A team alert is available 12 minutes earlier, but the downstream team becomes ready only 5 minutes earlier because transport preparation occurs in parallel. The maximum measured improvement in actual delivery is 5 minutes under the stipulated critical path. Do not add all component time improvements or assume that a faster alert improves every patient's outcome.

Measure actual costs of integration, training, surveillance, devices, qualified coverage, transport, imaging, receiving capacity, patient/family travel and rehabilitation. Include costs and consequences of false alerts, repeated imaging and delayed other emergency care. Report actual resource use and cash effects separately; a worthwhile clinical intervention can increase costs.

## 6. Proposed acceptance exercises

The following are planned tests, not performed exercises: patient/image mismatch; missing images; unsupported modality; corrupted timing; uncertain onset history; falsely reassuring advisory result; false alert; conflicting interpretation; duplicate notification; no acknowledgment; team unavailable; receiving hospital unavailable; simultaneous emergencies; transfer record mismatch; failed transport handoff; disconnected network; delayed message after recovery; incompatible version change; inaccessible patient/family communication; loss to rehabilitation follow-up.

For each, define expected behavior, accountable clinical owner, observable evidence, fallback, ordinary-care displacement, time and unresolved-risk disposition. Do not introduce intentionally false alerts into live emergency care. Use simulation, silent prospective evaluation and independently approved controlled exposure as appropriate.

## 7. Implementation horizons

Days 1–30: map actual regional pathways, hours of qualified availability, transport and receiving capacity, local governance and patient access. Days 31–60: agree permitted uses, source and event contracts, conventional comparator, funding and clinical evaluation endpoints. Days 61–100: exercise simulated and silent workflows; only proceed to authorized clinical evaluation after readiness review. Months 4–12: reassess actual process and patient outcomes, adverse effects, equity, transfer continuity, clinical costs and versions. Through 2040, improve intelligence and infrastructure together; no date or benchmark overrides local clinical authority.

## References

[^hc-e739]: Zhang X, Ding L, Jing J, et al.; GOLDEN BRIDGE II Investigators. Effect of a clinical decision support system on stroke care quality and outcomes in patients with acute ischaemic stroke (GOLDEN BRIDGE II): cluster randomised clinical trial. BMJ. 2026;392:e085810. https://doi.org/10.1136/bmj-2025-085810 ; https://pubmed.ncbi.nlm.nih.gov/41862204/. [Canonical E739](../../evidence/SOURCES.md#e739). Direct PubMed metadata, primary abstract, registration and disclosures opened 2026-12-06. Indexed BMJ Methods and Results inspected; publisher direct open blocked. 77 hospitals in analysis, 21,603 patients; multi-component imaging, etiologic classification and evidence-based decision support. Clinical primary outcome distinct from performance-measure opportunities; no isolation of AI component or independent full-text appraisal.

[^hc-e740]: Martinez-Gutierrez JC, Kim Y, Salazar-Marioni S, et al. Automated Large Vessel Occlusion Detection Software and Thrombectomy Treatment Times: A Cluster Randomized Clinical Trial. JAMA Neurol. 2023;80(11):1182–1190. https://doi.org/10.1001/jamaneurol.2023.3206 ; https://pubmed.ncbi.nlm.nih.gov/37721738/. [Canonical E740](../../evidence/SOURCES.md#e740). Direct PubMed primary metadata, abstract and disclosures opened 2026-12-06. Four-center stepped-wedge cluster randomized study; 243 of 443 EVT-treated patients included after exclusions. Manufacturer grants and personal fees disclosed by one author. Primary workflow outcome, exploratory functional outcome; not all suspected stroke patients. Independent appraisal pending.

[^hc-e741]: Grotta JC, Yamal JM, Parker SA, et al. Prospective, Multicenter, Controlled Trial of Mobile Stroke Units. N Engl J Med. 2021;385(11):971–981. https://doi.org/10.1056/NEJMoa2103879 ; https://pubmed.ncbi.nlm.nih.gov/34496173/. [Canonical E741](../../evidence/SOURCES.md#e741). Indexed primary bibliographic record and institutional reproduction checked 2026-12-06; direct PubMed access challenged. Final report describes prospective observational alternating-week design, not truly randomized assignment. Correction E742 supersedes earlier abstract estimates; use the corrected abstract rather than stale versions. Non-AI physical service comparator; independent full-text appraisal pending.

[^hc-e742]: Prospective, Multicenter, Controlled Trial of Mobile Stroke Units. Correction to N Engl J Med 2021;385:971–981. N Engl J Med. 2023. https://doi.org/10.1056/NEJMx230002 ; https://pubmed.ncbi.nlm.nih.gov/37379155/. [Canonical E742](../../evidence/SOURCES.md#e742). Publisher-indexed correction text and PubMed correction identity checked 2026-12-06; direct publisher opening blocked. Corrected abstract reports mean 90-day utility-weighted mRS 0.73 versus 0.67 and adjusted OR 2.12 (95% CI 1.54–2.93) without inverse-probability weighting, 2.14 (1.55–2.95) with weighting. Same BEST-MSU cohort as E741; not independent efficacy evidence. Full corrected report appraisal pending.
